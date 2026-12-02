import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import { LEVELS, createMap } from "../src/campaign.js";
import { Adventure } from "../src/game.js";
import { CameraSurfaces } from "../src/camera-collision.js";
import { advanceCharacter, safeArrival } from "../src/character-motion.js";
import { SaveStore } from "../src/storage.js";
import { finishFieldTask } from "../src/field-world.js";
import {
  buildRainGarden,
  buildGardenStation,
  updateRainGarden,
  turnGardenChannel,
  startGardenLift,
} from "../src/rain-garden.js";
import {
  CHANNEL_INITIAL,
  CHANNEL_SOLUTION,
  traceGarden,
  normalizeRainGarden,
  gardenSavePosition,
  GARDEN_FLOOR,
  GARDEN_UPPER,
} from "../src/rain-garden-rules.js";
import {
  gardenPavingGeometry,
  gardenStairEndGeometry,
} from "../src/rain-garden-art.js";
import { stoneBlockGeometry } from "../src/temple-architecture.js";
function fixture(progress = { stage: 2 }) {
  const store = new SaveStore({
      getItem: () =>
        JSON.stringify({ version: 1, levels: { verdant: progress } }),
      setItem() {},
    }),
    world = new THREE.Group();
  const g = Object.assign(Object.create(Adventure.prototype), {
    level: LEVELS[0],
    map: createMap(LEVELS[0]),
    progress: store.level("verdant"),
    store,
    world,
    player: new THREE.Group(),
    avatar: new THREE.Group(),
    cameraSurfaces: new CameraSurfaces(world),
    stoneMat: new THREE.MeshStandardMaterial(),
    goldMat: new THREE.MeshStandardMaterial(),
    darkMat: new THREE.MeshStandardMaterial(),
    campMaterials: { wood: new THREE.MeshStandardMaterial() },
    groundHeight: () => 0,
    walkable: () => true,
    obstacles: [],
    traversalCourses: [],
    keys: new Set(),
    grounded: true,
    jumpY: 0,
    velocityY: 0,
    health: 100,
    elapsed: 0,
    explored: new Set(),
    audio: { tone() {} },
    cb: { toast() {} },
    save() {
      this.saves = (this.saves || 0) + 1;
    },
  });
  const previous = globalThis.document;
  globalThis.document = {
    createElement: () => ({ getContext: () => ({ fillText() {} }) }),
  };
  try {
    buildRainGarden(g);
  } finally {
    globalThis.document = previous;
  }
  g.cameraSurfaces.rebuild();
  place(g, 7, 0, 3);
  return g;
}
function place(g, x, y, z) {
  g.player.position.set(g.rainGarden.x + x, y, g.rainGarden.z + z);
  Object.assign(g, {
    jumpY: y,
    grounded: true,
    velocityY: 0,
    airVelocity: null,
    climb: null,
  });
}
function tick(g, n = 1, velocity = { x: 0, z: 0 }, jump = false) {
  for (let i = 0; i < n; i++) {
    updateRainGarden(g, 1 / 60);
    if (!g.paused) advanceCharacter(g, velocity, 1 / 60, jump && i === 0);
  }
}
function walk(g, x, z, speed = 3) {
  x += g.rainGarden.x;
  z += g.rainGarden.z;
  for (let i = 0; i < 1200; i++) {
    const dx = x - g.player.position.x,
      dz = z - g.player.position.z,
      d = Math.hypot(dx, dz);
    if (d < 0.05) return;
    const v = Math.min(speed, d * 40);
    tick(g, 1, { x: (dx / d) * v, z: (dz / d) * v });
  }
  assert.fail(`blocked toward ${x},${z} at ${g.player.position.toArray()}`);
}

test("channel flow follows reciprocal open ends and stops at leaks and moving stones", () => {
  assert.equal(traceGarden(CHANNEL_INITIAL).complete, false);
  const solution = traceGarden(CHANNEL_SOLUTION);
  assert(solution.complete);
  assert.deepEqual(
    solution.path.map((p) => p.index),
    [3, 6, 7, 4, 1, 2],
  );
  for (const index of [3, 6, 7, 4, 1, 2])
    assert.equal(traceGarden(CHANNEL_SOLUTION, index).complete, false);
  const wrong = [...CHANNEL_SOLUTION];
  wrong[7] = 1;
  assert.equal(traceGarden(wrong).complete, false);
});
test("saved channel turns and lift stops normalize older and partial jungle progress", () => {
  assert.deepEqual(normalizeRainGarden(null, { stage: 2, field: [] }), {
    rotations: CHANNEL_INITIAL,
    stop: 0,
  });
  assert.equal(
    normalizeRainGarden({ stop: 1 }, { stage: 2, field: [] }).stop,
    0,
  );
  const old = normalizeRainGarden(null, {
    stage: 2,
    field: ["field-2-0", "field-2-1"],
  });
  assert(traceGarden(old.rotations).complete);
  assert.equal(old.stop, 0);
  const done = normalizeRainGarden(null, { stage: 3, field: [] });
  assert.equal(done.stop, 1);
  assert(traceGarden(done.rotations).complete);
  const altered = [...CHANNEL_SOLUTION];
  altered[0] = 2;
  assert.deepEqual(
    normalizeRainGarden(
      { rotations: altered, stop: 0 },
      { stage: 3, field: [] },
    ),
    { rotations: altered, stop: 0 },
  );
  assert.equal(
    normalizeRainGarden(null, { stage: 2, field: ["field-2-2"] }).stop,
    1,
  );
  const m = createMap(LEVELS[0]),
    fields = m.features.filter((f) => f.type === "field" && f.stage === 2);
  assert.deepEqual(
    fields.map((f) => f.gardenHeight),
    [0, 5.6, 9],
  );
  assert(fields.every((f) => Number.isInteger(f.x) && Number.isInteger(f.z)));
  for (const level of LEVELS.slice(1))
    assert.equal(createMap(level).rainGarden, undefined);
});
test("the channel control requires a connected spring route and only seated turns persist", () => {
  const g = fixture(),
    r = g.rainGarden,
    fields = g.map.features.filter((f) => f.type === "field" && f.stage === 2);
  assert(finishFieldTask(g, fields[0]));
  assert.equal(finishFieldTask(g, fields[1]), false);
  assert.equal(startGardenLift(g, 1), false);
  assert(turnGardenChannel(g, 3));
  tick(g, 8);
  const angle = r.channels[3].pivot.rotation.y,
    saves = g.saves;
  g.paused = true;
  tick(g, 50);
  assert.equal(r.channels[3].pivot.rotation.y, angle);
  assert.equal(g.saves, saves);
  assert.deepEqual(r.saved.rotations, CHANNEL_INITIAL);
  g.paused = false;
  tick(g, 30);
  assert.equal(r.saved.rotations[3], 0);
  assert.equal(g.saves, saves + 1);
  for (let i = 0; i < 9; i++)
    while (r.saved.rotations[i] !== CHANNEL_SOLUTION[i]) {
      assert(turnGardenChannel(g, i));
      tick(g, 25);
    }
  assert(r.flow.complete);
  assert(finishFieldTask(g, fields[1]));
  assert.equal(turnGardenChannel(g, 0), false);
  assert(startGardenLift(g, 1));
});
test("the west stair, irrigation terrace and water lift form a complete returnable route", () => {
  const g = fixture(),
    r = g.rainGarden;
  place(g, -9, 0, 11.5);
  walk(g, -9, 0);
  assert(Math.abs(g.player.position.y - GARDEN_FLOOR) < 0.001);
  walk(g, -6, 0);
  walk(g, 0, 7);
  r.saved.rotations = [...CHANNEL_SOLUTION];
  g.progress.field = ["field-2-0", "field-2-1"];
  walk(g, 6.7, 1);
  walk(g, 9, 0);
  assert.equal(g.player.position.y, GARDEN_FLOOR);
  assert(startGardenLift(g, 1));
  tick(g, 90);
  const position = gardenSavePosition(g);
  assert.equal(position.y, GARDEN_FLOOR);
  assert(g.player.position.y > GARDEN_FLOOR);
  assert(g.player.position.y < GARDEN_UPPER);
  const height = g.player.position.y;
  g.paused = true;
  tick(g, 50);
  assert.equal(g.player.position.y, height);
  assert(r.sources.every((s) => s.activity === 0));
  g.paused = false;
  tick(g, 120);
  assert.equal(g.player.position.y, GARDEN_UPPER);
  assert(g.grounded);
  assert.equal(gardenSavePosition(g), null);
  walk(g, 9, -7);
  walk(g, 7, -7);
  walk(g, 9, -7);
  walk(g, 9, 0);
  assert(startGardenLift(g, 0));
  tick(g, 210);
  walk(g, 6, 0);
  walk(g, -9, 0);
  walk(g, -9, 11.5);
  assert.equal(g.player.position.y, 0);
  assert(g.grounded);
});

test("rendered treads and channel pads match footing and the lift rail follows its stop", () => {
  const game = fixture(),
    g = game.rainGarden,
    ray = new THREE.Raycaster();
  game.world.updateMatrixWorld(true);
  ray.far = 0.4;
  const contacts = g.decks
    .filter((d) => d.x === g.x - 9)
    .map((d) => ({ x: d.x, y: d.y, z: d.z }));
  for (let i = 0; i < 9; i++)
    contacts.push({
      x: g.x + ((i % 3) - 1) * 3.5 + 1.45,
      y: GARDEN_FLOOR + 0.13,
      z: g.z + (Math.floor(i / 3) - 1) * 3.5 + 1.45,
    });
  for (const p of contacts) {
    ray.set(
      new THREE.Vector3(p.x, p.y + 0.2, p.z),
      new THREE.Vector3(0, -1, 0),
    );
    const hit = ray.intersectObject(g.root, true)[0];
    assert(hit);
    assert(Math.abs(hit.point.y - p.y) < 0.035);
  }
  assert.equal(contacts.length, 45);
  assert.equal(
    game.canMove(g.carDeck.x, g.carDeck.z + 1.45, GARDEN_FLOOR),
    false,
  );
  g.saved.stop = 1;
  g.car.position.y = GARDEN_UPPER;
  g.carDeck.y = GARDEN_UPPER;
  updateRainGarden(game, 0, true);
  assert.equal(
    game.canMove(g.carDeck.x, g.carDeck.z + 1.45, GARDEN_UPPER),
    false,
  );
  assert.equal(
    game.canMove(g.carDeck.x, g.carDeck.z + 1.45, GARDEN_FLOOR),
    true,
  );
});

test("fitted garden paving has level walking faces and closed bedding under its joints", () => {
  const geometry = gardenPavingGeometry(12.6, 16, 0.45, 7300);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial());
  const ray = new THREE.Raycaster();
  ray.far = 0.32;
  let minimum = 0;
  for (let ix = 0; ix <= 24; ix++)
    for (let iz = 0; iz <= 30; iz++) {
      ray.set(
        new THREE.Vector3(-6.15 + ix * 0.51, 0.2, -7.85 + iz * 0.52),
        new THREE.Vector3(0, -1, 0),
      );
      const hit = ray.intersectObject(mesh)[0];
      assert(hit, "A paving joint must retain its continuous stone bedding");
      assert(
        hit.point.y <= 0.00001,
        "Paving must not rise above the collision deck",
      );
      assert(
        hit.point.y > -0.11,
        "Recesses stay below the player's step height",
      );
      minimum = Math.min(minimum, hit.point.y);
    }
  assert(minimum < -0.005, "The fitted joints have physical depth");
  geometry.dispose();
  mesh.material.dispose();
});

test("the exposed stair end has recessed stone joints with opaque backing inside its old envelope", () => {
  const game = fixture(),
    garden = game.rainGarden;
  game.world.updateMatrixWorld(true);
  const ray = new THREE.Raycaster();
  ray.far = 0.6;
  const depths = [];
  for (let ix = 0; ix <= 20; ix++)
    for (let iy = 0; iy <= 42; iy++) {
      ray.set(
        new THREE.Vector3(
          garden.x - 10.23 + ix * 0.123,
          0.07 + iy * 0.122,
          garden.z - 0.32,
        ),
        new THREE.Vector3(0, 0, 1),
      );
      const hit = ray.intersectObject(garden.root, true)[0];
      assert(
        hit,
        "The end wall must retain opaque backing at every sampled joint",
      );
      const z = hit.point.z - garden.z;
      assert(
        z >= -0.01001 && z < 0.13,
        "The facing stays inside the original stair slab",
      );
      depths.push(z);
    }
  assert(
    Math.max(...depths) - Math.min(...depths) > 0.025,
    "The delivered face needs physical joints across the former blank plane",
  );

  const geometry = gardenStairEndGeometry(2.6, GARDEN_FLOOR, 0.32, 88036);
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  assert(min.x >= -1.30001 && max.x <= 1.30001);
  assert(
    min.y >= -GARDEN_FLOOR / 2 - 0.00001 && max.y <= GARDEN_FLOOR / 2 + 0.00001,
  );
  assert(min.z >= -0.16001 && max.z <= 0.16001);
  geometry.dispose();

  // The preceding full-height block is a negative control: small irregularities
  // in its broad face must not be mistaken for actual mortar recesses.
  const old = new THREE.Mesh(
    stoneBlockGeometry(2.6, GARDEN_FLOOR, 0.32, 88036),
    new THREE.MeshBasicMaterial(),
  );
  old.updateMatrixWorld(true);
  const control = [];
  for (let ix = 0; ix <= 20; ix++)
    for (let iy = 0; iy <= 42; iy++) {
      ray.set(
        new THREE.Vector3(
          -1.23 + ix * 0.123,
          -GARDEN_FLOOR / 2 + 0.07 + iy * 0.122,
          -0.47,
        ),
        new THREE.Vector3(0, 0, 1),
      );
      const hit = ray.intersectObject(old)[0];
      assert(hit);
      control.push(hit.point.z);
    }
  assert(Math.max(...control) - Math.min(...control) < 0.025);
  old.geometry.dispose();
  old.material.dispose();
});

test("all three garden station pedestals reject body penetration while retaining reachable controls", () => {
  const game = fixture();
  game.box = (w, h, d, material, x, y, z, parent) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const features = game.map.features.filter(
    (f) => f.gardenHeight !== undefined,
  );
  assert.equal(features.length, 3);
  const previous = globalThis.document;
  globalThis.document = {
    createElement: () => ({ getContext: () => ({ fillText() {} }) }),
  };
  try {
    for (const f of features) {
      const group = new THREE.Group();
      group.position.set(f.x * 7, 0, f.z * 7);
      game.world.add(group);
      assert(buildGardenStation(game, f, group));
    }
  } finally {
    globalThis.document = previous;
  }
  game.world.updateMatrixWorld(true);
  for (const f of features) {
    const x = f.x * 7,
      z = f.z * 7,
      y = f.gardenHeight;
    assert.equal(
      game.canMove(x, z, y),
      false,
      `${f.id}: feet must not enter the visible pedestal`,
    );
    assert.equal(
      game.canMove(x, z + 1.2, y),
      true,
      `${f.id}: the front operating stance remains clear`,
    );
    place(game, x - game.rainGarden.x, y, z + 1.2 - game.rainGarden.z);
    tick(game, 90, { x: 0, z: -3 });
    const dz = game.player.position.z - z;
    assert(dz > 0.5, `${f.id}: normal movement must not cross into the wheel`);
    assert(
      dz > 0.8 || game.player.position.y >= y + 0.9,
      `${f.id}: a close stance must stand above the real cap instead of inside the stone`,
    );
    assert(
      Math.hypot(game.player.position.x - x, game.player.position.z - z) < 1.8,
      `${f.id}: the wheel remains within interaction range`,
    );
    walk(game, x - game.rainGarden.x, z + 1.5 - game.rainGarden.z);
    tick(game, 30);
    assert(
      Math.abs(game.player.position.y - y) < 0.02,
      `${f.id}: the return to the operating floor remains clear`,
    );
    const recovered = safeArrival(game, { x, y, z });
    assert(
      recovered && Math.abs(recovered.y - y) <= 0.3,
      `${f.id}: an older embedded save retains its landing elevation`,
    );
    assert(game.canMove(recovered.x, recovered.z, recovered.y));
  }
});

test("the lift rigging clears a standing passenger and stays attached through its journey", () => {
  const g = fixture({ stage: 3 }),
    r = g.rainGarden;
  const ray = new THREE.Raycaster();
  ray.far = 1.65;
  g.world.updateMatrixWorld(true);
  for (const dx of [-0.6, 0, 0.6])
    for (const dz of [-0.6, 0, 0.6]) {
      ray.set(
        new THREE.Vector3(r.carDeck.x + dx, GARDEN_UPPER + 0.2, r.z + dz),
        new THREE.Vector3(0, 1, 0),
      );
      assert.equal(
        ray.intersectObject(r.root, true).length,
        0,
        "The pulley and hanging rope must clear the upper passenger volume",
      );
    }
  place(g, 9, GARDEN_UPPER, 0);
  const upperAngle = r.pulley.rotation.z;
  assert(startGardenLift(g, 0));
  for (let i = 0; i < 14; i++) {
    tick(g, 15);
    assert(
      Math.abs(
        r.cable.position.y - r.cable.scale.y / 2 - (r.car.position.y + 1.2),
      ) < 0.00001,
    );
    assert(Math.abs(r.cable.position.y + r.cable.scale.y / 2 - 11.8) < 0.00001);
    assert.equal(r.cable.position.z, 1.45);
  }
  assert.notEqual(r.pulley.rotation.z, upperAngle);
  assert.equal(r.saved.stop, 0);
  assert.equal(g.player.position.y, GARDEN_FLOOR);
});

test("the visible wheel feed joins the outlet to the impact water", () => {
  const g = fixture({ stage: 3 }),
    r = g.rainGarden;
  g.world.updateMatrixWorld(true);
  const fall = new THREE.Box3().setFromObject(r.fall),
    outlet = r.outlet.getWorldPosition(new THREE.Vector3()),
    impact = r.foam.getWorldPosition(new THREE.Vector3());
  assert(r.fall.visible);
  assert(Math.abs(fall.max.y - outlet.y) < 0.00001);
  assert(Math.abs(fall.min.y - impact.y) < 0.00001);
  assert(
    Math.abs(
      r.fall.material.uniforms.height.value - (fall.max.y - fall.min.y),
    ) < 0.00001,
  );
});

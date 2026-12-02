import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import { Adventure } from "../src/game.js";
import { LEVELS, createMap } from "../src/campaign.js";
import { createTerrainProfile } from "../src/terrain.js";
import { SaveStore } from "../src/storage.js";
import { buildFieldStation } from "../src/field-world.js";
import { stationEntry, stationSolid } from "../src/field-station-solids.js";
import { safeArrival } from "../src/character-motion.js";

// A full-browser geometry/query audit found these visible fixed-stone centres
// accepted standing bodies. Keep the authored IDs as independent regressions.
const CASES = [
  [1, "field-5-0"],
  [1, "field-5-1"],
  [1, "field-5-2"],
  [2, "field-3-0"],
  [2, "field-3-1"],
  [2, "field-3-2"],
  [2, "field-5-0"],
  [2, "field-5-1"],
  [2, "field-5-2"],
  [3, "field-2-0"],
  [3, "field-2-1"],
  [4, "field-6-0"],
  [4, "field-6-1"],
  [4, "field-6-2"],
  [6, "field-3-0"],
  [6, "field-3-1"],
  [6, "field-3-2"],
  [7, "field-6-1"],
];

function fixture(chapter, id) {
  const level = LEVELS[chapter],
    map = createMap(level),
    store = new SaveStore({ getItem: () => null, setItem() {} });
  const material = new THREE.MeshStandardMaterial({ vertexColors: true });
  const game = Object.assign(Object.create(Adventure.prototype), {
    level,
    map,
    store,
    progress: store.level(level.id),
    world: new THREE.Group(),
    obstacles: [],
    terrainProfile: createTerrainProfile(map, level),
    player: new THREE.Group(),
    avatar: new THREE.Group(),
    stoneMat: material,
    darkMat: material,
    goldMat: material,
    glowMat: material,
    campMaterials: { wood: material },
    jumpY: 0,
    grounded: true,
    keys: new Set(),
    items: [],
    fieldGates: [],
    flames: [],
    elapsed: 0,
    cb: { toast() {} },
    audio: { tone() {} },
    walkable: () => true,
  });
  const f = map.features.find((f) => f.id === id);
  assert(f);
  f.group = new THREE.Group();
  f.marker = new THREE.Group();
  f.group.position.set(f.x * 7, game.groundHeight(f.x * 7, f.z * 7), f.z * 7);
  game.world.add(f.group);
  game.items.push(f);
  const previous = globalThis.document;
  globalThis.document = {
    createElement: () => ({ getContext: () => ({ fillText() {} }) }),
  };
  try {
    buildFieldStation(game, f, f.group);
  } finally {
    globalThis.document = previous;
  }
  // Isolate furniture recovery on a supported operating floor. The browser
  // audit separately checks the delivered landings and their real boundaries.
  stationSolid(
    game,
    { id: "contact-test-floor" },
    f.group,
    [8, 0.2, 8],
    [0, -0.1, 0],
  );
  game.world.updateMatrixWorld(true);
  return { game, f };
}
function dispose(game) {
  const resources = new Set();
  game.world.traverse((o) => {
    if (o.geometry) resources.add(o.geometry);
    for (const m of [o.material].flat())
      if (m) {
        resources.add(m);
        if (m.map) resources.add(m.map);
      }
  });
  for (const r of resources) r.dispose();
}

test("all eighteen reproduced special-station centres reject standing bodies and retain nearby arrivals", () => {
  for (const [chapter, id] of CASES) {
    const { game, f } = fixture(chapter, id),
      p = f.group.position;
    try {
      assert(
        f.stationSolids?.length,
        `${game.level.id}/${id}: fixed station geometry needs physical registration`,
      );
      const physical = game.obstacles;
      try {
        game.obstacles = physical.filter((o) => o.fieldStation !== id);
        assert(
          game.canMove(p.x, p.z, p.y - game.groundHeight(p.x, p.z)),
          `${game.level.id}/${id}: omitting the station kernel reproduces the preceding defect`,
        );
      } finally {
        game.obstacles = physical;
      }
      assert.equal(
        game.canMove(p.x, p.z, p.y - game.groundHeight(p.x, p.z)),
        false,
        `${game.level.id}/${id}: visible stone must reject a standing body`,
      );
      const recovered = safeArrival(game, p);
      assert(
        recovered && Math.abs(recovered.y - p.y) <= 0.3,
        `${game.level.id}/${id}: preserve the earned operating elevation`,
      );
      assert(
        game.canMove(
          recovered.x,
          recovered.z,
          recovered.y - game.groundHeight(recovered.x, recovered.z),
        ),
      );
      assert(
        Math.hypot(recovered.x - p.x, recovered.z - p.z) <= 2.25,
        `${game.level.id}/${id}: leave a reachable control approach`,
      );
      for (const solid of f.stationSolids)
        assert(
          solid.bounds.min.y >= p.y - 0.001,
          `${id}: raised furniture must not create a column to the ground`,
        );
    } finally {
      dispose(game);
    }
  }
});

test("removable frozen-lock ice stops physical rays only while it is visible", () => {
  for (const id of ["field-3-0", "field-3-1"]) {
    const { game, f } = fixture(2, id);
    try {
      const ice = f.stationSolids.find((s) => s.node === f.frozenIce);
      assert(
        ice,
        "Removable ice needs an independently gated physical assembly",
      );
      const x = f.group.position.x - 0.19,
        y = f.group.position.y + 1.32,
        z = f.group.position.z;
      const from = new THREE.Vector3(x, y, z + 1),
        to = new THREE.Vector3(x, y, z - 1);
      assert.notEqual(stationEntry(ice, from, to), null);
      f.frozenIce.visible = false;
      assert.equal(
        stationEntry(ice, from, to),
        null,
        "Opening the lock cannot leave an invisible ice blocker",
      );
      f.frozenIce.visible = true;
      assert.notEqual(stationEntry(ice, from, to), null);
    } finally {
      dispose(game);
    }
  }
});

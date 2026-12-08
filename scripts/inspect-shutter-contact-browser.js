// Development inspection on disposable progress. Place the arrival camera
// before the controller poses the operator: restoring it during a turn also
// rotates the avatar, invalidating the already-solved world-space hand pose.
import * as THREE from "three";
import { startShutterTurn } from "../src/shutter-house.js";
import { shutterStance, shutterTurnPhase } from "../src/shutter-motion.js";
import { handGeometry } from "./inspect-hand-geometry.js";
import { stationBlocked } from "../src/field-station-solids.js";

export function placeShutterInspector(game, index, cameraYaw = -0.75) {
  if (game.progress.stage !== 5 || game.shutterHouse.turn)
    throw new Error("Use an idle shutter mission at stage five");
  const p = shutterStance(game, index);
  game.player.position.copy(p);
  Object.assign(game, {
    jumpY: p.y - game.groundHeight(p.x, p.z),
    grounded: true,
    velocityY: 0,
    airVelocity: null,
    moveVelocity: { x: 0, z: 0 },
    touchMove: { x: 0, z: 0 },
    yaw: cameraYaw,
    pitch: 0.13,
  });
  game.keys.clear();
  game.rig.grounding = undefined;
  game.restoreCamera(
    { x: p.x / 7, z: p.z / 7 },
    { yaw: cameraYaw, pitch: 0.13 },
  );
  game.setPaused(false);
  tickShutterInspector(game, 30);
  return { index, player: game.player.position.toArray(), cameraYaw };
}

export function tickShutterInspector(game, frames = 1) {
  // The ordinary active-frame order, with rendering handled by the caller.
  // This supplies no movement input and does not step enemies or combat.
  for (let i = 0; i < frames; i++) {
    game.elapsed += 1 / 60;
    game.updatePlayer(1 / 60);
    game.updateCamera(1 / 60);
    game.updateDecorations(1 / 60);
  }
}

export function beginShutterInspection(game, index) {
  if (!startShutterTurn(game, index))
    throw new Error(`Shutter ${index} rejected its clear approach`);
}

export function measureShutterContact(game, index) {
  const f = game.items.find((f) => f.id === `field-5-${index}`);
  const hands = handGeometry(game, {
    handles: f.shutterGrips,
    halfLength: 0.1,
  });
  let vertices = 0,
    intersections = 0;
  const witnesses = [],
    p = new THREE.Vector3();
  game.rig.model.updateMatrixWorld(true);
  game.rig.model.traverse((mesh) => {
    if (!mesh.isSkinnedMesh) return;
    for (let i = 0; i < mesh.geometry.attributes.position.count; i++) {
      mesh.getVertexPosition(i, p).applyMatrix4(mesh.matrixWorld);
      vertices++;
      if (f.stationSolids.some((s) => stationBlocked(s, p.x, p.y, p.z, 0, 0))) {
        intersections++;
        if (witnesses.length < 8) witnesses.push(p.toArray());
      }
    }
  });
  return {
    index,
    phase: game.shutterHouse.turn
      ? shutterTurnPhase(game.shutterHouse.turn)
      : null,
    seated: game.shutterHouse.saved.turns[index],
    avatarYaw: game.avatar.rotation.y,
    cameraYaw: game.yaw,
    player: game.player.position.toArray(),
    camera: game.camera.position.toArray(),
    bodyLegal: game.canMove(
      game.player.position.x,
      game.player.position.z,
      game.jumpY,
    ),
    lensLegal: game.cameraSpace(game.camera.position),
    health: game.health,
    fixedStone: { vertices, intersections, witnesses },
    hands: hands.map(({ side, fingers }) => ({ side, fingers })),
  };
}

import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import { createWorld, SITE_POSITIONS, ARENA_BOUNDS } from "./world.js";
import { MAPS } from "../data/maps.js";

test("todos os mapas e seeds mantêm spawns e sites conectados e sem colisão em spawn/sites", () => {
  for (const map of MAPS) {
    for (const seed of [1, 7, 42, 2024, 99991]) {
      const world = createWorld(map, { seed });
      assert.ok(world.colliders.length >= 6, `${map.id}/${seed}: poucos obstáculos (${world.colliders.length})`);
      for (const spawnX of [-20, 20]) {
        const position = new THREE.Vector3(spawnX, 0, 0);
        const before = position.clone();
        world.resolveMove(position);
        assert.ok(position.distanceTo(before) < 0.01, `${map.id}/${seed}: spawn ${spawnX} bloqueado`);
      }
      for (const site of Object.values(SITE_POSITIONS)) {
        const position = site.clone();
        world.resolveMove(position);
        assert.ok(position.distanceTo(site) < 0.01, `${map.id}/${seed}: site bloqueado`);
      }
    }
  }
});

test("seeds diferentes geram layouts diferentes e o mesmo seed é determinístico", () => {
  const map = MAPS[0];
  const signature = (world) => world.colliders.map((box) => `${box.minX.toFixed(2)},${box.minZ.toFixed(2)}`).join("|");
  assert.equal(signature(createWorld(map, { seed: 5 })), signature(createWorld(map, { seed: 5 })));
  assert.notEqual(signature(createWorld(map, { seed: 5 })), signature(createWorld(map, { seed: 6 })));
});

test("resolveMove mantém dentro da arena e fora de obstáculos", () => {
  const world = createWorld(MAPS[1], { seed: 3 });
  const outside = new THREE.Vector3(999, 0, -999);
  world.resolveMove(outside);
  assert.ok(Math.abs(outside.x) <= ARENA_BOUNDS && Math.abs(outside.z) <= ARENA_BOUNDS);
  const box = world.colliders[0];
  const inside = new THREE.Vector3((box.minX + box.maxX) / 2, 0, (box.minZ + box.maxZ) / 2);
  world.resolveMove(inside);
  const stillInside = inside.x > box.minX && inside.x < box.maxX && inside.z > box.minZ && inside.z < box.maxZ;
  assert.equal(stillInside, false);
});

test("rayDistance e segmentBlocked detectam obstáculos e o chão", () => {
  const world = createWorld(MAPS[0], { seed: 11 });
  const box = world.colliders[0];
  const cx = (box.minX + box.maxX) / 2;
  const cz = (box.minZ + box.maxZ) / 2;
  const from = new THREE.Vector3(cx - 20, 1, cz);
  const to = new THREE.Vector3(cx + 20, 1, cz);
  assert.equal(world.segmentBlocked(from, to), true);
  assert.equal(world.segmentBlocked(new THREE.Vector3(0, 30, 0), new THREE.Vector3(1, 30, 0)), false);
  const down = world.rayDistance(new THREE.Vector3(0, 2, 0), new THREE.Vector3(0, -1, 0), 10);
  assert.ok(Math.abs(down - 2.12) < 0.01);
});

test("stepToward leva um agente do spawn até o site contornando obstáculos", () => {
  for (const map of MAPS) {
    const world = createWorld(map, { seed: 21 });
    const position = new THREE.Vector3(-20, 0, 0);
    const out = { x: 0, z: 0 };
    let steps = 0;
    while (steps < 200 && world.stepToward(position, SITE_POSITIONS.B.x, SITE_POSITIONS.B.z, out)) {
      position.set(out.x, 0, out.z);
      steps++;
    }
    assert.ok(Math.hypot(position.x - SITE_POSITIONS.B.x, position.z) < 1.5, `${map.id}: não chegou ao site B (${position.x.toFixed(1)}, ${position.z.toFixed(1)})`);
    assert.ok(steps < 120, `${map.id}: caminho longo demais (${steps})`);
  }
});

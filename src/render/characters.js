import * as THREE from "three";
import { createMaterial, addToonOutline } from "./materials.js";
import { clamp, damp, hashString } from "../core/utils.js";

/**
 * Personagem humanoide GENÉRICO e articulado (quadril → tronco → cabeça; ombro → cotovelo → mão;
 * coxa → joelho → pé) com animação procedural. A frente do personagem é +Z, os pés ficam em y=0.
 * A variedade entre agentes vem da cor do agente e de parâmetros derivados do id (cabelo,
 * acessório, tom de pele, proporções) — não há figurino específico de nenhuma obra.
 */

const SKIN_TONES = [0xe0bba0, 0xc99a78, 0x9d6b4a, 0xf0d2b8, 0x7a4f37, 0xd8a98a];
const HAIR_STYLES = ["spiky", "topknot", "sweep", "ponytail", "bandana", "hood"];
const ACCESSORIES = ["scarf", "cape", "pauldrons", "visor", "backpack", "belt"];
/** Cores de identificação de equipe (alteradas pelo modo de daltonismo). */
export const TEAM_COLORS = { ally: 0x73cbb6, enemy: 0xed7859 };

const geometryCache = new Map();
function geo(key, factory) {
  let geometry = geometryCache.get(key);
  if (!geometry) {
    geometry = factory();
    geometryCache.set(key, geometry);
  }
  return geometry;
}
const capsule = (radius, length) => geo(`cap:${radius}:${length}`, () => new THREE.CapsuleGeometry(radius, length, 3, 8));
const box = (w, h, d) => geo(`box:${w}:${h}:${d}`, () => new THREE.BoxGeometry(w, h, d));
const sphere = (r) => geo(`sph:${r}`, () => new THREE.SphereGeometry(r, 12, 9));
const cone = (r, h, seg = 6) => geo(`cone:${r}:${h}:${seg}`, () => new THREE.ConeGeometry(r, h, seg));
const cylinder = (rt, rb, h) => geo(`cyl:${rt}:${rb}:${h}`, () => new THREE.CylinderGeometry(rt, rb, h, 10));

function mesh(geometry, color, parent, position, options = {}) {
  const part = new THREE.Mesh(geometry, createMaterial(color));
  if (position) part.position.set(...position);
  part.castShadow = options.castShadow ?? true;
  if (options.rotation) part.rotation.set(...options.rotation);
  if (options.scale) part.scale.set(...options.scale);
  parent?.add(part);
  return part;
}

function joint(parent, x, y, z) {
  const node = new THREE.Object3D();
  node.position.set(x, y, z);
  parent.add(node);
  return node;
}

function buildWeapon(style) {
  const weapon = new THREE.Group();
  const dark = 0x232b2c;
  const metal = 0x8d9a98;
  if (style === "knife") {
    mesh(cylinder(0.03, 0.035, 0.16), dark, weapon, [0, 0, 0], { rotation: [Math.PI / 2, 0, 0] });
    mesh(box(0.14, 0.03, 0.04), metal, weapon, [0, 0, 0.09]);
    mesh(cone(0.05, 0.38, 4), 0xc0d0cc, weapon, [0, 0, 0.3], { rotation: [Math.PI / 2, 0, 0] });
  } else if (style === "compact") {
    mesh(box(0.08, 0.1, 0.34), dark, weapon, [0, 0.02, 0.12]);
    mesh(box(0.07, 0.16, 0.08), dark, weapon, [0, -0.08, 0.03], { rotation: [-0.2, 0, 0] });
  } else {
    const length = style === "sniper" ? 0.95 : 0.7;
    mesh(box(0.1, 0.12, length), dark, weapon, [0, 0.02, length / 2 - 0.1]);
    mesh(cylinder(0.025, 0.025, 0.3), metal, weapon, [0, 0.03, length - 0.05], { rotation: [Math.PI / 2, 0, 0] });
    mesh(box(0.08, 0.2, 0.1), dark, weapon, [0, -0.13, 0.05], { rotation: [-0.25, 0, 0] });
    mesh(box(0.09, 0.1, 0.2), dark, weapon, [0, -0.02, -0.18]);
    if (style === "sniper") mesh(cylinder(0.04, 0.04, 0.24), 0x4d7573, weapon, [0, 0.12, 0.25], { rotation: [Math.PI / 2, 0, 0] });
  }
  addToonOutline(weapon, 1.08);
  return weapon;
}

export function createCharacter(agent, { ally = true } = {}) {
  const hash = hashString(agent.id ?? agent.name ?? "agente");
  const hairStyle = HAIR_STYLES[hash % HAIR_STYLES.length];
  const accessory = ACCESSORIES[(hash >>> 3) % ACCESSORIES.length];
  const skin = SKIN_TONES[(hash >>> 6) % SKIN_TONES.length];
  const height = 0.96 + ((hash >>> 9) % 9) * 0.0125;
  const shoulder = 0.34 + ((hash >>> 12) % 5) * 0.012;
  const suitColor = new THREE.Color(agent.color).lerp(new THREE.Color(0x26302f), 0.55);
  const armorColor = new THREE.Color(agent.color);
  const dark = 0x1f2829;

  const group = new THREE.Group();
  group.userData.agent = agent;
  const body = new THREE.Group();
  body.scale.setScalar(height);
  group.add(body);

  const hips = joint(body, 0, 1.0, 0);
  mesh(box(0.42, 0.2, 0.26), dark, hips, [0, 0, 0]);
  const spine = joint(hips, 0, 0.08, 0);
  mesh(capsule(0.22, 0.28), suitColor, spine, [0, 0.27, 0], { scale: [1.12, 1, 0.78] });
  const chestPlate = mesh(box(0.46, 0.34, 0.1), armorColor, spine, [0, 0.38, 0.16]);
  const identifier = mesh(sphere(0.055), ally ? TEAM_COLORS.ally : TEAM_COLORS.enemy, spine, [0, 0.38, 0.23], { castShadow: false });
  identifier.material = new THREE.MeshBasicMaterial({ color: ally ? TEAM_COLORS.ally : TEAM_COLORS.enemy });
  const neck = joint(spine, 0, 0.58, 0);
  mesh(cylinder(0.07, 0.08, 0.1), skin, neck, [0, 0.03, 0]);
  const head = joint(neck, 0, 0.2, 0);
  const headMesh = mesh(sphere(0.21), skin, head, [0, 0, 0], { scale: [0.9, 1.1, 0.94] });
  headMesh.name = "head";
  for (const x of [-0.075, 0.075]) mesh(box(0.04, 0.03, 0.02), 0x1b1e20, head, [x, 0.01, 0.19], { castShadow: false });

  const hairColor = new THREE.Color(agent.color).lerp(new THREE.Color(0x201a18), (hash % 3) * 0.25);
  if (hairStyle === "spiky") {
    mesh(sphere(0.225), hairColor, head, [0, 0.07, -0.02], { scale: [1, 0.62, 1.02] });
    for (const [x, tilt] of [[-0.13, -0.5], [0, 0], [0.13, 0.5]]) mesh(cone(0.1, 0.3, 6), hairColor, head, [x, 0.23, -0.02], { rotation: [0, 0, tilt] });
  } else if (hairStyle === "topknot") {
    mesh(sphere(0.225), hairColor, head, [0, 0.07, -0.02], { scale: [1, 0.6, 1.02] });
    mesh(sphere(0.095), hairColor, head, [0, 0.27, -0.04]);
  } else if (hairStyle === "sweep") {
    mesh(sphere(0.23), hairColor, head, [0, 0.06, -0.03], { scale: [1.02, 0.7, 1.05] });
    mesh(box(0.3, 0.14, 0.08), hairColor, head, [0.05, 0.12, 0.17], { rotation: [0.3, 0, -0.2] });
  } else if (hairStyle === "ponytail") {
    mesh(sphere(0.225), hairColor, head, [0, 0.07, -0.02], { scale: [1, 0.62, 1.02] });
    mesh(capsule(0.06, 0.3), hairColor, head, [0, -0.02, -0.26], { rotation: [0.5, 0, 0] });
  } else if (hairStyle === "bandana") {
    mesh(box(0.42, 0.08, 0.4), accessory === "visor" ? 0x2b3a3d : armorColor, head, [0, 0.1, -0.01]);
  } else {
    mesh(sphere(0.25), suitColor, head, [0, 0.05, -0.03], { scale: [1, 0.95, 1.05] });
  }
  if (accessory === "visor") mesh(box(0.34, 0.08, 0.08), 0x4fd2c2, head, [0, 0.03, 0.18], { castShadow: false }).material = new THREE.MeshBasicMaterial({ color: 0x4fd2c2 });
  if (accessory === "scarf") mesh(cylinder(0.17, 0.2, 0.14), 0xa63f37, neck, [0, 0.0, 0]);
  if (accessory === "cape") mesh(box(0.5, 0.6, 0.05), armorColor, spine, [0, 0.3, -0.2], { rotation: [0.12, 0, 0] });
  if (accessory === "backpack") mesh(box(0.34, 0.4, 0.16), dark, spine, [0, 0.3, -0.22]);
  if (accessory === "belt") mesh(box(0.46, 0.09, 0.3), 0x3a3224, hips, [0, 0.04, 0]);

  const makeArm = (side) => {
    const shoulderJoint = joint(spine, side * shoulder * 1.45, 0.5, 0);
    if (accessory === "pauldrons") mesh(sphere(0.15), armorColor, shoulderJoint, [0, 0.04, 0], { scale: [1.15, 0.8, 1] });
    else mesh(sphere(0.11), armorColor, shoulderJoint, [0, 0, 0]);
    mesh(capsule(0.075, 0.26), suitColor, shoulderJoint, [0, -0.2, 0]);
    const elbow = joint(shoulderJoint, 0, -0.38, 0);
    mesh(capsule(0.065, 0.24), suitColor, elbow, [0, -0.17, 0]);
    const hand = joint(elbow, 0, -0.36, 0);
    mesh(sphere(0.07), skin, hand, [0, 0, 0]);
    return { shoulder: shoulderJoint, elbow, hand };
  };
  const armL = makeArm(-1);
  const armR = makeArm(1);

  const makeLeg = (side) => {
    const thigh = joint(hips, side * 0.14, -0.04, 0);
    mesh(capsule(0.1, 0.3), dark, thigh, [0, -0.24, 0]);
    const knee = joint(thigh, 0, -0.47, 0);
    mesh(capsule(0.085, 0.28), suitColor, knee, [0, -0.22, 0]);
    const ankle = joint(knee, 0, -0.45, 0);
    mesh(box(0.14, 0.09, 0.3), dark, ankle, [0, -0.01, 0.07]);
    return { thigh, knee, ankle };
  };
  const legL = makeLeg(-1);
  const legR = makeLeg(1);

  addToonOutline(body);

  let weaponStyle = null;
  let weaponMesh = null;
  const state = { phase: Math.random() * 6, recoil: 0, abilityT: 0, hitT: 0, deathT: -1, deathDone: false, bob: 0 };
  const pose = { leanX: 0, armLx: 0, armRx: 0, armLy: 0, armRy: 0, elbowL: 0, elbowR: 0 };

  function setWeapon(style) {
    if (weaponMesh) {
      armR.hand.remove(weaponMesh);
      weaponMesh = null;
    }
    weaponStyle = style ?? null;
    if (weaponStyle) {
      weaponMesh = buildWeapon(weaponStyle);
      armR.hand.add(weaponMesh);
    }
  }

  function update(delta, input = {}) {
    const { speed = 0, aiming = false, alive = true, slowed = false, dashing = false } = input;
    if (state.deathT >= 0) {
      state.deathT = Math.min(1, state.deathT + delta / 0.7);
      const eased = 1 - Math.pow(1 - state.deathT, 3);
      body.rotation.x = -eased * (Math.PI / 2 - 0.08);
      body.position.y = (1 - eased) * 0 + eased * 0.16;
      armL.shoulder.rotation.x = damp(armL.shoulder.rotation.x, -0.5, 8, delta);
      armR.shoulder.rotation.x = damp(armR.shoulder.rotation.x, -0.3, 8, delta);
      if (state.deathT >= 1) state.deathDone = true;
      return;
    }
    if (!alive) return;

    const moving = clamp(speed, 0, 1);
    const rate = (3.2 + moving * 7.5) * (slowed ? 0.6 : 1) * (dashing ? 1.4 : 1);
    state.phase += delta * rate * (moving > 0.02 ? 1 : 0.0);
    state.recoil = Math.max(0, state.recoil - delta * 6);
    state.abilityT = Math.max(0, state.abilityT - delta);
    state.hitT = Math.max(0, state.hitT - delta * 4);
    state.bob += delta;

    const swing = Math.sin(state.phase) * moving;
    const amplitude = 0.85;
    legL.thigh.rotation.x = damp(legL.thigh.rotation.x, swing * amplitude, 18, delta);
    legR.thigh.rotation.x = damp(legR.thigh.rotation.x, -swing * amplitude, 18, delta);
    legL.knee.rotation.x = damp(legL.knee.rotation.x, Math.max(0, Math.sin(state.phase - 1.3)) * 1.15 * moving, 18, delta);
    legR.knee.rotation.x = damp(legR.knee.rotation.x, Math.max(0, Math.sin(state.phase + Math.PI - 1.3)) * 1.15 * moving, 18, delta);

    const breath = Math.sin(state.bob * 2.2) * 0.012;
    const hasLongGun = weaponStyle === "rifle" || weaponStyle === "sniper";
    let targetLean = moving * 0.14 + (dashing ? 0.25 : 0) - state.recoil * 0.05 - state.hitT * 0.22;
    let aimBlend = aiming || state.recoil > 0.05 || state.abilityT > 0 ? 1 : 0;
    if (weaponStyle === "knife") aimBlend = 0;

    // Pose alvo dos braços.
    let armLx, armRx, armLy, armRy, elbowL, elbowR;
    if (state.abilityT > 0) {
      armLx = -2.5; armRx = -2.5; armLy = 0.25; armRy = -0.25; elbowL = -0.2; elbowR = -0.2;
    } else if (weaponStyle && weaponStyle !== "knife") {
      if (aimBlend) {
        armRx = -1.4 + state.recoil * 0.25; armRy = hasLongGun ? -0.18 : 0; elbowR = hasLongGun ? -0.2 : -0.1;
        armLx = hasLongGun ? -1.3 : -1.4; armLy = hasLongGun ? 0.55 : 0.0; elbowL = hasLongGun ? -0.5 : -0.1;
      } else {
        armRx = -0.55 - swing * 0.15; armRy = -0.1; elbowR = -0.9;
        armLx = hasLongGun ? -0.7 : swing * 0.8; armLy = hasLongGun ? 0.5 : 0; elbowL = hasLongGun ? -1.0 : -0.25;
      }
    } else if (weaponStyle === "knife") {
      armRx = -0.9 + (state.recoil > 0 ? -0.8 : 0); armRy = 0; elbowR = -0.8;
      armLx = swing * 0.9; armLy = 0; elbowL = -0.3;
    } else {
      armLx = swing * 0.9; armRx = -swing * 0.9; armLy = 0; armRy = 0; elbowL = -0.25; elbowR = -0.25;
    }
    pose.leanX = damp(pose.leanX, targetLean, 12, delta);
    pose.armLx = damp(pose.armLx, armLx, 14, delta);
    pose.armRx = damp(pose.armRx, armRx, 14, delta);
    pose.armLy = damp(pose.armLy, armLy, 14, delta);
    pose.armRy = damp(pose.armRy, armRy, 14, delta);
    pose.elbowL = damp(pose.elbowL, elbowL, 14, delta);
    pose.elbowR = damp(pose.elbowR, elbowR, 14, delta);

    spine.rotation.x = pose.leanX;
    armL.shoulder.rotation.set(pose.armLx, pose.armLy, 0);
    armR.shoulder.rotation.set(pose.armRx, pose.armRy, 0);
    armL.elbow.rotation.x = pose.elbowL;
    armR.elbow.rotation.x = pose.elbowR;
    head.rotation.x = -pose.leanX * 0.6;
    body.position.y = Math.abs(Math.sin(state.phase)) * 0.045 * moving + breath;
    body.rotation.x = 0;
    spine.rotation.y = Math.sin(state.phase) * 0.12 * moving;
  }

  function play(name) {
    if (name === "fire") state.recoil = 1;
    else if (name === "ability") state.abilityT = 0.55;
    else if (name === "hit") state.hitT = 1;
    else if (name === "death") { state.deathT = 0; state.deathDone = false; }
    else if (name === "spawn") {
      state.deathT = -1; state.deathDone = false; state.recoil = 0; state.abilityT = 0; state.hitT = 0;
      body.rotation.x = 0; body.position.y = 0;
    }
  }

  function setAllyColor(isAlly) {
    identifier.material.color.setHex(isAlly ? TEAM_COLORS.ally : TEAM_COLORS.enemy);
  }

  function dispose() {
    group.traverse((child) => {
      if (child.isMesh && child.material?.isMeshBasicMaterial && child.material.color && !child.userData.isOutline) child.material.dispose();
    });
    group.parent?.remove(group);
  }

  setWeapon("compact");
  return {
    group,
    update,
    play,
    setWeapon,
    setAllyColor,
    dispose,
    get isDeathFinished() { return state.deathDone; }
  };
}

/** Estilo visual de arma do personagem a partir do catálogo (style/slot do weapons.json). */
export function weaponStyleFor(weapon) {
  if (!weapon) return null;
  if (weapon.slot === "melee") return "knife";
  if (weapon.style === "sniper") return "sniper";
  if (weapon.style === "compact") return "compact";
  return "rifle";
}

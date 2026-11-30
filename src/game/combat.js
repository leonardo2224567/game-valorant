import * as THREE from "three";
import { services } from "../core/services.js";
import { state } from "../core/state.js";
import { clamp, random } from "../core/utils.js";
import { KNIFE, SHOT_SOUND, SIDEARM, WEAPONS, slotNumber } from "../data/weapons.js";
import { renderWeaponModel } from "../render/weaponModel.js";
import { weaponStyleFor } from "../render/characters.js";
import { addKillFeed, pulseCrosshair, setMessage, showDamageDirection, showToast, updateHealthHud, updateWeaponHud } from "../ui/hud.js";
import { turn } from "./camera.js";
import { events } from "./events.js";

const raycaster = new THREE.Raycaster();
const tmpForward = new THREE.Vector3();
const tmpRight = new THREE.Vector3();
const tmpUp = new THREE.Vector3();
const tmpOrigin = new THREE.Vector3();
const tmpDirection = new THREE.Vector3();
const tmpEnd = new THREE.Vector3();

export const ammoStore = {};
let viewmodel = null;
let viewKick = 0;

export const isPlayerAlive = () => Boolean(state.player?.alive);

export function canPlayerAct() {
  return state.matchActive && !state.paused && isPlayerAlive() && (state.phase === "live" || state.phase === "planted");
}

/* ---------- Viewmodel e troca de arma ---------- */
export function buildViewmodel() {
  const camera = services.camera;
  if (viewmodel) {
    camera.remove(viewmodel);
    viewmodel.traverse((child) => child.geometry?.dispose?.());
  }
  viewmodel = renderWeaponModel(state.weapon);
  viewmodel.position.set(0.31, -0.27, -0.58);
  viewmodel.userData.baseY = -0.27;
  viewmodel.userData.baseZ = -0.58;
  viewmodel.visible = isPlayerAlive() || !state.matchActive;
  camera.add(viewmodel);
}

export function setViewmodelVisible(visible) {
  if (viewmodel) viewmodel.visible = visible;
}

export function equipWeapon(weapon) {
  if (!weapon) return;
  if (state.weapon) ammoStore[state.weapon.id] = { ammo: state.ammo, reserve: state.reserve };
  const nextSlot = slotNumber(weapon);
  if (state.weaponSlot !== nextSlot) state.lastWeaponSlot = state.weaponSlot;
  state.weaponSlot = nextSlot;
  state.weapon = weapon;
  state.pendingWeapon = weapon;
  const stored = ammoStore[weapon.id];
  state.ammo = stored?.ammo ?? weapon.magazine;
  state.reserve = stored?.reserve ?? weapon.reserve;
  state.reloading = false;
  state.reloadTimer = 0;
  state.burstLeft = 0;
  buildViewmodel();
  state.player?.character.setWeapon(weaponStyleFor(weapon));
  updateWeaponHud();
}

export function refillAllAmmo() {
  for (const key of Object.keys(ammoStore)) delete ammoStore[key];
  if (state.weapon) {
    state.ammo = state.weapon.magazine;
    state.reserve = state.weapon.reserve;
  }
}

export function selectWeaponSlot(slot) {
  let weapon = null;
  const owned = (kind) => WEAPONS.find((item) => item.id === state.wallet?.inventory.find((entry) => entry.slot === kind)?.id);
  if (slot === 1) weapon = owned("primary");
  else if (slot === 2) weapon = owned("secondary");
  else if (slot === 3) weapon = KNIFE;
  else if (slot === 4) {
    showToast(state.rules?.type === "tactical" ? (state.activeSide === "attack" ? "SPIKE · OBJETIVO TR" : "SOMENTE TR CARREGA A SPIKE") : "SEM ITEM NESTE SLOT");
    return;
  }
  if (!weapon) {
    showToast(state.rules?.type === "tactical" ? "SLOT VAZIO · ABRA A LOJA COM B" : "SLOT VAZIO");
    return;
  }
  if (state.rules?.type === "armsrace" && weapon !== state.weapon) {
    showToast("CORRIDA ARMAMENTISTA · ARMA FIXA PELO NÍVEL");
    return;
  }
  equipWeapon(weapon);
  services.audio.sfx("ui-click");
}

export function cycleWeapon(direction) {
  const hasPrimary = state.wallet?.inventory.some((item) => item.slot === "primary");
  const slots = [2, ...(hasPrimary ? [1] : []), 3];
  const index = Math.max(0, slots.indexOf(state.weaponSlot));
  selectWeaponSlot(slots[(index + direction + slots.length) % slots.length]);
}

export function equipSidearm() {
  equipWeapon(SIDEARM);
}

/* ---------- Disparo do jogador ---------- */
function crosshairBloom() {
  const moving = state.player?.speed01 ?? 0;
  const base = state.weapon?.style === "sniper" ? 0.0006 : 0.0018;
  return base + state.spread * 0.03 + moving * (state.weapon?.style === "sniper" ? 0.03 : 0.011);
}

export function shootPlayer() {
  if (!canPlayerAct() || state.fireCooldown > 0 || state.reloading) return false;
  const weapon = state.weapon;
  if (weapon.slot === "melee") {
    performKnifeAttack(false);
    return true;
  }
  if (state.ammo <= 0) {
    if (state.reserve > 0) reload();
    else {
      showToast("SEM MUNIÇÃO");
      services.audio.sfx("empty");
    }
    state.fireCooldown = 0.3;
    return false;
  }
  state.ammo--;
  state.fireCooldown = weapon.interval;
  const camera = services.camera;
  const world = services.world;
  camera.updateMatrixWorld(true);
  tmpForward.set(0, 0, -1).applyQuaternion(camera.quaternion);
  tmpRight.set(1, 0, 0).applyQuaternion(camera.quaternion);
  tmpUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
  const angle = crosshairBloom() * Math.sqrt(Math.random());
  const theta = Math.random() * Math.PI * 2;
  tmpDirection.copy(tmpForward).addScaledVector(tmpRight, Math.cos(theta) * angle).addScaledVector(tmpUp, Math.sin(theta) * angle).normalize();
  tmpOrigin.copy(camera.position);

  const wallDistance = world.rayDistance(tmpOrigin, tmpDirection, 60);
  raycaster.set(tmpOrigin, tmpDirection);
  raycaster.far = Math.min(60, wallDistance);
  const enemyGroups = state.actors.filter((actor) => actor.alive && actor.side !== state.activeSide && !actor.isPlayer).map((actor) => actor.group);
  const hit = raycaster.intersectObjects(enemyGroups, true)[0];

  let endpoint;
  let hitActor = null;
  if (hit) {
    let current = hit.object;
    while (current && !current.userData.actor) current = current.parent;
    hitActor = current?.userData.actor ?? null;
    endpoint = hit.point;
  } else {
    endpoint = tmpEnd.copy(tmpOrigin).addScaledVector(tmpDirection, Number.isFinite(wallDistance) ? wallDistance : 55);
  }
  if (hitActor) {
    const local = hitActor.group.worldToLocal(hit.point.clone());
    const region = local.y > 1.58 ? "head" : local.y < 0.62 ? "legs" : "body";
    const base = weapon.regionDamage?.[region] ?? weapon.damage;
    const falloff = clamp(1 - Math.max(0, hit.distance - 12) / Math.max(1, weapon.range) * 0.42, 0.58, 1);
    applyDamage(hitActor, base * falloff, state.player, { headshot: region === "head" });
    services.vfx.impact(hit.point, tmpDirection.clone().negate(), 0xff6a4a, { kind: "flesh" });
    pulseCrosshair(region === "head" ? 1.8 : 1.45);
  } else if (Number.isFinite(wallDistance)) {
    services.vfx.impact(endpoint, tmpDirection.clone().negate(), 0xd8d4c2, { kind: "wall" });
  }
  const muzzle = tmpOrigin.clone().addScaledVector(tmpForward, 0.9).addScaledVector(tmpRight, 0.28).addScaledVector(tmpUp, -0.2);
  services.vfx.tracer(muzzle, endpoint, state.agent.color, weapon.style === "sniper" ? 0.2 : 0.11);
  services.vfx.muzzleFlash(muzzle, tmpDirection, state.agent.color);
  services.audio.sfx(SHOT_SOUND[weapon.class] ?? "shot-rifle", { intensity: 0.9 });
  state.player.character.play("fire");

  state.spread = Math.min(1, state.spread + weapon.recoil * 0.14);
  turn(random(-0.0025, 0.0025) * weapon.recoil, weapon.recoil * (weapon.style === "sniper" ? 0.02 : 0.0075));
  viewKick = 1;
  if (state.ammo === 0 && state.reserve > 0) setTimeout(() => { if (state.ammo === 0) reload(); }, 220);
  updateHealthHud();
  return true;
}

export function performKnifeAttack(heavy) {
  if (!canPlayerAct() || state.fireCooldown > 0) return;
  state.fireCooldown = KNIFE.interval * (heavy ? 1.75 : 1);
  const camera = services.camera;
  tmpForward.set(0, 0, -1).applyQuaternion(camera.quaternion);
  raycaster.set(camera.position, tmpForward);
  raycaster.far = KNIFE.range + (heavy ? 0.35 : 0);
  const opponents = state.actors.filter((actor) => actor.alive && actor.side !== state.activeSide && !actor.isPlayer);
  const hit = raycaster.intersectObjects(opponents.map((actor) => actor.group), true)[0];
  services.audio.sfx("knife");
  if (hit) {
    let current = hit.object;
    while (current && !current.userData.actor) current = current.parent;
    const target = current?.userData.actor;
    if (target) {
      const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(target.group.quaternion);
      const toPlayer = state.player.group.position.clone().sub(target.group.position).setY(0).normalize();
      const backstab = forward.dot(toPlayer) < -0.45;
      applyDamage(target, backstab ? 220 : heavy ? 86 : KNIFE.damage, state.player, { melee: true });
      services.vfx.impact(hit.point, tmpForward.clone().negate(), backstab ? 0xef704a : 0xc0d0cc, { kind: "flesh" });
      pulseCrosshair(1.45);
    }
  }
  if (viewmodel) {
    viewmodel.rotation.x = heavy ? -0.7 : -0.42;
    setTimeout(() => { if (viewmodel) viewmodel.rotation.x = 0; }, heavy ? 220 : 140);
  }
  state.player.character.play("fire");
}

export function reload() {
  const weapon = state.weapon;
  if (state.reloading || !weapon || weapon.slot === "melee" || state.ammo === weapon.magazine || state.reserve <= 0 || !canPlayerAct()) return;
  state.reloading = true;
  state.reloadTimer = weapon.reloadSeconds || 1.5;
  services.audio.sfx("reload");
  showToast("RECARREGANDO...", (weapon.reloadSeconds || 1.5) * 1000);
  updateHealthHud();
}

/** Temporizadores da arma do jogador (recarga, cadência, dispersão, balanço do viewmodel). */
export function updatePlayerWeapon(delta) {
  state.fireCooldown = Math.max(0, state.fireCooldown - delta);
  state.spread = Math.max(0, state.spread - delta * 0.9);
  if (state.reloading) {
    state.reloadTimer -= delta;
    if (state.reloadTimer <= 0) {
      state.reloading = false;
      const loaded = Math.min(state.weapon.magazine - state.ammo, state.reserve);
      state.ammo += loaded;
      state.reserve -= loaded;
      showToast("CARREGADOR COMPLETO", 900);
      updateHealthHud();
    }
  }
  const mode = state.weapon?.fireMode;
  if (state.fireHeld && state.fireCooldown <= 0 && (mode === "automatic" || mode === "burst")) shootPlayer();
  if (viewmodel) {
    viewKick = Math.max(0, viewKick - delta * 9);
    const speed = state.player?.speed01 ?? 0;
    viewmodel.position.y = viewmodel.userData.baseY + Math.sin(state.player?.character ? state.elapsed * 12 : 0) * speed * 0.012 - viewKick * 0.03;
    viewmodel.position.z = viewmodel.userData.baseZ + viewKick * 0.06;
  }
}

/* ---------- Dano ---------- */
export function applyDamage(target, amount, source, info = {}) {
  if (!target.alive || target.invulnerable) return;
  let remaining = amount;
  if (target.armor > 0) {
    const absorbed = Math.min(target.armor, remaining * 0.48);
    target.armor -= absorbed;
    remaining -= absorbed;
  }
  target.hp -= remaining;
  if (target.isPlayer) {
    state.health = target.hp;
    state.armor = target.armor;
    updateHealthHud();
    services.postfx.kick("damage", clamp(amount / 40, 0.3, 1));
    services.audio.sfx("hurt");
    if (source && !source.isPlayer) showDamageDirection(source.group.position);
  } else {
    target.character.play("hit");
    if (source?.isPlayer) services.audio.sfx(info.headshot ? "headshot" : "hit");
  }
  if (target.hp <= 0) killActor(target, source, info);
}

function killActor(target, source, info) {
  target.hp = 0;
  target.alive = false;
  target.diedAt = state.elapsed;
  target.character.play("death");
  services.vfx.death(target.group.position.clone().setY(1), target.agent.color);
  services.audio.sfx(target.isPlayer ? "death" : "kill", { position: target.group.position });
  if (target.isPlayer) {
    state.deaths++;
    setViewmodelVisible(false);
    setMessage("VOCÊ FOI ELIMINADO", 1.3);
    services.postfx.kick("damage", 1);
  }
  if (source?.isPlayer) {
    state.kills++;
    services.postfx.kick("hit", 0.8);
  }
  if (source) addKillFeed(source.agent.name, target.agent.name, Boolean(source.isPlayer), Boolean(info.headshot));
  events.emit("kill", { target, source, info });
}

/* ---------- Disparo dos bots ---------- */
export function fireBot(actor, target, damageBase = 13) {
  if (!actor.alive || !target.alive) return;
  const world = services.world;
  const profile = state.rules?.difficultyProfile ?? { accuracy: 1, damage: 1 };
  tmpOrigin.copy(actor.group.position).y += 1.55;
  const aim = target.isPlayer ? services.camera.position.clone() : target.group.position.clone().add(new THREE.Vector3(0, 1.25, 0));
  const direction = aim.clone().sub(tmpOrigin);
  const distance = direction.length();
  if (distance > 39 || distance < 0.5 || world.segmentBlocked(tmpOrigin, aim)) return;
  direction.normalize();
  const accuracy = clamp((0.92 - distance * 0.017) * profile.accuracy, 0.22, 0.88);
  const hit = Math.random() < accuracy;
  const end = hit ? aim : aim.clone().add(new THREE.Vector3(random(-1.2, 1.2), random(-0.6, 0.6), random(-1.2, 1.2)));
  const muzzle = tmpOrigin.clone().addScaledVector(direction, 0.7);
  services.vfx.tracer(muzzle, end, actor.agent.color, 0.1);
  services.vfx.muzzleFlash(muzzle, direction, actor.agent.color);
  services.audio.sfx("shot-rifle", { position: actor.group.position, intensity: clamp(1 - distance / 45, 0.25, 0.8) });
  actor.character.play("fire");
  if (hit) applyDamage(target, damageBase * random(0.7, 1.15) * profile.damage, actor);
}

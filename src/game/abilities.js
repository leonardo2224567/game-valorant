import * as THREE from "three";
import { services } from "../core/services.js";
import { state } from "../core/state.js";
import { angleDifference, flatDistance, random } from "../core/utils.js";
import { KIND_COOLDOWN } from "../data/agents.js";
import { showToast, updateHealthHud } from "../ui/hud.js";
import { applyDamage, canPlayerAct } from "./combat.js";

const up = (vector, amount) => vector.clone().add(new THREE.Vector3(0, amount, 0));

export function abilityCooldownFor(kind) {
  if (state.rules?.type === "training") return 3;
  const multiplier = state.rules?.modifier?.abilityCooldown ?? 1;
  return (KIND_COOLDOWN[kind] ?? 15) * multiplier;
}

function enemiesOf(actor) {
  return state.actors.filter((candidate) => candidate.alive && candidate.side !== actor.side);
}

/** Habilidade única do jogador (tecla Q). */
export function usePlayerAbility() {
  const actor = state.player;
  if (!canPlayerAct() || !actor) return;
  if (state.abilityCooldown > 0) {
    showToast(`HABILIDADE RECARREGANDO · ${Math.ceil(state.abilityCooldown)}S`);
    services.audio.sfx("ui-error");
    return;
  }
  const { camera, world, vfx, audio, postfx } = services;
  const agent = state.agent;
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  const flatForward = forward.clone().setY(0).normalize();
  const origin = camera.position.clone();
  const enemies = enemiesOf(actor);
  state.abilityCooldown = abilityCooldownFor(agent.kind);
  const position = actor.group.position;
  const color = agent.color;
  audio.sfx(`ability-${agent.kind}`);
  postfx.kick("ability", 0.8);
  actor.character.play("ability");

  if (agent.kind === "dash") {
    const start = position.clone();
    const destination = start.clone().addScaledVector(flatForward, 8.5);
    world.resolveMove(destination);
    position.set(destination.x, 0, destination.z);
    camera.position.x = position.x;
    camera.position.z = position.z;
    vfx.abilityEffect("dash", start, flatForward, color, { range: start.distanceTo(position) });
    showToast(`${agent.ability.toUpperCase()} · AVANÇO`);
  } else if (agent.kind === "slow") {
    vfx.abilityEffect("slow", position.clone(), flatForward, color, { radius: 10 });
    for (const enemy of enemies) {
      if (flatDistance(position, enemy.group.position) < 10 && !world.segmentBlocked(origin, up(enemy.group.position, 1))) {
        enemy.slowedUntil = state.elapsed + 4;
        vfx.ring(enemy.group.position.clone(), color, 0.6, 0.4);
      }
    }
    showToast(`${agent.ability.toUpperCase()} · ZONA DE CONTROLE`);
  } else if (agent.kind === "heal") {
    actor.hp = Math.min(actor.maxHp, actor.hp + 36);
    state.health = actor.hp;
    for (const ally of state.actors.filter((candidate) => candidate.side === actor.side && candidate.alive && candidate !== actor && flatDistance(position, candidate.group.position) < 6)) {
      ally.hp = Math.min(ally.maxHp, ally.hp + 18);
    }
    updateHealthHud();
    postfx.kick("heal", 0.7);
    vfx.abilityEffect("heal", position.clone(), flatForward, color, { radius: 1.4 });
    showToast(`${agent.ability.toUpperCase()} · VIDA RECUPERADA`);
  } else if (agent.kind === "slash" || agent.kind === "spin") {
    const spin = agent.kind === "spin";
    for (const enemy of enemies.filter((target) => flatDistance(position, target.group.position) < (spin ? 7.5 : 15))) {
      const toEnemy = Math.atan2(enemy.group.position.x - position.x, enemy.group.position.z - position.z);
      const aim = Math.atan2(flatForward.x, flatForward.z);
      if (spin || Math.abs(angleDifference(toEnemy, aim)) < 0.48) applyDamage(enemy, spin ? 51 : 45, actor);
    }
    const start = position.clone();
    const destination = start.clone().addScaledVector(flatForward, 3.8);
    world.resolveMove(destination);
    position.set(destination.x, 0, destination.z);
    camera.position.x = position.x;
    camera.position.z = position.z;
    vfx.abilityEffect(agent.kind, position.clone(), flatForward, color, { radius: spin ? 3 : 1.8, range: 15 });
    showToast(`${agent.ability.toUpperCase()} · CORTE`);
  } else if (agent.kind === "beam") {
    const target = enemies
      .filter((enemy) => {
        const aim = up(enemy.group.position, 1.3);
        const toTarget = aim.clone().sub(origin).normalize();
        return toTarget.dot(forward) > 0.86 && flatDistance(position, enemy.group.position) < 31 && !world.segmentBlocked(origin, aim);
      })
      .sort((a, b) => flatDistance(position, a.group.position) - flatDistance(position, b.group.position))[0];
    const range = target ? origin.distanceTo(up(target.group.position, 1.25)) : 28;
    vfx.abilityEffect("beam", origin.clone().addScaledVector(forward, 0.8).add(new THREE.Vector3(0, -0.2, 0)), forward, color, { range });
    if (target) applyDamage(target, 60, actor);
    showToast(`${agent.ability.toUpperCase()} · IMPACTO`);
  }
}

/** Habilidade simplificada dos bots. */
export function useBotAbility(actor, target) {
  const { world, vfx, audio } = services;
  actor.nextAbility = state.elapsed + random(13, 19);
  const enemies = enemiesOf(actor);
  const kind = actor.agent.kind;
  const position = actor.group.position;
  const chest = up(position, 1.45);
  const aimPoint = up(target.group.position, 1.3);
  const visible = flatDistance(position, target.group.position) < 30 && !world.segmentBlocked(chest, aimPoint);
  const direction = new THREE.Vector3(target.group.position.x - position.x, 0, target.group.position.z - position.z).normalize();
  const position3 = position.clone();
  const hearing = { position, intensity: 0.7 };

  if (kind === "heal") {
    const hurt = state.actors.filter((candidate) => candidate.side === actor.side && candidate.alive && candidate.hp < candidate.maxHp * 0.72);
    if (!hurt.length) return;
    for (const ally of hurt) ally.hp = Math.min(ally.maxHp, ally.hp + 25);
    vfx.abilityEffect("heal", position3, direction, actor.agent.color, { radius: 1.2 });
    audio.sfx("ability-heal", hearing);
  } else if (kind === "dash") {
    actor.dashUntil = state.elapsed + 1.8;
    const destination = position.clone().addScaledVector(direction, 2.2);
    world.resolveMove(destination);
    vfx.abilityEffect("dash", position3, direction, actor.agent.color, { range: 2.2 });
    position.set(destination.x, 0, destination.z);
    audio.sfx("ability-dash", hearing);
  } else if (kind === "slow") {
    let affected = false;
    for (const enemy of enemies) {
      if (flatDistance(position, enemy.group.position) < 10 && !world.segmentBlocked(chest, up(enemy.group.position, 1.3))) {
        enemy.slowedUntil = state.elapsed + 3.5;
        affected = true;
      }
    }
    if (!affected) return;
    vfx.abilityEffect("slow", position3, direction, actor.agent.color, { radius: 10 });
    audio.sfx("ability-slow", hearing);
  } else if (kind === "spin") {
    const nearby = enemies.filter((candidate) => flatDistance(position, candidate.group.position) < 6.5);
    if (!nearby.length) return;
    for (const enemy of nearby) applyDamage(enemy, 28, actor);
    vfx.abilityEffect("spin", position3, direction, actor.agent.color, { radius: 2.2 });
    audio.sfx("ability-spin", hearing);
  } else if (kind === "slash") {
    if (!visible || flatDistance(position, target.group.position) >= 8) return;
    applyDamage(target, 35, actor);
    vfx.abilityEffect("slash", position3, direction, actor.agent.color, { radius: 1.2, range: 8 });
    audio.sfx("ability-slash", hearing);
  } else if (kind === "beam") {
    if (!visible) return;
    applyDamage(target, 32, actor);
    vfx.abilityEffect("beam", chest, aimPoint.clone().sub(chest).normalize(), actor.agent.color, { range: chest.distanceTo(aimPoint) });
    audio.sfx("ability-beam", hearing);
  }
  actor.character.play("ability");
}

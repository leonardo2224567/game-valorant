import * as THREE from "three";
import { services } from "../core/services.js";
import { state } from "../core/state.js";
import { angleDifference, clamp, flatDistance, random } from "../core/utils.js";
import { SITE_POSITIONS } from "../world/world.js";
import { useBotAbility } from "./abilities.js";
import { fireBot } from "./combat.js";
import { events } from "./events.js";
import { closestSite } from "./player.js";

const eye = new THREE.Vector3();
const targetEye = new THREE.Vector3();
const waypoint = { x: 0, z: 0 };

function enemiesAlive(actor) {
  return state.actors.filter((candidate) => candidate.alive && candidate.side !== actor.side);
}

/** Atualiza alvo e linha de visão a cada ~0.25 s (o resto do tempo usa o cache). */
function think(actor, delta) {
  actor.thinkIn -= delta;
  if (actor.thinkIn > 0) return;
  actor.thinkIn = 0.2 + Math.random() * 0.1;
  let best = null;
  let bestDistance = Infinity;
  for (const enemy of enemiesAlive(actor)) {
    const distance = flatDistance(actor.group.position, enemy.group.position);
    if (distance < bestDistance) { best = enemy; bestDistance = distance; }
  }
  const hadSight = actor.los;
  actor.target = best;
  actor.distance = bestDistance;
  if (best) {
    eye.copy(actor.group.position).setY(1.55);
    targetEye.copy(best.group.position).setY(1.35);
    actor.los = bestDistance < 28 && !services.world.segmentBlocked(eye, targetEye);
  } else actor.los = false;
  if (actor.los && !hadSight) {
    const [min, max] = (state.rules?.difficultyProfile ?? { reaction: [0.47, 1.02] }).reaction;
    actor.nextShot = Math.max(actor.nextShot, state.elapsed + random(min * 0.5, max * 0.6));
  }
}

function desiredGoal(actor) {
  const type = state.rules?.type;
  if (type !== "tactical") return actor.target ? actor.target.group.position : SITE_POSITIONS[actor.guardSite];
  const carrier = state.spikeCarrier?.alive ? state.spikeCarrier : null;
  if (actor.side === "attack") {
    if (actor.isSpikeCarrier && state.phase !== "planted") return closestSite(actor.group.position)[1];
    if (state.phase === "planted" && state.spikeObject) return state.spikeObject.position;
    if (carrier && carrier !== actor) return carrier.group.position;
    return SITE_POSITIONS[actor.guardSite];
  }
  if (state.phase === "planted" && state.spikeObject) return state.spikeObject.position;
  if (carrier) return carrier.group.position;
  return SITE_POSITIONS[actor.guardSite];
}

function stopDistanceFor(actor) {
  if (state.rules?.type !== "tactical") return actor.target ? 7 : 2;
  if (actor.isSpikeCarrier && state.phase !== "planted") return 1.6;
  if (actor.side === "defend" && state.phase === "planted") return 1.3;
  if (actor.side === "attack" && state.phase === "planted") return 4.5;
  return actor.side === "attack" ? 4.2 : 5.1;
}

export function updateBots(delta) {
  const world = services.world;
  const profile = state.rules?.difficultyProfile ?? { speed: 1 };
  const speedModifier = state.rules?.modifier?.speed ?? 1;
  const tactical = state.rules?.type === "tactical";
  for (const actor of state.actors) {
    if (actor.isPlayer) continue;
    if (!actor.alive || actor.isDummy) { actor.speed01 = 0; continue; }
    if (state.phase === "buy" || state.phase === "post") { actor.speed01 = 0; continue; }
    think(actor, delta);
    const position = actor.group.position;
    const target = actor.target;
    const engaging = Boolean(target && actor.los && actor.distance < 21 && actor.distance > 3);
    let moved = 0;

    // Movimento: contorna obstáculos pelo campo de fluxo; lateraliza quando em combate.
    const goal = desiredGoal(actor);
    const goalDistance = flatDistance(position, goal);
    const maxSpeed = (actor.agent.kind === "dash" ? 3.35 : 2.7) * profile.speed * speedModifier * (state.elapsed < actor.slowedUntil ? 0.43 : 1) * (state.elapsed < actor.dashUntil ? 1.7 : 1);
    let dirX = 0;
    let dirZ = 0;
    if (engaging && actor.distance < 12) {
      if (state.elapsed >= actor.strafeUntil) {
        actor.strafeDir = Math.random() < 0.5 ? -1 : 1;
        actor.strafeUntil = state.elapsed + random(0.8, 1.8);
      }
      const toTarget = new THREE.Vector2(target.group.position.x - position.x, target.group.position.z - position.z).normalize();
      dirX = -toTarget.y * actor.strafeDir * 0.6;
      dirZ = toTarget.x * actor.strafeDir * 0.6;
    } else if (goalDistance > stopDistanceFor(actor) || (!tactical && !target)) {
      if (state.elapsed >= actor.waypointAt) {
        actor.hasWaypoint = world.stepToward(position, goal.x, goal.z, waypoint);
        actor.waypointX = waypoint.x;
        actor.waypointZ = waypoint.z;
        actor.waypointAt = state.elapsed + 0.25;
      }
      if (actor.hasWaypoint) {
        dirX = actor.waypointX - position.x;
        dirZ = actor.waypointZ - position.z;
      } else {
        dirX = goal.x - position.x;
        dirZ = goal.z - position.z;
      }
    }
    const length = Math.hypot(dirX, dirZ);
    if (length > 0.05) {
      const step = Math.min(maxSpeed * delta, goalDistance > 0 ? Math.max(goalDistance, 0.5) : maxSpeed * delta);
      const before = position.clone();
      position.x += (dirX / length) * step;
      position.z += (dirZ / length) * step;
      world.resolveMove(position);
      moved = position.distanceTo(before);
      if (!engaging || actor.distance >= 12) actor.desiredYaw = Math.atan2(dirX, dirZ);
    }
    actor.speed01 = clamp(moved / (maxSpeed * delta + 1e-6), 0, 1);
    if (moved > 0.001) {
      actor.stepTimer -= delta;
      if (actor.stepTimer <= 0 && flatDistance(position, services.camera.position) < 18) {
        services.audio.sfx("step", { position, intensity: 0.35 });
        actor.stepTimer = 0.42;
      }
    }

    // Mira/rotação suave: em combate encara o alvo.
    if (target && actor.los) actor.desiredYaw = Math.atan2(target.group.position.x - position.x, target.group.position.z - position.z);
    const diff = angleDifference(actor.desiredYaw, actor.group.rotation.y);
    actor.group.rotation.y += diff * Math.min(1, 12 * delta);
    actor.aiming = Boolean(target && actor.los);

    // Tiro e habilidade.
    if (target && actor.los && actor.distance < 23 && actor.distance > 1.1 && state.elapsed >= actor.nextShot) {
      const [min, max] = (state.rules?.difficultyProfile ?? { reaction: [0.47, 1.02] }).reaction;
      actor.nextShot = state.elapsed + random(min, max);
      fireBot(actor, target, actor.agent.kind === "beam" ? 17 : 13);
    }
    if (target && actor.distance < 25 && state.elapsed >= actor.nextAbility) useBotAbility(actor, target);

    if (!tactical) continue;
    // Plantar (carregador da spike) e desarmar (defensores perto da spike).
    if (actor.side === "attack" && actor.isSpikeCarrier && state.phase === "live") {
      const [siteName, site] = closestSite(position);
      if (flatDistance(position, site) < 2.4 && !(engaging && actor.distance < 10)) {
        actor.plantProgress += delta;
        if (actor.plantProgress >= 3.4) events.emit("plant", { actor, site: siteName });
      } else actor.plantProgress = 0;
    } else actor.plantProgress = 0;
    if (actor.side === "defend" && state.phase === "planted" && state.spikeObject && flatDistance(position, state.spikeObject.position) < 2.4 && !(engaging && actor.distance < 9)) {
      actor.defuseProgress += delta;
      if (actor.defuseProgress >= 4) events.emit("defuse", { actor });
    } else actor.defuseProgress = 0;
  }
}

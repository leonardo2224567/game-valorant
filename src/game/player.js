import * as THREE from "three";
import { dom } from "../core/dom.js";
import { services } from "../core/services.js";
import { state } from "../core/state.js";
import { clamp } from "../core/utils.js";
import { SITE_POSITIONS } from "../world/world.js";
import { flatDistance } from "../core/utils.js";
import { keys, touchMove } from "./controls.js";
import { events } from "./events.js";

const yAxis = new THREE.Vector3(0, 1, 0);
const movement = new THREE.Vector3();
const current = new THREE.Vector3();

export const EYE_HEIGHT = 1.68;

export function closestSite(position) {
  return Object.entries(SITE_POSITIONS).sort((a, b) => flatDistance(position, a[1]) - flatDistance(position, b[1]))[0];
}

export function playerSpeedMultiplier() {
  return (state.weapon?.mobility ?? 1) * (state.rules?.modifier?.speed ?? 1);
}

/** Movimento WASD/toque, colisão e sincronização do corpo do jogador com a câmera. */
export function updatePlayerMovement(delta) {
  const player = state.player;
  if (!player) return;
  const camera = services.camera;
  if (!player.alive || state.phase === "buy" || state.phase === "post" || state.paused) {
    player.speed01 = 0;
    return;
  }
  let x = Number(keys.has("d") || keys.has("arrowright")) - Number(keys.has("a") || keys.has("arrowleft"));
  let z = Number(keys.has("s") || keys.has("arrowdown")) - Number(keys.has("w") || keys.has("arrowup"));
  x += touchMove.x;
  z += touchMove.y;
  const length = Math.hypot(x, z);
  if (length > 1) { x /= length; z /= length; }
  const running = keys.has("shift");
  const maxSpeed = (running ? 8.1 : 5.7) * playerSpeedMultiplier();
  movement.set(x, 0, z).multiplyScalar(maxSpeed * delta).applyAxisAngle(yAxis, camera.rotation.y);
  current.set(camera.position.x, 0, camera.position.z).add(movement);
  services.world.resolveMove(current);
  camera.position.set(current.x, EYE_HEIGHT, current.z);
  player.group.position.set(current.x, 0, current.z);
  player.group.rotation.y = state.look.x + Math.PI;
  player.speed01 = clamp(Math.min(length, 1) * (running ? 1 : 0.7), 0, 1);
  if (length > 0.1) {
    player.stepTimer = (player.stepTimer ?? 0) - delta;
    if (player.stepTimer <= 0) {
      services.audio.sfx("step", { intensity: running ? 0.5 : 0.3 });
      player.stepTimer = running ? 0.3 : 0.45;
    }
  }
}

/** Plantar / desarmar a spike segurando E. */
export function updatePlayerInteraction(delta) {
  const player = state.player;
  const type = state.rules?.type;
  const visible = (flag) => dom.interaction.classList.toggle("visible", flag);
  if (type !== "tactical" || !player?.alive || (state.phase !== "live" && state.phase !== "planted")) {
    visible(false);
    state.interactionProgress = 0;
    return;
  }
  let text = "";
  let required = 3;
  if (state.phase === "live" && state.activeSide === "attack" && player.isSpikeCarrier) {
    const [name, site] = closestSite(player.group.position);
    if (flatDistance(player.group.position, site) < 3.5) text = `PLANTAR SPIKE NO SITE ${name}`;
  } else if (state.phase === "planted" && state.activeSide === "defend" && state.spikeObject && flatDistance(player.group.position, state.spikeObject.position) < 3.5) {
    text = "DESARMAR A SPIKE";
    required = 4;
  }
  if (!text) {
    visible(false);
    state.interactionProgress = 0;
    return;
  }
  visible(true);
  dom.interactionText.textContent = text;
  if (state.interactionHeld) state.interactionProgress += delta;
  else state.interactionProgress = Math.max(0, state.interactionProgress - delta * 1.5);
  const percent = Math.round(clamp(state.interactionProgress / required, 0, 1) * 100);
  dom.interactionPercent.textContent = `${percent}%`;
  dom.interactionFill.style.width = `${percent}%`;
  dom.interaction.setAttribute("aria-valuenow", String(percent));
  if (state.interactionProgress >= required) {
    state.interactionProgress = 0;
    state.interactionHeld = false;
    if (state.phase === "live") events.emit("plant", { actor: player, site: closestSite(player.group.position)[0] });
    else events.emit("defuse", { actor: player });
  }
}

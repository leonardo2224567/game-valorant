import { services } from "../core/services.js";
import { state } from "../core/state.js";
import { clamp } from "../core/utils.js";

/** Orientação da câmera em primeira pessoa: state.look = { x: guinada, y: arfagem }. */
state.look = { x: 0, y: 0 };

export function applyLook() {
  services.camera.rotation.set(state.look.y, state.look.x, 0);
}

export function turn(deltaYaw, deltaPitch) {
  state.look.x += deltaYaw;
  state.look.y = clamp(state.look.y + deltaPitch, -1.18, 1.18);
  applyLook();
}

export function setLook(yaw, pitch = 0) {
  state.look.x = yaw;
  state.look.y = pitch;
  applyLook();
}

import * as THREE from "three";

export const clamp = THREE.MathUtils.clamp;
export const lerp = THREE.MathUtils.lerp;
export const random = (min, max) => min + Math.random() * (max - min);
export const flatDistance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const sideLabel = (side) => (side === "attack" ? "TR" : "CT");

/** Suaviza `current` em direção a `target` independente do framerate. */
export const damp = (current, target, lambda, delta) => lerp(current, target, 1 - Math.exp(-lambda * delta));

export function angleDifference(a, b) {
  let difference = a - b;
  while (difference < -Math.PI) difference += Math.PI * 2;
  while (difference > Math.PI) difference -= Math.PI * 2;
  return difference;
}

export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[character]);
}

/** Gerador pseudoaleatório determinístico (mulberry32). Retorna função () => [0, 1). */
export function createRng(seed = 1) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(text) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function shuffle(items, rng = Math.random) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const next = Math.floor(rng() * (index + 1));
    [copy[index], copy[next]] = [copy[next], copy[index]];
  }
  return copy;
}

export const formatClock = (seconds) => String(Math.max(0, Math.ceil(seconds))).padStart(2, "0");

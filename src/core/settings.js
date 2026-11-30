import { TEAM_COLORS } from "../render/characters.js";

const STORAGE_KEY = "anime-strike-settings";

export const DEFAULT_SETTINGS = {
  graphics: "medium",
  sensitivity: 1,
  master: 0.8,
  sfx: 1,
  music: 0.35,
  muted: false,
  reduceMotion: false,
  highContrast: false,
  colorblind: "none", // none | deuteranopia | tritanopia
  uiScale: 1,
  crosshairColor: "#f7f6e8",
  crosshairSize: 1,
  showHints: true
};

export const settings = { ...DEFAULT_SETTINGS };
const listeners = new Set();

const COLORBLIND_TEAMS = {
  none: { ally: 0x73cbb6, enemy: 0xed7859, cssAlly: "#70b8a4", cssEnemy: "#ef704a" },
  deuteranopia: { ally: 0x4aa3ff, enemy: 0xffb000, cssAlly: "#4aa3ff", cssEnemy: "#ffb000" },
  tritanopia: { ally: 0x2ec4b6, enemy: 0xff5d8f, cssAlly: "#2ec4b6", cssEnemy: "#ff5d8f" }
};

export function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (saved && typeof saved === "object") Object.assign(settings, sanitize(saved));
    else {
      // Migração das chaves antigas.
      const quality = localStorage.getItem("anime-strike-graphics");
      const sensitivity = Number(localStorage.getItem("anime-strike-sensitivity"));
      if (["low", "medium", "high"].includes(quality)) settings.graphics = quality;
      if (sensitivity >= 0.25 && sensitivity <= 1.5) settings.sensitivity = sensitivity;
    }
  } catch { /* usa os padrões */ }
  if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches && !localStorage.getItem(STORAGE_KEY)) settings.reduceMotion = true;
  return settings;
}

function sanitize(input) {
  const clean = {};
  const number = (key, min, max) => { if (Number.isFinite(input[key])) clean[key] = Math.min(max, Math.max(min, input[key])); };
  if (["low", "medium", "high"].includes(input.graphics)) clean.graphics = input.graphics;
  number("sensitivity", 0.25, 1.5);
  number("master", 0, 1);
  number("sfx", 0, 1);
  number("music", 0, 1);
  number("uiScale", 0.85, 1.3);
  number("crosshairSize", 0.6, 2);
  for (const key of ["muted", "reduceMotion", "highContrast", "showHints"]) if (typeof input[key] === "boolean") clean[key] = input[key];
  if (["none", "deuteranopia", "tritanopia"].includes(input.colorblind)) clean.colorblind = input.colorblind;
  if (typeof input.crosshairColor === "string" && /^#[0-9a-f]{6}$/i.test(input.crosshairColor)) clean.crosshairColor = input.crosshairColor;
  return clean;
}

export function saveSettings() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch { /* sessão apenas */ }
}

export function updateSetting(key, value) {
  Object.assign(settings, sanitize({ ...settings, [key]: value }));
  applySettings();
  saveSettings();
}

export function onSettingsChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Aplica classes/variáveis CSS globais e notifica os módulos (áudio, pós-processamento, mundo). */
export function applySettings() {
  const root = document.documentElement;
  root.classList.toggle("reduce-motion", settings.reduceMotion);
  root.classList.toggle("high-contrast", settings.highContrast);
  root.dataset.colorblind = settings.colorblind;
  root.style.setProperty("--ui-scale", String(settings.uiScale));
  root.style.setProperty("--xh-color", settings.crosshairColor);
  root.style.setProperty("--xh-size", String(settings.crosshairSize));
  const palette = COLORBLIND_TEAMS[settings.colorblind] ?? COLORBLIND_TEAMS.none;
  TEAM_COLORS.ally = palette.ally;
  TEAM_COLORS.enemy = palette.enemy;
  root.style.setProperty("--orange", palette.cssEnemy);
  root.style.setProperty("--teal", palette.cssAlly);
  for (const listener of listeners) listener(settings);
}

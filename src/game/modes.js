import modeData from "../data/game-modes.json";

export const MATCH_MODES = modeData.items;
export const DIFFICULTIES = modeData.difficulties;
export const MODIFIERS = modeData.modifiers;
export const ARMS_RACE_ORDER = modeData.armsRace;

export const getMode = (id) => MATCH_MODES.find((mode) => mode.id === id) ?? MATCH_MODES.find((mode) => mode.id === "quick");

/** Modificador do dia: determinístico por data local (muda à meia-noite). */
export function dailyModifier(date = new Date()) {
  const key = date.getFullYear() * 372 + date.getMonth() * 31 + date.getDate();
  return MODIFIERS[key % MODIFIERS.length];
}

/** Um modo está liberado quando não exige nada ou o requisito consta nas estatísticas. */
export function isModeUnlocked(mode, stats) {
  if (!mode.requires) return true;
  if (mode.requires === "training") return Boolean(stats?.trainingDone);
  return true;
}

/** Regras efetivas do modo (mescla opções da sala personalizada e modificador diário). */
export function resolveRules(mode, custom = {}, date = new Date()) {
  const rules = { ...mode.rules };
  if (rules.custom) {
    rules.difficulty = custom.difficulty ?? rules.difficulty;
    rules.winTo = custom.winTo ?? rules.winTo;
    rules.swapAfter = rules.winTo;
    rules.maxRounds = rules.winTo * 2 - 1;
  }
  rules.modifier = rules.rotating ? dailyModifier(date) : null;
  rules.difficultyProfile = DIFFICULTIES[rules.difficulty] ?? DIFFICULTIES.normal;
  return rules;
}

/** Pontos de ranque ganhos/perdidos (modo competitivo). */
export function rankDelta(won, roundDiff) {
  return won ? 18 + Math.min(12, Math.max(0, roundDiff) * 2) : -(12 + Math.min(8, Math.max(0, -roundDiff)));
}

const TIERS = ["FERRO", "BRONZE", "PRATA", "OURO", "PLATINA", "DIAMANTE", "ASCENDENTE", "IMORTAL"];
export function rankName(points) {
  const clamped = Math.max(0, points);
  const tier = Math.min(TIERS.length - 1, Math.floor(clamped / 100));
  return tier === TIERS.length - 1 ? TIERS[tier] : `${TIERS[tier]} ${Math.floor((clamped % 100) / 34) + 1}`;
}

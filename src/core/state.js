import { AGENTS } from "../data/agents.js";

/** Estado único e mutável do jogo. Módulos leem/escrevem aqui em vez de variáveis soltas. */
export const state = {
  // ----- seleção do menu -----
  agent: AGENTS[0],
  mapId: "walls",
  mapSeed: 1,
  modeId: "quick",
  preferredSide: "attack",
  custom: { difficulty: "normal", winTo: 6 },
  profile: { nickname: "", stats: { kills: 0, wins: 0, matches: 0, rounds: 0, lastMatch: "", modeRecords: {}, trainingDone: false, rankPoints: 0 } },

  // ----- partida -----
  rules: null,
  matchActive: false,
  paused: false,
  phase: "lobby", // lobby | buy | live | planted | post
  activeSide: "attack",
  roundNumber: 1,
  wins: { ally: 0, enemy: 0 }, // por EQUIPE (a do jogador / a rival), não por lado
  lossStreak: 0,
  roundWasPlanted: false,
  roundSeconds: 95,
  spikeSeconds: 40,
  nextRoundTimer: 0,
  roundEnded: false,
  matchSeconds: 0,
  teamKills: { attack: 0, defend: 0 },
  trainingKills: 0,
  elapsed: 0,
  roster: [],
  actors: [],
  player: null,
  spikeCarrier: null,
  spikeObject: null,

  // ----- jogador -----
  wallet: null,
  weapon: null,
  pendingWeapon: null,
  weaponSlot: 2,
  lastWeaponSlot: 2,
  health: 100,
  armor: 50,
  ammo: 0,
  reserve: 0,
  reloading: false,
  reloadTimer: 0,
  fireCooldown: 0,
  fireHeld: false,
  burstLeft: 0,
  spread: 0,
  abilityCooldown: 0,
  kills: 0,
  deaths: 0,
  armsLevel: 0,
  respawnTimer: 0,
  interactionHeld: false,
  interactionProgress: 0,
  pointerLocked: false,
  buyMenuOpen: false,
  menuOpenAt: 0
};

export const sideLabel = (side) => (side === "attack" ? "TR" : "CT");
export const oppositeSide = (side) => (side === "attack" ? "defend" : "attack");
/** Rounds vencidos pela equipe que joga no lado informado (as vitórias acompanham a equipe, não o lado). */
export const winsFor = (side) => (side === state.activeSide ? state.wins.ally : state.wins.enemy);

import * as THREE from "three";
import { dom, isTouchDevice } from "../core/dom.js";
import { services } from "../core/services.js";
import { saveProfileStats } from "../core/profile.js";
import { state, oppositeSide, sideLabel } from "../core/state.js";
import { clamp, random, shuffle } from "../core/utils.js";
import { AGENTS } from "../data/agents.js";
import { SIDEARM, WEAPONS, getWeapon, KNIFE } from "../data/weapons.js";
import { applyDeath, awardKill, awardObjective, awardRound, buyItem, createWallet } from "../economy/economy.js";
import { createCharacter, weaponStyleFor } from "../render/characters.js";
import { rebuildWorld } from "../world/manager.js";
import { ARENA_BOUNDS, SITE_POSITIONS, SPAWN_X } from "../world/world.js";
import { addKillFeed, setMessage, showToast, updateAbilityHud, updateClockHud, updateHealthHud, updateObjectiveHud, updateScoreHud, updateTeamsHud, updateWalletHud, updateWeaponHud } from "../ui/hud.js";
import { renderBuyItems, setBuyMenu } from "../ui/shop.js";
import { showEndCard, hideEndCard, showRoundCard } from "../ui/overlays.js";
import { updateBots } from "./ai.js";
import { applyLook, setLook } from "./camera.js";
import { ARMS_RACE_ORDER, getMode, rankDelta, rankName, resolveRules } from "./modes.js";
import { ammoStore, buildViewmodel, equipSidearm, equipWeapon, refillAllAmmo, setViewmodelVisible, updatePlayerWeapon } from "./combat.js";
import { events } from "./events.js";
import { EYE_HEIGHT, updatePlayerInteraction, updatePlayerMovement } from "./player.js";
import { abilityCooldownFor } from "./abilities.js";

const facingYaw = (side) => (side === "attack" ? Math.PI / 2 : -Math.PI / 2);

/* ---------- Atores ---------- */
function createActor(entry, side, index, total) {
  const ally = side === state.activeSide;
  const character = createCharacter(entry.agent, { ally });
  const group = character.group;
  const botWeapons = ["rifle", "rifle", "compact", "sniper"];
  const maxHp = state.rules?.modifier?.health ?? 100;
  const actor = {
    agent: entry.agent,
    side,
    isPlayer: Boolean(entry.isPlayer),
    isDummy: Boolean(entry.isDummy),
    character,
    group,
    hp: maxHp,
    maxHp,
    armor: entry.isPlayer ? state.armor : random(12, 35),
    alive: true,
    nextShot: random(0.5, 1.4),
    nextAbility: random(5, 9),
    slowedUntil: 0,
    dashUntil: 0,
    isSpikeCarrier: false,
    guardSite: Math.random() < 0.5 ? "A" : "B",
    thinkIn: Math.random() * 0.2,
    target: null,
    los: false,
    distance: Infinity,
    strafeDir: 1,
    strafeUntil: 0,
    waypointAt: 0,
    hasWaypoint: false,
    waypointX: 0,
    waypointZ: 0,
    desiredYaw: facingYaw(side),
    speed01: 0,
    aiming: false,
    stepTimer: Math.random() * 0.4,
    plantProgress: 0,
    defuseProgress: 0,
    respawnAt: 0,
    diedAt: 0,
    spawnIndex: index,
    spawnCount: total
  };
  group.userData.actor = actor;
  character.setWeapon(entry.isPlayer ? weaponStyleFor(state.weapon) : botWeapons[Math.floor(Math.random() * botWeapons.length)]);
  if (entry.isPlayer) group.visible = false;
  services.scene.add(group);
  placeAtSpawn(actor);
  return actor;
}

function placeAtSpawn(actor) {
  const spacing = state.rules?.type === "tactical" ? 3.3 : 3.1;
  const z = (actor.spawnIndex - (actor.spawnCount - 1) / 2) * spacing + random(-0.5, 0.5);
  const x = (actor.side === "attack" ? -SPAWN_X : SPAWN_X) + random(-0.6, 0.6);
  actor.group.position.set(x, 0, z);
  actor.group.rotation.y = facingYaw(actor.side);
  actor.desiredYaw = facingYaw(actor.side);
  services.world.resolveMove(actor.group.position);
}

function disposeActors() {
  for (const actor of state.actors) actor.character.dispose();
  state.actors = [];
  state.player = null;
}

function buildRoster() {
  const selected = state.agent;
  const rest = shuffle(AGENTS.filter((agent) => agent.id !== selected.id));
  const roster = [{ agent: selected, isPlayer: true, team: "ally" }];
  for (const agent of rest.slice(0, 4)) roster.push({ agent, isPlayer: false, team: "ally" });
  for (const agent of rest.slice(4, 9)) roster.push({ agent, isPlayer: false, team: "enemy" });
  state.roster = roster;
}

function spawnActors() {
  disposeActors();
  const allyTeam = state.roster.filter((item) => item.team === "ally");
  const enemyTeam = state.roster.filter((item) => item.team === "enemy");
  const attackRoster = state.activeSide === "attack" ? allyTeam : enemyTeam;
  const defendRoster = state.activeSide === "defend" ? allyTeam : enemyTeam;
  const order = (roster) => [...roster].sort((a, b) => Number(b.isPlayer) - Number(a.isPlayer));
  const make = (roster, side) => order(roster).map((entry, index) => createActor(entry, side, index, roster.length));
  const attackers = make(attackRoster, "attack");
  const defenders = make(defendRoster, "defend");
  state.actors = [...attackers, ...defenders];
  state.player = state.actors.find((actor) => actor.isPlayer) ?? null;
  state.spikeCarrier = null;
  if (state.rules.type === "tactical") {
    state.spikeCarrier = attackers.find((actor) => actor.isPlayer) ?? attackers[0];
    state.spikeCarrier.isSpikeCarrier = true;
  }
  if (state.player) {
    state.player.maxHp = state.rules.modifier?.health ?? 100;
    state.player.hp = state.health = state.player.maxHp;
    state.player.armor = state.armor;
  }
  updateTeamsHud();
}

function resetPlayerForSpawn() {
  const player = state.player;
  setLook(state.activeSide === "attack" ? -Math.PI / 2 : Math.PI / 2, 0);
  services.camera.position.set(player.group.position.x, EYE_HEIGHT, player.group.position.z);
  applyLook();
  setViewmodelVisible(true);
  state.interactionProgress = 0;
  state.interactionHeld = false;
}

/* ---------- Início de partida ---------- */
export function startMatch() {
  const mode = getMode(state.modeId);
  state.rules = resolveRules(mode, state.custom);
  const rules = state.rules;
  rebuildIfNeeded();
  Object.assign(state, {
    matchActive: true, paused: false, roundNumber: 1, wins: { ally: 0, enemy: 0 }, lossStreak: 0, roundWasPlanted: false,
    kills: 0, deaths: 0, teamKills: { attack: 0, defend: 0 }, trainingKills: 0, armsLevel: 0, matchSeconds: rules.timeLimit ?? 0,
    roundEnded: false, elapsed: 0, fireHeld: false, health: 100, armor: rules.type === "tactical" ? 50 : 50
  });
  for (const key of Object.keys(ammoStore)) delete ammoStore[key];
  state.activeSide = state.preferredSide;
  services.vfx.clear();
  hideEndCard();
  dom.lobby.classList.add("hidden");
  dom.hud.classList.remove("hidden");
  dom.abilityHud.classList.remove("hidden");
  dom.hud.dataset.mode = rules.type;
  if (isTouchDevice()) dom.touchControls.classList.remove("hidden");
  services.audio.music(rules.type === "tactical" ? "match" : "match");
  services.audio.sfx("round-start");

  if (rules.type === "tactical") {
    const startingCredits = rules.modifier?.credits;
    state.wallet = startingCredits ? createWallet(startingCredits) : createWallet();
    state.wallet = buyItem(state.wallet, SIDEARM).wallet;
    equipWeapon(SIDEARM);
    updateWalletHud();
    startRound();
  } else {
    startFreeMode();
  }
  if (!isTouchDevice()) dom.world.requestPointerLock?.();
}

function rebuildIfNeeded() {
  if (!services.world || services.world.map.id !== state.mapId || services.world.seed !== state.mapSeed) rebuildWorld();
}

/* ---------- Modos sem rounds (mata-mata, corrida armamentista, treino) ---------- */
function loadoutForFreeMode() {
  const arsenal = state.pendingWeapon && state.pendingWeapon.slot === "primary" ? state.pendingWeapon : null;
  let wallet = createWallet(0);
  wallet = { ...wallet, inventory: [{ id: SIDEARM.id, cost: 0, slot: "secondary" }, ...(arsenal ? [{ id: arsenal.id, cost: 0, slot: "primary" }] : [])] };
  return { wallet, weapon: arsenal ?? SIDEARM };
}

function startFreeMode() {
  const rules = state.rules;
  buildRoster();
  state.phase = "live";
  state.roundSeconds = 0;
  const { wallet, weapon } = loadoutForFreeMode();
  state.wallet = wallet;
  state.weapon = null;
  if (rules.type === "armsrace") equipWeapon(getWeapon(ARMS_RACE_ORDER[0]));
  else equipWeapon(weapon);
  if (rules.type === "training") {
    state.roster = [{ agent: state.agent, isPlayer: true, team: "ally" }];
    const pool = shuffle(AGENTS.filter((agent) => agent.id !== state.agent.id)).slice(0, 5);
    for (const agent of pool) state.roster.push({ agent, isPlayer: false, isDummy: true, team: "enemy" });
  }
  spawnActors();
  if (rules.type === "training") {
    state.actors.filter((actor) => actor.isDummy).forEach(placeDummy);
  }
  state.player.armor = state.armor = 50;
  state.abilityCooldown = 0;
  resetPlayerForSpawn();
  updateWeaponHud();
  updateHealthHud();
  updateWalletHud();
  updateTeamsHud();
  updateObjectiveHud();
  updateAbilityHud();
  dom.buyOpen.classList.add("hidden");
  dom.walletInline.classList.add("hidden");
  setMessage(rules.type === "training" ? "TREINO" : rules.type === "armsrace" ? "CORRIDA ARMAMENTISTA" : "MATA-MATA", 1.6);
  showToast(rules.type === "training" ? `ABATA ${rules.targets} ALVOS PARA CONCLUIR` : rules.type === "armsrace" ? "CADA ABATE TROCA SUA ARMA" : `PRIMEIRA EQUIPE A ${rules.killLimit} ABATES`, 3000);
}

function placeDummy(actor) {
  const position = actor.group.position;
  position.set(random(-2, 16), 0, random(-14, 14));
  services.world.resolveMove(position, 1.2);
  actor.group.rotation.y = -Math.PI / 2 + random(-0.3, 0.3);
}

function respawnActor(actor) {
  actor.alive = true;
  actor.hp = actor.maxHp;
  actor.armor = actor.isPlayer ? 50 : random(12, 35);
  actor.target = null;
  actor.los = false;
  actor.group.visible = !actor.isPlayer;
  actor.character.play("spawn");
  if (actor.isDummy) placeDummy(actor);
  else {
    actor.spawnIndex = Math.floor(Math.random() * actor.spawnCount);
    placeAtSpawn(actor);
  }
  if (actor.isPlayer) {
    state.health = actor.hp;
    state.armor = actor.armor;
    resetPlayerForSpawn();
    refillAllAmmo();
    updateHealthHud();
    setMessage("RETORNOU AO COMBATE", 1);
  }
}

/* ---------- Rounds táticos ---------- */
export function startRound() {
  const rules = state.rules;
  const roundsPlayed = state.roundNumber - 1;
  if (roundsPlayed >= rules.maxRounds || state.wins.ally >= rules.winTo || state.wins.enemy >= rules.winTo) {
    endTacticalMatch();
    return;
  }
  state.activeSide = state.roundNumber <= rules.swapAfter ? state.preferredSide : oppositeSide(state.preferredSide);
  if (state.roundNumber === rules.swapAfter + 1) {
    state.wallet = rules.modifier?.credits ? createWallet(rules.modifier.credits) : createWallet();
    state.wallet = buyItem(state.wallet, SIDEARM).wallet;
    state.lossStreak = 0;
    equipSidearm();
    updateWalletHud();
    showToast("TROCA DE LADOS · ECONOMIA REINICIADA", 3000);
  }
  buildRoster();
  if (!state.wallet.inventory.some((item) => item.id === SIDEARM.id)) state.wallet = buyItem(state.wallet, SIDEARM).wallet;
  state.armor = 50;
  spawnActors();
  state.player.armor = state.armor;
  const owned = WEAPONS.find((weapon) => weapon.id === state.wallet.inventory.find((item) => item.slot === "primary")?.id) ?? SIDEARM;
  state.weapon = null;
  equipWeapon(owned);
  refillAllAmmo();
  buildViewmodel();
  state.reloading = false;
  state.reloadTimer = 0;
  state.interactionProgress = 0;
  state.interactionHeld = false;
  state.roundSeconds = state.roundNumber === 1 || state.roundNumber === rules.swapAfter + 1 ? 30 : 20;
  state.spikeSeconds = 40;
  state.roundWasPlanted = false;
  state.fireCooldown = 0.8;
  state.abilityCooldown = 2;
  state.phase = "buy";
  state.roundEnded = false;
  state.nextRoundTimer = 0;
  if (state.spikeObject) { state.spikeObject.parent?.remove(state.spikeObject); state.spikeObject = null; }
  services.vfx.clear();
  resetPlayerForSpawn();
  dom.roundModal.classList.add("hidden");
  setBuyMenu(false);
  dom.buyOpen.classList.remove("hidden");
  dom.walletInline.classList.remove("hidden");
  setMessage(`ROUND ${state.roundNumber}`, 1.7);
  updateWeaponHud();
  updateHealthHud();
  renderBuyItems();
  updateObjectiveHud();
  updateScoreHud();
  updateClockHud();
  if (!isTouchDevice()) dom.world.requestPointerLock?.();
}

function plantSpike(carrier, siteName) {
  if (state.phase !== "live") return;
  state.phase = "planted";
  state.roundWasPlanted = true;
  state.spikeSeconds = 40;
  state.interactionProgress = 0;
  state.interactionHeld = false;
  if (carrier.isPlayer) {
    state.wallet = awardObjective(state.wallet, "plant");
    updateWalletHud();
  }
  const spike = new THREE.Group();
  spike.position.copy(SITE_POSITIONS[siteName]);
  const core = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.28), new THREE.MeshBasicMaterial({ color: 0xed704a }));
  core.position.y = 0.32;
  spike.add(core);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.3, 6), new THREE.MeshBasicMaterial({ color: 0xcbd6bb }));
  antenna.position.y = 0.62;
  spike.add(antenna);
  services.scene.add(spike);
  state.spikeObject = spike;
  state.spikeHandle = services.vfx.spikeGlow(spike.position.clone().setY(0.4));
  carrier.isSpikeCarrier = false;
  services.vfx.ring(spike.position.clone(), 0xff704a, 1.3, 0.8);
  services.audio.sfx("spike-plant", { position: spike.position });
  setMessage("SPIKE PLANTADA", 2);
  showToast(`SITE ${siteName} · ${state.activeSide === "attack" ? "DEFENDA O OBJETIVO" : "DESARME A SPIKE"}`, 2500);
  updateObjectiveHud();
}

function defuseSpike(actor) {
  if (state.phase !== "planted") return;
  if (actor.isPlayer) {
    state.wallet = awardObjective(state.wallet, "defuse");
    updateWalletHud();
  }
  services.audio.sfx("spike-defuse");
  finishRound("defend", "SPIKE DESARMADA · ROUND DOS CTs");
}

export function finishRound(winnerSide, reason) {
  if (state.phase === "post" || !state.matchActive || state.rules.type !== "tactical") return;
  state.phase = "post";
  state.spikeHandle?.stop?.();
  state.spikeHandle = null;
  const winnerTeam = winnerSide === state.activeSide ? "ally" : "enemy";
  state.wins[winnerTeam]++;
  const won = winnerTeam === "ally";
  const streakBefore = state.lossStreak;
  state.lossStreak = won ? 0 : state.lossStreak + 1;
  state.wallet = awardRound(state.wallet, { won, lossStreak: streakBefore, side: state.activeSide, planted: state.roundWasPlanted });
  state.wallet = applyDeath(state.wallet, Boolean(state.player?.alive));
  updateWalletHud();
  state.nextRoundTimer = 5;
  state.interactionHeld = false;
  dom.interaction.classList.remove("visible");
  setBuyMenu(false);
  services.audio.sfx(won ? "round-win" : "round-lose");
  const matchOver = state.wins.ally >= state.rules.winTo || state.wins.enemy >= state.rules.winTo || state.roundNumber >= state.rules.maxRounds;
  showRoundCard({
    won,
    kicker: `${sideLabel(winnerSide)} VENCEU · ROUND ${state.roundNumber}`,
    title: won ? "ROUND VENCIDO" : "ROUND PERDIDO",
    description: `${reason} · PLACAR ${state.wins.ally} — ${state.wins.enemy}`,
    matchOver
  });
  if (matchOver) state.nextRoundTimer = 4;
  if (document.pointerLockElement) document.exitPointerLock();
}

function endTacticalMatch() {
  const rules = state.rules;
  const won = state.wins.ally > state.wins.enemy;
  let extra = "";
  if (rules.ranked) {
    const delta = rankDelta(won, state.wins.ally - state.wins.enemy);
    const stats = state.profile.stats;
    stats.rankPoints = Math.max(0, (stats.rankPoints ?? 0) + delta);
    extra = ` · RANQUE ${delta > 0 ? "+" : ""}${delta} PTS · ${rankName(stats.rankPoints)}`;
  }
  concludeMatch({ won, title: won ? "VITÓRIA TOTAL" : "FIM DE JOGO", description: `${won ? "Seu esquadrão venceu" : "O outro esquadrão venceu"} · Placar final ${state.wins.ally} — ${state.wins.enemy} · ${state.kills} eliminações suas${extra}`, rounds: state.wins.ally + state.wins.enemy });
}

/* ---------- Fim de partida (todos os modos) ---------- */
export function concludeMatch({ won, title, description, rounds = 0 }) {
  if (!state.matchActive) return;
  state.matchActive = false;
  state.paused = true;
  state.phase = "post";
  const stats = state.profile.stats;
  stats.kills += state.kills;
  stats.wins += Number(won);
  stats.matches++;
  stats.rounds += rounds;
  stats.lastMatch = `${getMode(state.modeId).name} · ${services.world.map.name} · ${description.split(" · ")[0]} · ${new Date().toLocaleDateString("pt-BR")}`;
  stats.modeRecords ??= {};
  const record = stats.modeRecords[state.modeId] ?? { wins: 0, matches: 0 };
  record.matches++;
  record.wins += Number(won);
  stats.modeRecords[state.modeId] = record;
  saveProfileStats();
  services.audio.sfx(won ? "round-win" : "round-lose");
  services.audio.music("menu");
  dom.touchControls.classList.add("hidden");
  showEndCard({ won, title, description });
  if (document.pointerLockElement) document.exitPointerLock();
  events.emit("match-ended", { won });
}

/* ---------- Eventos de eliminação / plantar / desarmar ---------- */
function handleKill({ target, source }) {
  const rules = state.rules;
  if (!rules || !state.matchActive) return;
  if (rules.type === "tactical") {
    if (source?.isPlayer) state.wallet = awardKill(state.wallet, state.weapon.class);
    if (target.isPlayer) {
      state.wallet = applyDeath(state.wallet, false);
      ammoStore[SIDEARM.id] = undefined;
      delete ammoStore[SIDEARM.id];
    }
    if (target.isSpikeCarrier && state.phase === "live") {
      target.isSpikeCarrier = false;
      const heir = state.actors.filter((actor) => actor.alive && actor.side === "attack").sort((a, b) => a.group.position.distanceTo(target.group.position) - b.group.position.distanceTo(target.group.position))[0];
      if (heir) {
        heir.isSpikeCarrier = true;
        state.spikeCarrier = heir;
        showToast(heir.isPlayer ? "VOCÊ PEGOU A SPIKE" : `SPIKE RECUPERADA POR ${heir.agent.name.toUpperCase()}`);
      }
    }
    updateWalletHud();
    updateObjectiveHud();
    return;
  }
  if (rules.type === "training") {
    if (target.isDummy && source?.isPlayer) {
      state.trainingKills++;
      target.respawnAt = state.elapsed + rules.respawn;
      if (state.trainingKills >= rules.targets) {
        const stats = state.profile.stats;
        const firstTime = !stats.trainingDone;
        stats.trainingDone = true;
        concludeMatch({ won: true, title: "TREINO CONCLUÍDO", description: firstTime ? "Fundamentos dominados · MODO COMPETITIVO LIBERADO" : "Fundamentos dominados · Você já concluiu o treino antes" });
      }
    } else if (target.isPlayer) target.respawnAt = state.elapsed + 2;
    updateObjectiveHud();
    return;
  }
  // Mata-mata e corrida armamentista.
  if (source && source.side !== target.side) state.teamKills[source.side]++;
  target.respawnAt = state.elapsed + (rules.respawn ?? 3);
  if (rules.type === "armsrace" && source?.isPlayer) {
    state.armsLevel++;
    if (state.armsLevel >= ARMS_RACE_ORDER.length) {
      concludeMatch({ won: true, title: "CORRIDA VENCIDA", description: `Você completou todos os ${ARMS_RACE_ORDER.length} níveis · ${state.kills} eliminações` });
      return;
    }
    const next = getWeapon(ARMS_RACE_ORDER[state.armsLevel]);
    state.wallet = { ...state.wallet, inventory: [{ id: next.id, cost: 0, slot: next.slot }] };
    equipWeapon(next);
    refillAllAmmo();
    showToast(`NÍVEL ${state.armsLevel + 1} · ${next.name.toUpperCase()}`);
    services.audio.sfx("buy");
  }
  updateObjectiveHud();
  checkFreeModeEnd();
}

function checkFreeModeEnd() {
  const rules = state.rules;
  const mine = state.activeSide;
  const theirs = oppositeSide(mine);
  if (rules.type === "deathmatch") {
    if (state.teamKills[mine] >= rules.killLimit) concludeMatch({ won: true, title: "VITÓRIA", description: `Sua equipe chegou a ${state.teamKills[mine]} abates · ${state.kills} eliminações suas`, rounds: 0 });
    else if (state.teamKills[theirs] >= rules.killLimit) concludeMatch({ won: false, title: "DERROTA", description: `A equipe rival chegou a ${state.teamKills[theirs]} abates · ${state.kills} eliminações suas`, rounds: 0 });
  } else if (rules.type === "armsrace" && state.teamKills[theirs] >= rules.enemyKillLimit) {
    concludeMatch({ won: false, title: "DERROTA", description: `A equipe rival chegou a ${state.teamKills[theirs]} abates antes de você terminar a corrida`, rounds: 0 });
  }
}

/* ---------- Atualização por quadro ---------- */
export function updateMatch(delta) {
  if (!state.matchActive || state.paused) return;
  state.elapsed += delta;
  const rules = state.rules;
  const type = rules.type;

  if (type === "tactical") updateTacticalPhases(delta);
  else {
    if (type !== "training") {
      state.matchSeconds -= delta;
      if (state.matchSeconds <= 0) {
        const mine = state.activeSide;
        const won = type === "deathmatch" && state.teamKills[mine] > state.teamKills[oppositeSide(mine)];
        concludeMatch({ won, title: won ? "VITÓRIA" : type === "deathmatch" && state.teamKills[mine] === state.teamKills[oppositeSide(mine)] ? "EMPATE" : "TEMPO ESGOTADO", description: `Tempo encerrado · ${state.teamKills[mine]} × ${state.teamKills[oppositeSide(mine)]} abates · ${state.kills} eliminações suas` });
        return;
      }
    }
    for (const actor of state.actors) {
      if (!actor.alive && state.elapsed >= actor.respawnAt && actor.respawnAt > 0) {
        actor.respawnAt = 0;
        respawnActor(actor);
      }
    }
  }

  if (state.phase === "live" || state.phase === "planted") {
    updatePlayerMovement(delta);
    updatePlayerInteraction(delta);
  } else updatePlayerMovement(delta);
  if (state.phase !== "post" || type !== "tactical") updateBots(delta);
  updatePlayerWeapon(delta);
  state.abilityCooldown = Math.max(0, state.abilityCooldown - delta);
  animateActors(delta);
}

function updateTacticalPhases(delta) {
  const rules = state.rules;
  if (state.phase === "buy") {
    state.roundSeconds -= delta;
    if (state.roundSeconds <= 0) {
      state.phase = "live";
      state.roundSeconds = 95;
      setBuyMenu(false);
      dom.buyOpen.classList.add("hidden");
      setMessage("COMBATE", 1.1);
      services.audio.sfx("round-start");
    }
  } else if (state.phase === "live") {
    state.roundSeconds -= delta;
    const attackers = state.actors.filter((actor) => actor.side === "attack" && actor.alive).length;
    const defenders = state.actors.filter((actor) => actor.side === "defend" && actor.alive).length;
    if (state.roundSeconds <= 0) finishRound("defend", "TEMPO ESGOTADO · SPIKE NÃO PLANTADA");
    else if (attackers === 0) finishRound("defend", "EQUIPE TR ELIMINADA");
    else if (defenders === 0) finishRound("attack", "EQUIPE CT ELIMINADA");
  } else if (state.phase === "planted") {
    const before = Math.floor(state.spikeSeconds);
    state.spikeSeconds -= delta;
    if (Math.floor(state.spikeSeconds) !== before && state.spikeSeconds > 0) {
      const urgency = clamp(1 - state.spikeSeconds / 40, 0, 1);
      services.audio.sfx("spike-beep", { position: state.spikeObject?.position, intensity: urgency });
    }
    const defenders = state.actors.filter((actor) => actor.side === "defend" && actor.alive).length;
    if (state.spikeSeconds <= 0) {
      services.audio.sfx("spike-explode", { position: state.spikeObject?.position });
      services.vfx.burst(state.spikeObject.position.clone().setY(0.6), 0xff704a, 40, 9);
      finishRound("attack", "SPIKE DETONADA · VITÓRIA TR");
    } else if (defenders === 0) finishRound("attack", "SPIKE ARMADA · CTs ELIMINADOS");
  } else if (state.phase === "post") {
    state.nextRoundTimer -= delta;
    dom.roundCountdown.textContent = `PRÓXIMO ROUND EM ${Math.max(0, Math.ceil(state.nextRoundTimer))}`;
    if (state.nextRoundTimer <= 0 && !state.roundEnded) {
      state.roundEnded = true;
      if (state.wins.ally >= rules.winTo || state.wins.enemy >= rules.winTo || state.roundNumber >= rules.maxRounds) endTacticalMatch();
      else {
        state.roundNumber++;
        startRound();
      }
    }
  }
}

function animateActors(delta) {
  for (const actor of state.actors) {
    if (actor.isPlayer) continue;
    actor.character.update(delta, {
      speed: actor.speed01,
      aiming: actor.aiming,
      alive: actor.alive,
      slowed: state.elapsed < actor.slowedUntil,
      dashing: state.elapsed < actor.dashUntil
    });
    if (!actor.alive && actor.character.isDeathFinished && state.rules.type !== "tactical" && state.elapsed - actor.diedAt > 2.5) actor.group.visible = false;
  }
}

/* ---------- Pausa e retorno ao menu ---------- */
export function pauseGame() {
  if (!state.matchActive || state.paused) return;
  state.paused = true;
  setBuyMenu(false);
  state.interactionHeld = false;
  state.fireHeld = false;
  dom.pauseModal.classList.remove("hidden");
  dom.resumeButton.focus();
  if (document.pointerLockElement) document.exitPointerLock();
}

export function resumeGame() {
  if (!state.matchActive) return;
  state.paused = false;
  dom.pauseModal.classList.add("hidden");
  if (!isTouchDevice()) dom.world.requestPointerLock?.();
}

export function returnToLobby() {
  state.matchActive = false;
  state.paused = false;
  state.phase = "lobby";
  setBuyMenu(false);
  state.spikeHandle?.stop?.();
  state.spikeHandle = null;
  if (state.spikeObject) { state.spikeObject.parent?.remove(state.spikeObject); state.spikeObject = null; }
  disposeActors();
  services.vfx.clear();
  setViewmodelVisible(true);
  for (const element of [dom.pauseModal, dom.roundModal, dom.hud, dom.abilityHud, dom.touchControls]) element.classList.add("hidden");
  dom.lobby.classList.remove("hidden");
  dom.killFeed.replaceChildren();
  dom.damageIndicator.classList.remove("visible");
  services.audio.music("menu");
  if (document.pointerLockElement) document.exitPointerLock();
  events.emit("lobby-shown");
}

export function skipPostRoundWait() {
  if (state.matchActive && state.phase === "post") state.nextRoundTimer = 0.1;
}

events.on("kill", handleKill);
events.on("plant", ({ actor, site }) => plantSpike(actor, site));
events.on("defuse", ({ actor }) => defuseSpike(actor));

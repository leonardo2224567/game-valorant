import { dom } from "../core/dom.js";
import { services } from "../core/services.js";
import { state, sideLabel, winsFor } from "../core/state.js";
import { clamp, escapeHtml, formatClock } from "../core/utils.js";
import { ARMS_RACE_ORDER } from "../game/modes.js";
import { getWeapon } from "../data/weapons.js";

let toastTimer = 0;
let messageTimer = 0;

export function showToast(message, duration = 2000) {
  dom.toast.textContent = message;
  dom.toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => dom.toast.classList.remove("visible"), duration);
}

export function setMessage(message, duration = 1.5) {
  dom.centerMessage.textContent = message;
  dom.centerMessage.classList.add("visible");
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => dom.centerMessage.classList.remove("visible"), duration * 1000);
}

export function updateHealthHud() {
  dom.healthValue.textContent = Math.max(0, Math.ceil(state.health));
  dom.healthFill.style.width = `${clamp(state.health, 0, state.player?.maxHp ?? 100) / (state.player?.maxHp ?? 100) * 100}%`;
  dom.healthFill.classList.toggle("low", state.health <= 30);
  dom.armorValue.textContent = Math.max(0, Math.ceil(state.armor));
  dom.ammoValue.textContent = state.reloading ? "…" : state.weapon?.slot === "melee" ? "∞" : String(state.ammo).padStart(2, "0");
  dom.ammoReserve.textContent = state.weapon?.slot === "melee" ? "—" : state.reserve;
}

export function updateWeaponHud() {
  const weapon = state.weapon;
  if (!weapon) return;
  dom.weaponCategory.textContent = weapon.category;
  dom.weaponSlotLabel.textContent = String(state.weaponSlot).padStart(2, "0");
  dom.weaponHudName.textContent = weapon.name.toUpperCase();
  dom.selectedWeaponName.textContent = weapon.name.toUpperCase();
  updateHealthHud();
}

export function updateWalletHud() {
  const credits = state.wallet?.credits ?? 0;
  dom.creditsValue.textContent = credits.toLocaleString("pt-BR");
  dom.buyCredits.textContent = credits.toLocaleString("pt-BR");
}

export function updateAbilityHud() {
  dom.abilityName.textContent = state.agent.ability.toUpperCase();
  const ready = state.abilityCooldown <= 0;
  dom.abilityCooldown.textContent = ready ? "PRONTA" : `${Math.ceil(state.abilityCooldown)}S`;
  dom.abilityHud.classList.toggle("ready", ready);
}

export function updateObjectiveHud() {
  const type = state.rules?.type;
  dom.bottomObjective.classList.remove("planted");
  if (type === "deathmatch") {
    dom.objectiveStatus.textContent = `ABATES ${state.teamKills[state.activeSide]} / ${state.rules.killLimit}`;
    dom.objectiveMarker.textContent = "";
    return;
  }
  if (type === "armsrace") {
    const weapon = getWeapon(ARMS_RACE_ORDER[state.armsLevel]);
    dom.objectiveStatus.textContent = `ARMA ${state.armsLevel + 1}/${ARMS_RACE_ORDER.length} · ${weapon?.name.toUpperCase() ?? "—"}`;
    dom.objectiveMarker.textContent = "";
    return;
  }
  if (type === "training") {
    dom.objectiveStatus.textContent = `ALVOS ${state.trainingKills} / ${state.rules.targets}`;
    dom.objectiveMarker.textContent = "";
    return;
  }
  const carrier = state.actors.find((actor) => actor.isSpikeCarrier && actor.alive);
  if (state.phase === "planted") {
    dom.objectiveStatus.textContent = `SPIKE PLANTADA · ${Math.ceil(state.spikeSeconds)}S`;
    dom.objectiveMarker.textContent = `◈ SPIKE ${Math.ceil(state.spikeSeconds)}S`;
    dom.bottomObjective.classList.add("planted");
  } else if (carrier?.isPlayer && state.phase === "live") {
    dom.objectiveStatus.textContent = "VOCÊ CARREGA A SPIKE";
    dom.objectiveMarker.textContent = "◈ SPIKE · VOCÊ";
  } else if (carrier) {
    dom.objectiveStatus.textContent = `SPIKE COM ${carrier.agent.name.toUpperCase()}`;
    dom.objectiveMarker.textContent = `◈ SPIKE · ${carrier.agent.name}`;
  } else {
    dom.objectiveStatus.textContent = "SPIKE NÃO PLANTADA";
    dom.objectiveMarker.textContent = "";
  }
}

const railCard = (actor) => {
  const card = document.createElement("div");
  card.className = "rail-agent";
  card.innerHTML = `<span class="rail-mark" aria-hidden="true">${escapeHtml(actor.agent.mark)}</span><span class="rail-name">${escapeHtml(actor.isPlayer ? `${actor.agent.name} · VOCÊ` : actor.agent.name)}</span><span class="rail-health">100</span>`;
  actor.card = card;
  return card;
};

export function updateTeamsHud() {
  dom.teamRailLeft.replaceChildren(...state.actors.filter((actor) => actor.side === state.activeSide).map(railCard));
  dom.teamRailRight.replaceChildren(...state.actors.filter((actor) => actor.side !== state.activeSide).map(railCard));
  dom.playerAgent.textContent = `${state.agent.name.toUpperCase()} · ${sideLabel(state.activeSide)}`;
  updateAbilityHud();
  updateScoreHud();
}

export function updateScoreHud() {
  const type = state.rules?.type;
  const mine = state.activeSide === "attack";
  if (type === "deathmatch" || type === "armsrace") {
    dom.attackScore.textContent = state.teamKills.attack;
    dom.defendScore.textContent = state.teamKills.defend;
  } else if (type === "training") {
    dom.attackScore.textContent = state.trainingKills;
    dom.defendScore.textContent = state.rules.targets;
  } else {
    dom.attackScore.textContent = winsFor("attack");
    dom.defendScore.textContent = winsFor("defend");
  }
  dom.attackLabel.textContent = type === "training" ? "ALVOS" : `TR${mine ? " · VOCÊ" : ""}`;
  dom.defendLabel.textContent = type === "training" ? "META" : `CT${mine ? "" : " · VOCÊ"}`;
}

const PHASE_LABEL = { buy: "FASE DE COMPRA", live: "ROUND EM ANDAMENTO", planted: "SPIKE ATIVA", post: "FIM DO ROUND" };

export function updateClockHud() {
  const type = state.rules?.type;
  if (type === "deathmatch" || type === "armsrace") {
    const remaining = Math.max(0, Math.ceil(state.matchSeconds));
    dom.roundClock.textContent = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;
    dom.roundPhase.textContent = type === "armsrace" ? "CORRIDA ARMAMENTISTA" : "MATA-MATA";
  } else if (type === "training") {
    dom.roundClock.textContent = "∞";
    dom.roundPhase.textContent = "TREINO LIVRE";
  } else if (state.phase === "planted") {
    dom.roundClock.textContent = formatClock(state.spikeSeconds);
    dom.roundPhase.textContent = PHASE_LABEL.planted;
  } else if (state.phase === "post") {
    dom.roundClock.textContent = formatClock(state.nextRoundTimer);
    dom.roundPhase.textContent = PHASE_LABEL.post;
  } else {
    dom.roundClock.textContent = formatClock(state.roundSeconds);
    dom.roundPhase.textContent = PHASE_LABEL[state.phase] ?? "";
  }
  if (state.phase === "buy") dom.buyClock.textContent = formatClock(state.roundSeconds);
}

export function addKillFeed(killer, target, isPlayerKill, headshot = false) {
  const row = document.createElement("div");
  row.className = `kill-entry${isPlayerKill ? " mine" : ""}`;
  row.innerHTML = `<strong>${escapeHtml(killer)}</strong><span class="kill-separator">${headshot ? "◎" : "×"}</span>${escapeHtml(target)}${isPlayerKill ? " · VOCÊ" : ""}`;
  dom.killFeed.prepend(row);
  while (dom.killFeed.children.length > 4) dom.killFeed.lastElementChild.remove();
  setTimeout(() => row.remove(), 4600);
}

export function pulseCrosshair(scale = 1.45) {
  dom.crosshair.style.setProperty("--xh-pulse", String(scale));
  dom.crosshair.classList.add("pulse");
  setTimeout(() => dom.crosshair.classList.remove("pulse"), 90);
}

/** Atualização periódica (≈8 Hz) dos elementos de HUD que mudam continuamente. */
let hudTimer = 0;
export function refreshHud(delta) {
  hudTimer += delta;
  if (hudTimer < 0.12) return;
  hudTimer = 0;
  updateScoreHud();
  updateClockHud();
  updateAbilityHud();
  updateObjectiveHud();
  for (const actor of state.actors) {
    if (!actor.card) continue;
    actor.card.classList.toggle("dead", !actor.alive);
    const hp = actor.card.lastElementChild;
    const text = actor.alive ? String(Math.ceil(actor.hp)) : "×";
    if (hp.textContent !== text) hp.textContent = text;
  }
}

let damageTimer = 0;
/** Mostra no HUD, ao redor da mira, de que direção veio o dano. */
export function showDamageDirection(sourcePosition) {
  const camera = services.camera;
  const sourceAngle = Math.atan2(sourcePosition.x - camera.position.x, sourcePosition.z - camera.position.z);
  const relative = sourceAngle - (state.look.x + Math.PI);
  dom.damageIndicator.style.transform = `translate(-50%, -50%) rotate(${(-relative * 180 / Math.PI).toFixed(1)}deg)`;
  dom.damageIndicator.classList.add("visible");
  clearTimeout(damageTimer);
  damageTimer = setTimeout(() => dom.damageIndicator.classList.remove("visible"), 650);
}

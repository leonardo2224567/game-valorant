import * as THREE from "three";
import weaponCatalog from "./data/weapons.json";
import modeCatalog from "./data/modes.json";
import { applyDeath, awardKill, awardObjective, awardRound, buyItem, createWallet, rebuyLoadout, resetEconomy, sellItem } from "./economy/economy.js";
import { createAudio } from "./audio/audio.js";
import { createPostFX } from "./render/postfx.js";
import { createVFX } from "./render/vfx.js";
import "./style.css";

const AGENTS = [
  { id: "naruto", name: "Naruto", anime: "NARUTO", role: "Duelista", ability: "Kage Bunshin", detail: "Avanço veloz e clones que confundem a equipe rival.", mark: "螺", color: 0xf08a43, kind: "dash" },
  { id: "gojo", name: "Gojo Satoru", anime: "JUJUTSU KAISEN", role: "Controlador", ability: "Vazio Ilimitado", detail: "Uma zona de energia desacelera inimigos próximos.", mark: "無", color: 0x80c9cb, kind: "slow" },
  { id: "mikasa", name: "Mikasa", anime: "ATTACK ON TITAN", role: "Duelista", ability: "Equipamento 3D", detail: "Um impulso aéreo reposiciona você em um instante.", mark: "進", color: 0xb35c49, kind: "dash" },
  { id: "tanjiro", name: "Tanjiro", anime: "DEMON SLAYER", role: "Sentinela", ability: "Respiração da Água", detail: "Recupera parte da vida e lança um corte de água.", mark: "水", color: 0x54aaa9, kind: "heal" },
  { id: "zenitsu", name: "Zenitsu", anime: "DEMON SLAYER", role: "Duelista", ability: "Trovão e Relâmpago", detail: "Uma investida elétrica danifica rivais no caminho.", mark: "雷", color: 0xe4bd53, kind: "slash" },
  { id: "kakashi", name: "Kakashi", anime: "NARUTO", role: "Iniciador", ability: "Chidori", detail: "Uma investida perfurante atinge o alvo à frente.", mark: "雷", color: 0x8a95a3, kind: "slash" },
  { id: "itachi", name: "Itachi", anime: "NARUTO", role: "Controlador", ability: "Tsukuyomi", detail: "Um pulso de genjutsu paralisa inimigos próximos.", mark: "月", color: 0xa74b46, kind: "slow" },
  { id: "luffy", name: "Luffy", anime: "ONE PIECE", role: "Duelista", ability: "Gomu Gomu no Pistol", detail: "Um soco de longo alcance atinge o primeiro rival.", mark: "麦", color: 0xe04e45, kind: "beam" },
  { id: "ichigo", name: "Ichigo", anime: "BLEACH", role: "Duelista", ability: "Getsuga Tenshō", detail: "Uma lâmina de energia atravessa a linha de tiro.", mark: "月", color: 0xe8d5a4, kind: "beam" },
  { id: "levi", name: "Levi Ackerman", anime: "ATTACK ON TITAN", role: "Duelista", ability: "Corte Giratório", detail: "Gira em alta velocidade, ferindo inimigos ao redor.", mark: "兵", color: 0x798b76, kind: "spin" },
  { id: "sasuke", name: "Sasuke Uchiha", anime: "NARUTO", role: "Duelista", ability: "Chidori Nagashi", detail: "Uma descarga elétrica atinge rivais na linha de frente.", mark: "写", color: 0x6e84a6, kind: "slash" },
  { id: "nezuko", name: "Nezuko", anime: "DEMON SLAYER", role: "Sentinela", ability: "Explosão de Sangue", detail: "Recupera aliados próximos e espalha uma onda ardente.", mark: "禰", color: 0xc66c89, kind: "heal" },
  { id: "rengoku", name: "Rengoku", anime: "DEMON SLAYER", role: "Iniciador", ability: "Nona Forma: Rengoku", detail: "Um corte de fogo avança pela linha de mira.", mark: "炎", color: 0xe58b38, kind: "beam" },
  { id: "zoro", name: "Roronoa Zoro", anime: "ONE PIECE", role: "Duelista", ability: "Oni Giri", detail: "Um avanço de três lâminas atinge o alvo mais próximo.", mark: "刀", color: 0x66a37e, kind: "slash" },
  { id: "goku", name: "Goku", anime: "DRAGON BALL", role: "Duelista", ability: "Kamehameha", detail: "Uma rajada de energia alcança oponentes distantes.", mark: "亀", color: 0x548cdd, kind: "beam" }
];
const MATCH_MODES = modeCatalog.items;

const MAPS = [
  { id: "walls", name: "Muralha Maria", place: "MURALHAS · ATTACK ON TITAN", sky: 0x87928b, fog: 0x4b5a54, ground: 0x50564e, path: 0x777765, wall: 0x747467, roof: 0x765145, accent: 0xdb8057, plant: 0x9da98b },
  { id: "leaf", name: "Vila da Folha", place: "KONOHA · NARUTO", sky: 0x829b91, fog: 0x42554a, ground: 0x485544, path: 0x807458, wall: 0x817b68, roof: 0x923f36, accent: 0xd45a43, plant: 0xc8aa61 },
  { id: "karakura", name: "Hueco Mundo", place: "PLANO ESPIRITUAL · BLEACH", sky: 0x728791, fog: 0x344c58, ground: 0x414d52, path: 0x68777a, wall: 0x677477, roof: 0x44545c, accent: 0x67c6bb, plant: 0xd39c63 },
  { id: "demonfall", name: "Namekusei", place: "PLANÍCIE ALIENÍGENA · DRAGON BALL", sky: 0x778276, fog: 0x354337, ground: 0x394538, path: 0x89714f, wall: 0x665743, roof: 0x7d4539, accent: 0xc9754e, plant: 0x84a574 },
  { id: "jujutsu", name: "Shibuya", place: "TÓQUIO · JUJUTSU KAISEN", sky: 0x7b8995, fog: 0x394852, ground: 0x4a555b, path: 0x73716b, wall: 0x59646b, roof: 0x343e4d, accent: 0x897cca, plant: 0x78b6a8 }
];

const WEAPONS = weaponCatalog.items.filter((weapon) => weapon.slot !== "melee");
const KNIFE = weaponCatalog.items.find((weapon) => weapon.slot === "melee");

const dom = Object.fromEntries([
  "world", "lobby", "lobby-layout", "menu-nav", "modes-screen", "mode-grid", "party-invite", "queue-status", "queue-description", "queue-timer", "queue-cancel", "back-to-modes", "agents-screen", "agent-gallery-host", "agent-selection-block", "agent-lore-title", "agent-lore-copy", "agent-stat-health", "agent-stat-mobility", "agent-stat-utility", "maps-screen", "map-gallery", "map-regenerate", "profile-screen", "profile-screen-name", "profile-avatar", "profile-level", "profile-xp-fill", "profile-xp-label", "profile-kills", "profile-wins", "profile-matches", "profile-rounds", "profile-last-match", "profile-edit", "credits-screen", "credits-value", "buy-open", "buy-modal", "buy-close", "buy-clock", "buy-credits", "buy-items", "buy-rebuy", "buy-done", "hud", "agent-grid", "agent-detail", "selected-agent-tag", "map-select", "map-preview", "preview-map-name", "deploy-button", "agent-preview", "arsenal-preview",
  "attack-score", "defend-score", "round-clock", "round-phase", "health-value", "health-fill", "armor-value", "ammo-value", "ammo-reserve", "weapon-category", "weapon-slot-label", "weapon-hud-name", "ability-name", "ability-cooldown",
  "team-rail-left", "team-rail-right", "player-agent", "crosshair", "center-message", "kill-feed", "interaction", "interaction-text", "interaction-percent", "interaction-fill",
  "objective-status", "bottom-objective", "objective-marker", "pause-button", "pause-modal", "resume-button", "menu-button", "round-modal", "round-title", "round-description",
  "round-countdown", "round-kicker", "next-round-button", "round-menu-button", "toast", "touch-controls", "move-pad", "move-thumb", "profile-gate", "profile-form", "profile-input", "profile-name",
  "profile-open", "settings-open", "settings-modal", "graphics-quality", "mouse-sensitivity", "sensitivity-value", "arsenal-modal", "arsenal-open", "arsenal-options", "selected-weapon-name", "arsenal-confirm"
].map((id) => [id.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()), document.getElementById(id)]));

const renderer = new THREE.WebGLRenderer({ canvas: dom.world, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(74, window.innerWidth / window.innerHeight, .08, 100);
camera.rotation.order = "YXZ";
scene.add(camera);
const audio = createAudio();
const postfx = createPostFX(renderer, scene, camera);
const vfx = createVFX(scene);
const unlockAudio = () => { audio.unlock(); audio.music(matchActive ? "match" : "menu"); };
["pointerdown", "keydown"].forEach((name) => window.addEventListener(name, unlockAudio, { once: true }));
document.addEventListener("click", (event) => { if (event.target.closest("button, .mode-card, .agent-card, .map-card")) audio.sfx("ui-click"); });

const clock = new THREE.Clock();
const raycaster = new THREE.Raycaster();
const blockers = [];
const colliders = [];
const agentsInWorld = [];
const tracers = [];
const visualEffects = [];
const keys = new Set();
const movementVector = new THREE.Vector2();
const look = new THREE.Vector2();
const sitePositions = { A: new THREE.Vector3(-12, 0, 0), B: new THREE.Vector3(12, 0, 0) };
const arenaBounds = 26;
let selectedAgent = AGENTS[0];
const toonGradient = new THREE.DataTexture(new Uint8Array([
  46, 51, 49, 255, 104, 111, 103, 255, 171, 176, 165, 255, 238, 235, 222, 255
]), 4, 1, THREE.RGBAFormat);
toonGradient.magFilter = THREE.NearestFilter;
toonGradient.minFilter = THREE.NearestFilter;
toonGradient.generateMipmaps = false;
toonGradient.needsUpdate = true;
let selectedMap = MAPS[0];
let selectedWeapon = WEAPONS.find((weapon) => weapon.id === "sidearm-pistol") ?? WEAPONS[0];
let pendingWeapon = selectedWeapon;
let activeWeaponSlot = 2;
let lastWeaponSlot = 2;
let playerNickname = "";
let graphicsQuality = "medium";
let mouseSensitivity = 1;

let sunLight = null;
let agentPreviewRenderer = null;
let arsenalPreviewRenderer = null;
let agentPreviewScene = null;
let arsenalPreviewScene = null;
let agentPreviewModel = null;
let arsenalPreviewModel = null;
let preferredSide = "attack";
let activeSide = "attack";
let matchRoster = [];
let playerActor = null;
let spikeCarrier = null;
let spikeMesh = null;
let worldReady = false;
let matchActive = false;
let paused = false;

let pointerLocked = false;
let interactionHeld = false;
let isReloading = false;
let fireHeld = false;
let fireCooldown = 0;
let reloadTimer = 0;
let interactionProgress = 0;
let phase = "lobby";
let roundSeconds = 95;
let spikeSeconds = 40;
let roundNumber = 1;
let roundWins = { attack: 0, defend: 0 };
let nextRoundTimer = 0;
let roundEndQueued = false;
let abilityCooldown = 0;
let playerHealth = 100;
let playerArmor = 50;
let ammo = 25;
let reserveAmmo = selectedWeapon.reserve;
let kills = 0;
let gameElapsed = 0;
let toastTimer = 0;
let lastHudUpdate = 0;
let spawnSide = "attack";
let leftTouchId = null;
let lookTouchId = null;
let previousTouchLook = null;
let roundEnded = false;
let profileStats = { kills: 0, wins: 0, matches: 0, rounds: 0, lastMatch: "" };
let menuParticles = null;
let economyWallet = createWallet();
let lossStreak = 0;
let roundWasPlanted = false;
let buyCategory = "all";
let buyMenuOpen = false;
let selectedMode = MATCH_MODES.find((mode) => mode.id === "quick");
let queueTimeout = null;
let queueInterval = null;
let queueStartedAt = 0;

const agentSelectionHome = document.querySelector(".setup-panel");
const agentSelectionAnchor = document.querySelector(".setup-row");

const clamp = THREE.MathUtils.clamp;
const random = (min, max) => min + Math.random() * (max - min);
const flatDistance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const sideLabel = (side) => side === "attack" ? "TR" : "CT";

function buildLobby() {
  dom.agentGrid.innerHTML = AGENTS.map((agent, index) => `<button class="agent-card${index === 0 ? " selected" : ""}" type="button" role="option" aria-selected="${index === 0}" data-id="${agent.id}" data-mark="${agent.mark}" style="--agent-hue:${new THREE.Color(agent.color).getHSL({}).h * 360}"><span class="agent-name">${agent.name}</span></button>`).join("");
  dom.mapSelect.innerHTML = MAPS.map((map) => `<option value="${map.id}">${map.name} — ${map.place.split("·")[0].trim()}</option>`).join("");
  document.getElementById("roster-count").textContent = `${AGENTS.length} AGENTES DISPONÍVEIS`;
  updateAgentDetail();
  updateMapPreview();
  renderMapGallery();
  renderProfile();
  renderModeCards();
  renderArsenalOptions();
  renderBuyItems();
  dom.agentGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".agent-card");
    if (!card) return;
    selectedAgent = AGENTS.find((agent) => agent.id === card.dataset.id) ?? AGENTS[0];
    dom.agentGrid.querySelectorAll(".agent-card").forEach((item) => {
      const selected = item === card;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-selected", String(selected));
    });
    updateAgentDetail();
  });
  dom.mapSelect.addEventListener("change", () => {
    selectMap(dom.mapSelect.value);
  });
  dom.mapGallery.addEventListener("click", (event) => {
    const card = event.target.closest("[data-map-id]");
    if (card) selectMap(card.dataset.mapId);
  });
  dom.mapRegenerate.addEventListener("click", () => {
    if (worldReady) buildWorld(selectedMap);
    showToast("LAYOUT RECONFIGURADO");
  });
  dom.modeGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-mode-id]");
    if (!card) return;
    const mode = MATCH_MODES.find((item) => item.id === card.dataset.modeId);
    if (!mode?.available) {
      showToast(mode?.lockReason ?? "ESTE MODO ESTÁ EM PREPARAÇÃO");
      return;
    }
    selectedMode = mode;
    queueForMode(mode);
  });
  dom.queueCancel.addEventListener("click", cancelModeQueue);
  dom.partyInvite.addEventListener("click", () => showToast("BOT TÁTICO ADICIONADO AO GRUPO LOCAL"));
  dom.backToModes.addEventListener("click", () => showMenuScreen("play"));
  dom.menuNav.addEventListener("click", (event) => {
    const button = event.target.closest("[data-menu-screen], [data-menu-action]");
    if (!button) return;
    dom.menuNav.querySelectorAll(".menu-nav-button").forEach((item) => {
      item.classList.toggle("active", item === button);
      if (item === button) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
    if (button.dataset.menuScreen) showMenuScreen(button.dataset.menuScreen);
    else if (button.dataset.menuAction === "arsenal") dom.arsenalOpen.click();
    else if (button.dataset.menuAction === "settings") dom.settingsOpen.click();
    else if (button.dataset.menuAction === "exit") showToast("OPERAÇÃO LOCAL · FECHE ESTA ABA PARA SAIR");
  });
  document.querySelectorAll(".side-option").forEach((button) => button.addEventListener("click", () => {
    preferredSide = button.dataset.side;
    document.querySelectorAll(".side-option").forEach((item) => item.classList.toggle("selected", item === button));
  }));
  dom.profileForm.addEventListener("submit", saveProfile);
  dom.profileOpen.addEventListener("click", () => {
    dom.profileInput.value = playerNickname;
    dom.profileGate.classList.add("is-open");
    dom.profileInput.focus();
  });
  dom.profileEdit.addEventListener("click", () => dom.profileOpen.click());
  dom.settingsOpen.addEventListener("click", () => dom.settingsModal.classList.remove("hidden"));
  dom.arsenalOpen.addEventListener("click", () => {
    pendingWeapon = selectedWeapon;
    renderArsenalOptions();
    updateArsenalPreview();
    dom.arsenalModal.classList.remove("hidden");
  });
  dom.arsenalOptions.addEventListener("click", (event) => {
    const option = event.target.closest("[data-weapon]");
    if (!option) return;
    pendingWeapon = WEAPONS.find((weapon) => weapon.id === option.dataset.weapon) ?? WEAPONS[0];
    renderArsenalOptions();
    updateArsenalPreview();
  });
  dom.arsenalConfirm.addEventListener("click", () => {
    equipWeapon(pendingWeapon);
    dom.arsenalModal.classList.add("hidden");
  });
  dom.buyOpen.addEventListener("click", () => setBuyMenu(true));
  dom.buyClose.addEventListener("click", () => setBuyMenu(false));
  dom.buyDone.addEventListener("click", () => setBuyMenu(false));
  dom.buyModal.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-buy-action]");
    if (!actionButton) return;
    const weapon = WEAPONS.find((item) => item.id === actionButton.dataset.weaponId);
    if (!weapon) return;
    if (actionButton.dataset.buyAction === "sell") {
      const result = sellItem(economyWallet, weapon.id);
      if (!result.ok) return;
      economyWallet = result.wallet;
      if (selectedWeapon.id === weapon.id) equipWeapon(WEAPONS.find((item) => item.id === "sidearm-pistol"));
      showToast(`VENDA CONFIRMADA · +¢${result.refund}`);
    } else {
      const result = buyItem(economyWallet, weapon);
      if (!result.ok) {
        const message = result.reason === "insufficient-credits" ? "CRÉDITOS INSUFICIENTES" : result.reason === "slot-occupied" ? "VENDA A ARMA ATUAL PARA TROCAR DE SLOT" : "ARMA JÁ ADQUIRIDA";
        showToast(message);
        return;
      }
      economyWallet = result.wallet;
      equipWeapon(weapon);
    }
    updateWalletHud();
    renderBuyItems();
  });
  dom.buyModal.querySelector(".buy-categories").addEventListener("click", (event) => {
    const button = event.target.closest("[data-buy-category]");
    if (!button) return;
    buyCategory = button.dataset.buyCategory;
    dom.buyModal.querySelectorAll("[data-buy-category]").forEach((item) => item.classList.toggle("selected", item === button));
    renderBuyItems();
  });
  dom.buyRebuy.addEventListener("click", () => {
    const result = rebuyLoadout(economyWallet, WEAPONS);
    if (!result.ok) {
      showToast(result.reason === "insufficient-credits" ? "SALDO INSUFICIENTE PARA RECOMPRAR" : "LOADOUT INDISPONÍVEL");
      return;
    }
    economyWallet = result.wallet;
    const primary = economyWallet.inventory.find((owned) => owned.slot === "primary");
    const weapon = WEAPONS.find((item) => item.id === primary?.id);
    if (weapon) equipWeapon(weapon);
    updateWalletHud();
    renderBuyItems();
  });
  document.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", () => {
    document.getElementById(button.dataset.closeModal).classList.add("hidden");
  }));
  dom.graphicsQuality.value = graphicsQuality;
  dom.mouseSensitivity.value = String(Math.round(mouseSensitivity * 100));
  updateSensitivityLabel();
  dom.graphicsQuality.addEventListener("change", () => {
    graphicsQuality = dom.graphicsQuality.value;
    applyGraphicsSettings();
    localStorage.setItem("anime-strike-graphics", graphicsQuality);
  });
  dom.mouseSensitivity.addEventListener("input", () => {
    mouseSensitivity = Number(dom.mouseSensitivity.value) / 100;
    updateSensitivityLabel();
    localStorage.setItem("anime-strike-sensitivity", String(mouseSensitivity));
  });
  dom.deployButton.addEventListener("click", startMatch);
  window.addEventListener("resize", resize);
}

function updateAgentDetail() {
  dom.selectedAgentTag.textContent = `${selectedAgent.name.toUpperCase()} · ${selectedAgent.role.toUpperCase()}`;
  dom.agentDetail.querySelector("strong").textContent = selectedAgent.ability;
  dom.agentDetail.querySelector(".agent-description").textContent = `${selectedAgent.anime} · ${selectedAgent.detail}`;
  dom.agentLoreTitle.textContent = `${selectedAgent.name.toUpperCase()} · ${selectedAgent.role.toUpperCase()}`;
  dom.agentLoreCopy.textContent = selectedAgent.detail;
  const stats = ({ dash: [72, 96, 62], slow: [76, 62, 94], heal: [88, 68, 90], slash: [84, 88, 70], beam: [68, 72, 89], spin: [86, 82, 68] })[selectedAgent.kind] ?? [70, 70, 70];
  [dom.agentStatHealth, dom.agentStatMobility, dom.agentStatUtility].forEach((bar, index) => { bar.style.width = `${stats[index]}%`; });
  updateAgentPreview(selectedAgent);
}

function setupProfile() {
  try {
    const savedQuality = localStorage.getItem("anime-strike-graphics");
    if (["low", "medium", "high"].includes(savedQuality)) graphicsQuality = savedQuality;
    const sensitivity = Number(localStorage.getItem("anime-strike-sensitivity"));
    if (sensitivity >= .25 && sensitivity <= 1.5) mouseSensitivity = sensitivity;
    const savedName = localStorage.getItem("anime-strike-profile") ?? "";
    const savedStats = JSON.parse(localStorage.getItem("anime-strike-stats") ?? "null");
    if (savedStats && typeof savedStats === "object") {
      profileStats = { ...profileStats, ...savedStats };
    }
    if (/^[A-Za-z0-9_]{3,16}$/.test(savedName)) {
      playerNickname = savedName;
      dom.profileName.textContent = savedName.toUpperCase();
    } else dom.profileGate.classList.add("is-open");
  } catch {
    dom.profileGate.classList.add("is-open");
  }
}

function saveProfile(event) {
  event.preventDefault();
  const nickname = dom.profileInput.value.trim();
  if (!/^[A-Za-z0-9_]{3,16}$/.test(nickname)) {
    dom.profileInput.setCustomValidity("Use de 3 a 16 letras, números ou _.");
    dom.profileInput.reportValidity();
    return;
  }
  dom.profileInput.setCustomValidity("");
  playerNickname = nickname;
  dom.profileName.textContent = nickname.toUpperCase();
  try { localStorage.setItem("anime-strike-profile", nickname); } catch { /* Perfil fica ativo apenas nesta sessão. */ }
  dom.profileGate.classList.remove("is-open");
  renderProfile();
}

function showMenuScreen(screen) {
  dom.lobbyLayout.classList.toggle("hidden", screen !== "setup");
  dom.modesScreen.classList.toggle("hidden", screen !== "play");
  for (const page of [dom.agentsScreen, dom.mapsScreen, dom.profileScreen, dom.creditsScreen]) {
    page.classList.toggle("hidden", page.id !== `${screen}-screen`);
  }
  if (screen === "agents") {
    dom.agentGalleryHost.append(dom.agentSelectionBlock);
    updateAgentDetail();
  } else {
    agentSelectionHome.insertBefore(dom.agentSelectionBlock, agentSelectionAnchor);
  }
  if (screen === "maps") renderMapGallery();
  if (screen === "profile") renderProfile();
}

function renderModeCards() {
  dom.modeGrid.innerHTML = MATCH_MODES.map((mode, index) => {
    const record = profileStats.modeRecords?.[mode.id] ?? { wins: 0, matches: 0 };
    const callToAction = mode.available ? "JOGAR" : mode.locked ? "TREINO NECESSÁRIO" : "EM DESENVOLVIMENTO";
    return `<button class="mode-card${mode.locked ? " locked" : ""}" type="button" data-mode-id="${mode.id}" style="--mode-index:${index}"><span class="mode-tag">${mode.tag}</span><span class="mode-card-copy"><strong>${mode.name}</strong><small>${mode.description}</small></span><span class="mode-meta"><span>${mode.players}</span><span>${mode.duration}</span><span>RECORDE ${record.wins} V · ${record.matches} J</span></span><span class="mode-cta"><span>${callToAction}</span><span aria-hidden="true">↗</span></span></button>`;
  }).join("");
}

function queueForMode(mode) {
  cancelModeQueue();
  queueStartedAt = Date.now();
  dom.queueDescription.textContent = `Buscando ${mode.name.toLowerCase()} com bots locais...`;
  dom.queueTimer.textContent = "00:00";
  dom.queueStatus.classList.remove("hidden");
  queueInterval = window.setInterval(() => {
    const seconds = Math.floor((Date.now() - queueStartedAt) / 1000);
    dom.queueTimer.textContent = `00:${String(seconds).padStart(2, "0")}`;
  }, 1000);
  queueTimeout = window.setTimeout(() => {
    cancelModeQueue();
    dom.queueStatus.classList.add("hidden");
    document.querySelector(".game-intro").textContent = `${mode.name.toUpperCase()} · ${mode.players} · ${mode.duration}`;
    showMenuScreen("setup");
  }, 850);
}

function cancelModeQueue() {
  if (queueTimeout !== null) window.clearTimeout(queueTimeout);
  if (queueInterval !== null) window.clearInterval(queueInterval);
  queueTimeout = null;
  queueInterval = null;
  dom.queueStatus.classList.add("hidden");
}

function selectMap(mapId) {
  selectedMap = MAPS.find((map) => map.id === mapId) ?? MAPS[0];
  dom.mapSelect.value = selectedMap.id;
  updateMapPreview();
  renderMapGallery();
  if (worldReady) buildWorld(selectedMap);
}

function renderMapGallery() {
  dom.mapGallery.innerHTML = MAPS.map((map, index) => `<button class="map-card${map.id === selectedMap.id ? " selected" : ""}" type="button" data-map-id="${map.id}" aria-pressed="${map.id === selectedMap.id}" style="--map-accent:#${new THREE.Color(map.accent).getHexString()};--map-ground:#${new THREE.Color(map.ground).getHexString()}"><span class="map-card-art"><span class="map-card-grid"></span><i class="map-site-mark">A</i><i class="map-site-mark second">B</i><b>0${index + 1}</b></span><span class="map-card-copy"><strong>${map.name}</strong><small>${map.place}</small></span></button>`).join("");
}

function renderProfile() {
  const xp = profileStats.kills * 20 + profileStats.wins * 100;
  const level = Math.floor(xp / 100) + 1;
  dom.profileScreenName.textContent = playerNickname ? playerNickname.toUpperCase() : "CONVIDADO";
  dom.profileAvatar.textContent = (playerNickname || "A").slice(0, 1).toUpperCase();
  dom.profileLevel.textContent = `NÍVEL ${String(level).padStart(2, "0")}`;
  dom.profileXpFill.style.width = `${xp % 100}%`;
  dom.profileXpLabel.textContent = `${xp % 100} / 100 XP`;
  dom.profileKills.textContent = profileStats.kills;
  dom.profileWins.textContent = profileStats.wins;
  dom.profileMatches.textContent = profileStats.matches;
  dom.profileRounds.textContent = profileStats.rounds;
  dom.profileLastMatch.textContent = profileStats.lastMatch || "Nenhuma partida registrada.";
}

function updateSensitivityLabel() {
  dom.sensitivityValue.textContent = `${Math.round(mouseSensitivity * 100)}%`;
}

function applyGraphicsSettings() {
  const settings = {
    high: { pixelRatio: 2, shadows: true, mapSize: 1536 },
    medium: { pixelRatio: 1.5, shadows: true, mapSize: 1024 },
    low: { pixelRatio: 1, shadows: false, mapSize: 512 }
  }[graphicsQuality] ?? { pixelRatio: 1.5, shadows: true, mapSize: 1024 };
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, settings.pixelRatio));
  renderer.setSize(window.innerWidth, window.innerHeight);
  postfx.setSize(window.innerWidth, window.innerHeight, renderer.getPixelRatio());
  postfx.setQuality(graphicsQuality);
  vfx.setQuality(graphicsQuality);
  renderer.shadowMap.enabled = settings.shadows;
  if (sunLight) {
    sunLight.castShadow = settings.shadows;
    sunLight.shadow.mapSize.set(settings.mapSize, settings.mapSize);
    sunLight.shadow.needsUpdate = true;
  }
}

function renderArsenalOptions() {
  dom.arsenalOptions.innerHTML = WEAPONS.map((weapon) => `<button class="weapon-option${pendingWeapon.id === weapon.id ? " selected" : ""}" type="button" role="radio" aria-checked="${pendingWeapon.id === weapon.id}" data-weapon="${weapon.id}"><span class="weapon-option-top"><span>${weapon.category}</span><span>${weapon.magazine} / ${weapon.reserve}</span></span><strong>${weapon.name}</strong><span>${weapon.description}</span></button>`).join("");
  document.getElementById("selected-weapon-name").textContent = selectedWeapon.name.toUpperCase();
}

function renderBuyItems() {
  if (!dom.buyItems) return;
  const visibleWeapons = WEAPONS.filter((weapon) => buyCategory === "all" || weapon.slot === buyCategory);
  dom.buyItems.innerHTML = visibleWeapons.map((weapon) => {
    const owned = economyWallet.inventory.some((item) => item.id === weapon.id);
    const canAfford = economyWallet.credits >= weapon.cost;
    const slotOccupied = !owned && economyWallet.inventory.some((item) => item.slot === weapon.slot);
    const action = owned ? "sell" : "buy";
    const actionLabel = owned ? `VENDER +¢${Math.floor(weapon.cost * .5)}` : slotOccupied ? "SLOT OCUPADO" : weapon.cost === 0 ? "EQUIPAR" : "COMPRAR";
    const stats = `${weapon.damage} DANO · ${weapon.magazine} NO PENTE · ${weapon.interval.toFixed(2)}S CADÊNCIA`;
    return `<article class="buy-item${owned ? " owned" : ""}"><div class="buy-item-copy"><span>${weapon.category} · ${weapon.fireMode.toUpperCase()}</span><strong>${weapon.name}</strong><small>${stats}<br>RECUO ${Math.round(weapon.recoil * 100)}% · PEN. ${weapon.penetration}</small></div><div class="buy-item-action"><strong>${weapon.cost ? `¢${weapon.cost}` : "GRÁTIS"}</strong><button class="${owned ? "sell" : ""}" type="button" data-buy-action="${action}" data-weapon-id="${weapon.id}"${!owned && (!canAfford || slotOccupied) ? " disabled" : ""}>${actionLabel}</button></div></article>`;
  }).join("");
  updateWalletHud();
}

function updateWalletHud() {
  dom.creditsValue.textContent = economyWallet.credits.toLocaleString("pt-BR");
  dom.buyCredits.textContent = economyWallet.credits.toLocaleString("pt-BR");
}

function setBuyMenu(open) {
  buyMenuOpen = Boolean(open && matchActive && phase === "buy");
  dom.buyModal.classList.toggle("hidden", !buyMenuOpen);
  if (buyMenuOpen) {
    renderBuyItems();
    if (document.pointerLockElement) document.exitPointerLock();
  } else if (matchActive && !paused && !window.matchMedia("(pointer: coarse)").matches) dom.world.requestPointerLock?.();
}

function equipWeapon(weapon) {
  const nextSlot = weapon.slot === "primary" ? 1 : weapon.slot === "secondary" ? 2 : 3;
  if (activeWeaponSlot !== nextSlot) lastWeaponSlot = activeWeaponSlot;
  activeWeaponSlot = nextSlot;
  selectedWeapon = weapon;
  pendingWeapon = weapon;
  ammo = weapon.magazine;
  reserveAmmo = weapon.reserve;
  if (playerWeapon) camera.remove(playerWeapon);
  playerWeapon = createPlayerWeapon();
  document.getElementById("weapon-category").textContent = weapon.category;
  dom.weaponSlotLabel.textContent = String(activeWeaponSlot).padStart(2, "0");
  document.getElementById("weapon-hud-name").textContent = weapon.name.toUpperCase();
  updateHealthHud();
  renderArsenalOptions();
}

function selectWeaponSlot(slot) {
  let weapon;
  if (slot === 1) {
    const owned = economyWallet.inventory.find((item) => item.slot === "primary");
    weapon = WEAPONS.find((item) => item.id === owned?.id);
  } else if (slot === 2) {
    const owned = economyWallet.inventory.find((item) => item.slot === "secondary");
    weapon = WEAPONS.find((item) => item.id === owned?.id);
  } else if (slot === 3) weapon = KNIFE;
  else if (slot === 4) {
    showToast(activeSide === "attack" ? "SPIKE · OBJETIVO TR" : "SOMENTE TR CARREGA A SPIKE");
    return;
  }
  if (!weapon) {
    showToast("SLOT VAZIO · ABRA A LOJA COM B");
    return;
  }
  equipWeapon(weapon);
}

function cycleWeapon(direction) {
  const slots = [2, ...(economyWallet.inventory.some((item) => item.slot === "primary") ? [1] : []), 3];
  const currentIndex = Math.max(0, slots.indexOf(activeWeaponSlot));
  selectWeaponSlot(slots[(currentIndex + direction + slots.length) % slots.length]);
}

function initializePreviewRenderers() {
  agentPreviewRenderer = new THREE.WebGLRenderer({ canvas: dom.agentPreview, alpha: true, antialias: true });
  arsenalPreviewRenderer = new THREE.WebGLRenderer({ canvas: dom.arsenalPreview, alpha: true, antialias: true });
  for (const previewRenderer of [agentPreviewRenderer, arsenalPreviewRenderer]) {
    previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    previewRenderer.setSize(360, 240, false);
    previewRenderer.outputColorSpace = THREE.SRGBColorSpace;
    previewRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    previewRenderer.toneMappingExposure = 1.1;
  }

  agentPreviewScene = new THREE.Scene();
  agentPreviewScene.background = null;
  agentPreviewScene.add(new THREE.HemisphereLight(0xe9efdf, 0x293b3b, 2.7));
  const agentLight = new THREE.DirectionalLight(0xffd1aa, 2.4);
  agentLight.position.set(-3, 5, 4);
  agentPreviewScene.add(agentLight);
  agentPreviewModel = new THREE.Group();
  agentPreviewScene.add(agentPreviewModel);

  arsenalPreviewScene = new THREE.Scene();
  arsenalPreviewScene.background = null;
  arsenalPreviewScene.add(new THREE.HemisphereLight(0xe9efdf, 0x293b3b, 2.5));
  const weaponLight = new THREE.DirectionalLight(0xffd1aa, 2.7);
  weaponLight.position.set(-3, 5, 4);
  arsenalPreviewScene.add(weaponLight);
  arsenalPreviewModel = new THREE.Group();
  arsenalPreviewScene.add(arsenalPreviewModel);

  const aspect = 360 / 240;
  agentPreviewCamera = new THREE.PerspectiveCamera(34, aspect, .1, 30);
  agentPreviewCamera.position.set(0, 2.15, 6.6);
  agentPreviewCamera.lookAt(0, 1.05, 0);
  arsenalPreviewCamera = new THREE.PerspectiveCamera(38, aspect, .1, 30);
  arsenalPreviewCamera.position.set(1.8, .95, 3.3);
  arsenalPreviewCamera.lookAt(0, 0, 0);
  updateAgentPreview(selectedAgent);
  updateArsenalPreview();
}

let agentPreviewCamera = null;
let arsenalPreviewCamera = null;

function updateAgentPreview(agent) {
  if (!agentPreviewModel) return;
  for (const child of [...agentPreviewModel.children]) {
    agentPreviewModel.remove(child);
    child.geometry?.dispose();
    if (Array.isArray(child.material)) child.material.forEach((material) => material.dispose());
    else child.material?.dispose();
  }
  const suit = createMaterial(0x364a4a, .72);
  const trim = createMaterial(agent.color, .58, .12);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(.34, .64, 4, 12), suit);
  body.position.y = 1.02;
  body.castShadow = true;
  agentPreviewModel.add(body);
  const chest = new THREE.Mesh(new THREE.BoxGeometry(.51, .42, .2), trim);
  chest.position.set(0, 1.2, -.16);
  chest.castShadow = true;
  agentPreviewModel.add(chest);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.25, 20, 14), createMaterial(0xe4bc9e, .85));
  head.position.y = 1.83;
  head.castShadow = true;
  agentPreviewModel.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(.27, 16, 10), createMaterial(agent.color, .84));
  hair.scale.set(1, .7, .97);
  hair.position.set(0, 2, -.035);
  hair.castShadow = true;
  agentPreviewModel.add(hair);
  for (const side of [-1, 1]) {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(.09, .36, 6), createMaterial(agent.color, .84));
    spike.position.set(side * .17, 2.14, -.02);
    spike.rotation.z = side * -.38;
    agentPreviewModel.add(spike);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(.12, .43, 3, 8), createMaterial(0x202a2b, .85));
    leg.position.set(side * .15, .35, 0);
    leg.castShadow = true;
    agentPreviewModel.add(leg);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(.09, .42, 3, 8), suit.clone());
    arm.position.set(side * .43, 1.08, -.02);
    arm.rotation.z = side * -.15;
    agentPreviewModel.add(arm);
  }
  if (agent.id === "mikasa") {
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(.25, .08, 8, 24), createMaterial(0x9d3d36, .7));
    scarf.position.y = 1.61;
    agentPreviewModel.add(scarf);
  }
  if (agent.id === "gojo" || agent.id === "kakashi") {
    const band = new THREE.Mesh(new THREE.BoxGeometry(.46, .12, .39), createMaterial(0x22272b, .48));
    band.position.set(0, 1.86, -.19);
    agentPreviewModel.add(band);
  }
  if (agent.id === "tanjiro" || agent.id === "rengoku") {
    const haori = new THREE.Mesh(new THREE.BoxGeometry(.66, .56, .09), createMaterial(agent.id === "tanjiro" ? 0x38866f : 0xe3ba65, .78));
    haori.position.set(0, 1.16, .17);
    agentPreviewModel.add(haori);
  }
  const platform = new THREE.Mesh(new THREE.CylinderGeometry(.78, .94, .12, 32), createMaterial(0x283433, .58, .25));
  platform.position.y = -.07;
  agentPreviewModel.add(platform);
  addToonOutline(agentPreviewModel);
}

function renderWeaponModel(weapon) {
  const model = new THREE.Group();
  if (weapon.slot === "melee") {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, .28, 8), createMaterial(0x303b3b, .62, .3));
    grip.rotation.x = Math.PI / 2;
    grip.position.z = .27;
    model.add(grip);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(.2, .045, .055), createMaterial(0x899995, .38, .55));
    guard.position.z = .1;
    model.add(guard);
    const blade = new THREE.Mesh(new THREE.ConeGeometry(.075, .55, 4), createMaterial(weapon.color, .3, .58));
    blade.rotation.x = -Math.PI / 2;
    blade.position.z = -.18;
    model.add(blade);
    return model;
  }
  const size = weapon.style === "sniper" ? 1.34 : weapon.style === "compact" ? .82 : 1;
  const metal = createMaterial(weapon.color, .43, .5);
  const dark = createMaterial(0x202929, .63, .35);
  const body = new THREE.Mesh(new THREE.BoxGeometry(.2, .18, .62 * size), metal);
  body.castShadow = true;
  model.add(body);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(.034, .045, .59 * size, 10), dark);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.z = -.52 * size;
  model.add(barrel);
  const stock = new THREE.Mesh(new THREE.BoxGeometry(.14, .13, .32), dark);
  stock.position.set(0, -.025, .43);
  model.add(stock);
  const magazine = new THREE.Mesh(new THREE.BoxGeometry(.12, .29, .17), dark);
  magazine.position.set(0, -.22, -.02);
  magazine.rotation.x = -.12;
  model.add(magazine);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(.12, .22, .14), dark);
  grip.position.set(0, -.19, .2);
  model.add(grip);
  const sight = new THREE.Mesh(new THREE.BoxGeometry(.08, weapon.style === "sniper" ? .27 : .1, .17), weapon.style === "sniper" ? createMaterial(0x4d7573, .34, .62) : metal.clone());
  sight.position.set(0, .13, -.04);
  model.add(sight);
  return model;
}

function updateArsenalPreview() {
  if (!arsenalPreviewModel) return;
  for (const child of [...arsenalPreviewModel.children]) {
    arsenalPreviewModel.remove(child);
    child.geometry?.dispose();
    child.material?.dispose();
  }
  arsenalPreviewModel.add(renderWeaponModel(pendingWeapon));
}

function renderPreviews(delta) {
  if (!agentPreviewRenderer || !arsenalPreviewRenderer) return;
  if (agentPreviewModel) agentPreviewModel.rotation.y += delta * .28;
  if (arsenalPreviewModel) arsenalPreviewModel.rotation.y = Math.sin(performance.now() * .0006) * .12;
  agentPreviewRenderer.render(agentPreviewScene, agentPreviewCamera);
  arsenalPreviewRenderer.render(arsenalPreviewScene, arsenalPreviewCamera);
}

function updateMapPreview() {
  dom.previewMapName.textContent = selectedMap.name.toUpperCase();
  const preview = dom.mapPreview;
  const accent = new THREE.Color(selectedMap.accent).getHexString();
  preview.style.background = `radial-gradient(ellipse at 48% 50%, #${accent}3d, transparent 55%), linear-gradient(145deg, #27332f, #17211f 57%, #121a1c)`;
}

function addSolid(mesh) {
  scene.add(mesh);
  colliders.push(mesh);
  if (mesh.userData.blocksVision !== false) blockers.push(mesh);
  return mesh;
}

function createMaterial(color, roughness = 1, metalness = .02) {
  return new THREE.MeshToonMaterial({ color, gradientMap: toonGradient, flatShading: false });
}

function addToonOutline(model) {
  const outlines = new THREE.Group();
  for (const child of model.children) {
    if (!child.isMesh || child.material instanceof THREE.MeshBasicMaterial) continue;
    const outline = new THREE.Mesh(child.geometry, new THREE.MeshBasicMaterial({ color: 0x101515, side: THREE.BackSide }));
    outline.position.copy(child.position);
    outline.rotation.copy(child.rotation);
    outline.scale.copy(child.scale).multiplyScalar(1.045);
    outline.renderOrder = 1;
    outline.castShadow = false;
    outline.receiveShadow = false;
    child.renderOrder = 2;
    outlines.add(outline);
  }
  model.add(outlines);
}

function createMenuParticles() {
  const positions = new Float32Array(420 * 3);
  const colors = new Float32Array(420 * 3);
  const warm = new THREE.Color(0xef704a);
  const cool = new THREE.Color(0x70b8a4);
  for (let index = 0; index < 420; index++) {
    positions[index * 3] = random(-30, 30);
    positions[index * 3 + 1] = random(.2, 11);
    positions[index * 3 + 2] = random(-30, 30);
    const color = Math.random() > .72 ? warm : cool;
    colors[index * 3] = color.r;
    colors[index * 3 + 1] = color.g;
    colors[index * 3 + 2] = color.b;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({ size: .075, vertexColors: true, transparent: true, opacity: .72, depthWrite: false, sizeAttenuation: true, blending: THREE.AdditiveBlending });
  menuParticles = new THREE.Points(geometry, material);
  menuParticles.frustumCulled = false;
  scene.add(menuParticles);
}

function box(x, y, z, width, height, depth, color, options = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), createMaterial(color, options.roughness ?? .9, options.metalness ?? .02));
  mesh.position.set(x, y, z);
  mesh.castShadow = options.castShadow ?? true;
  mesh.receiveShadow = options.receiveShadow ?? true;
  if (options.rotation) mesh.rotation.y = options.rotation;
  return mesh;
}

function addCover(x, z, width, depth, height, tint, map = selectedMap, style = "building") {
  const bodyColor = new THREE.Color(tint);
  if (style === "building") {
    const body = box(x, height / 2, z, width, height, depth, bodyColor, { castShadow: true });
    addSolid(body);
    const roofHeight = Math.max(.8, height * .2);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(width, depth) * .72, roofHeight, 4), createMaterial(map.roof, .92));
    roof.rotation.y = Math.PI / 4;
    roof.position.set(x, height + roofHeight / 2 - .12, z);
    roof.scale.set(1, 1, Math.min(width, depth) / Math.max(width, depth));
    roof.castShadow = true;
    scene.add(roof);
    const trim = box(x, Math.min(height - .18, 2.1), z + depth / 2 + .035, width * .66, .08, .08, map.accent, { castShadow: false });
    scene.add(trim);
    const windowMaterial = createMaterial(map.plant, .4, .1);
    for (const offset of [-.28, .28]) {
      const windowPane = new THREE.Mesh(new THREE.BoxGeometry(.48, .72, .045), windowMaterial);
      windowPane.position.set(x + offset * width * .65, Math.min(height - .42, 1.45), z + depth / 2 + .06);
      scene.add(windowPane);
    }
  } else if (style === "wall") {
    addSolid(box(x, height / 2, z, width, height, depth, bodyColor));
    const stripe = box(x, height + .08, z, width + .2, .16, depth + .2, map.accent, { castShadow: false });
    scene.add(stripe);
  } else {
    addSolid(box(x, height / 2, z, width, height, depth, bodyColor));
    const postLeft = box(x - width * .45, height * .58, z, .18, height * .9, depth * 1.14, map.accent);
    const postRight = box(x + width * .45, height * .58, z, .18, height * .9, depth * 1.14, map.accent);
    const beam = box(x, height * 1.02, z, width * 1.2, .24, depth * 1.14, map.accent);
    scene.add(postLeft, postRight, beam);
  }
}

function buildWorld(map) {
  if (menuParticles) {
    menuParticles.geometry.dispose();
    menuParticles.material.dispose();
    menuParticles = null;
  }
  scene.clear();
  blockers.length = 0;
  colliders.length = 0;
  const bg = new THREE.Color(map.sky);
  scene.background = bg;
  scene.fog = new THREE.Fog(map.fog, 25, 66);
  scene.add(camera);

  const hemi = new THREE.HemisphereLight(0xe4e6d9, map.ground, 2.15);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffdfbd, 3.15);
  sunLight = sun;
  sun.position.set(-14, 25, -8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -34;
  sun.shadow.camera.right = 34;
  sun.shadow.camera.top = 34;
  sun.shadow.camera.bottom = -34;
  sun.shadow.bias = -.0004;
  scene.add(sun);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(62, 62), createMaterial(map.ground, .98));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -.12;
  floor.receiveShadow = true;
  addSolid(floor);

  const arenaPath = new THREE.Mesh(new THREE.PlaneGeometry(23, 8), createMaterial(map.path, .95));
  arenaPath.rotation.x = -Math.PI / 2;
  arenaPath.position.set(0, -.105, 0);
  arenaPath.receiveShadow = true;
  scene.add(arenaPath);

  for (let offset = -1; offset <= 1; offset++) {
    const laneLine = box(0, -.09, offset * 3.5, 46, .018, .035, new THREE.Color(map.plant).multiplyScalar(.42), { castShadow: false, receiveShadow: false });
    scene.add(laneLine);
  }

  const perimeterColor = new THREE.Color(map.wall).multiplyScalar(.76);
  for (const point of [[0, -28, 56, 1], [0, 28, 56, 1], [-28, 0, 1, 56], [28, 0, 1, 56]]) {
    const wall = box(point[0], 2.2, point[1], point[2], 4.4, point[3], perimeterColor);
    addSolid(wall);
  }

  if (map.id === "walls") {
    for (const x of [-21, -17, 17, 21]) {
      addCover(x, -11, 4.5, 4.2, random(3.3, 5.1), map.wall, map, "building");
      addCover(x, 11, 4.5, 4.2, random(3.2, 5.4), map.wall, map, "building");
    }
    for (const x of [-19, 19]) addCover(x, 0, 6, 2, 6.6, perimeterColor, map, "wall");
    for (const site of Object.values(sitePositions)) {
      for (const [dx, dz] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) addCover(site.x + dx, site.z + dz, 1.7, 1.7, 1.25, map.wall, map, "wall");
    }
  } else if (map.id === "leaf") {
    for (const x of [-20, -15, 15, 20]) {
      addCover(x, -12, 4, 4.5, random(4, 7), map.wall, map, "building");
      addCover(x, 12, 4, 4.5, random(3.5, 6), map.wall, map, "building");
    }
    for (const x of [-8, 0, 8]) addCover(x, -8, 2.7, 1.8, 1.3, map.wall, map, "wall");
    addCover(0, -17, 8, 1.4, 4.2, map.wall, map, "gate");
    for (const site of Object.values(sitePositions)) {
      addCover(site.x, -4, 2.2, 2.2, 1.5, map.wall, map, "wall");
      addCover(site.x, 4, 2.2, 2.2, 1.5, map.wall, map, "wall");
    }
  } else if (map.id === "karakura") {
    for (const x of [-21, -16, 16, 21]) {
      const height = random(5, 10);
      const tall = box(x, height / 2, -12, 5, height, 5, map.wall);
      addSolid(tall);
      const windows = box(x, height / 2, -9.44, 3.1, height * .72, .05, map.plant, { castShadow: false, receiveShadow: false });
      scene.add(windows);
      const low = box(x, 2, 12, 4, 4, 4, map.wall);
      addSolid(low);
    }
    for (const x of [-7, 7]) {
      const cover = box(x, 1, 0, 1.3, 2, 5, map.path);
      addSolid(cover);
    }
    for (const site of Object.values(sitePositions)) {
      for (const [dx, dz] of [[-4, 0], [4, 0], [0, -4], [0, 4]]) addCover(site.x + dx, site.z + dz, 2, 2, 1.5, map.wall, map, "wall");
    }
  } else if (map.id === "demonfall") {
    for (const x of [-24, -19, -14, 14, 19, 24]) {
      for (const z of [-12, 12]) {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.18, .34, 4.2, 8), createMaterial(0x4d3b2c));
        trunk.position.set(x + random(-.4, .4), 2.1, z + random(-1, 1));
        trunk.castShadow = true;
        scene.add(trunk);
        for (let layer = 0; layer < 3; layer++) {
          const foliage = new THREE.Mesh(new THREE.ConeGeometry(1.7 - layer * .3, 2.8, 7), createMaterial(layer % 2 ? 0x395442 : 0x46614a));
          foliage.position.set(trunk.position.x, 3.3 + layer * 1.2, trunk.position.z);
          foliage.castShadow = true;
          scene.add(foliage);
        }
      }
    }
    for (const x of [-11, 11]) {
      const lantern = new THREE.Mesh(new THREE.CylinderGeometry(.075, .12, 4.8, 8), createMaterial(0x51402e));
      lantern.position.set(x, 2.4, -7);
      scene.add(lantern);
      const glow = new THREE.Mesh(new THREE.BoxGeometry(.6, .55, .6), new THREE.MeshBasicMaterial({ color: 0xe5a55b }));
      glow.position.set(x, 4.5, -7);
      scene.add(glow);
      const light = new THREE.PointLight(0xe79b53, .8, 9);
      light.position.set(x, 4.6, -7);
      scene.add(light);
    }
    const train = box(0, .85, -17, 10, 1.7, 2.2, 0x714e3a);
    addSolid(train);
    const trainRoof = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 10, 10, 1, false, 0, Math.PI), createMaterial(0x9b6950));
    trainRoof.rotation.z = Math.PI / 2;
    trainRoof.position.set(0, 1.65, -17);
    scene.add(trainRoof);
    for (const site of Object.values(sitePositions)) {
      for (const [dx, dz] of [[-3.5, 0], [3.5, 0], [0, -3.5], [0, 3.5]]) addCover(site.x + dx, site.z + dz, 2.4, 2.4, 1.7, map.wall, map, "wall");
    }
  } else {
    for (const x of [-22, -17, 17, 22]) {
      addCover(x, -13, 4.3, 4.5, random(5.5, 8), map.wall, map, "building");
      addCover(x, 13, 4.3, 4.5, random(5, 7.2), map.wall, map, "building");
    }
    addCover(0, -19, 9, 1.7, 3.6, map.wall, map, "gate");
    for (const x of [-8, 8]) {
      for (const z of [-8, 8]) {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(.55, .72, 3.7, 8), createMaterial(map.wall, .8));
        pillar.position.set(x, 1.85, z);
        pillar.castShadow = true;
        pillar.receiveShadow = true;
        addSolid(pillar);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(.82, .82, .24, 8), createMaterial(map.accent, .65));
        cap.position.set(x, 3.77, z);
        scene.add(cap);
      }
    }
    for (const site of Object.values(sitePositions)) {
      addCover(site.x, -4, 2.3, 2.3, 1.6, map.wall, map, "wall");
      addCover(site.x, 4, 2.3, 2.3, 1.6, map.wall, map, "wall");
    }
  }

  for (const name of ["A", "B"]) {
    const position = sitePositions[name];
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.7, 2.84, 48), new THREE.MeshBasicMaterial({ color: name === "A" ? map.accent : map.plant, transparent: true, opacity: .75, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(position.x, .025, position.z);
    scene.add(ring);
    const labelCanvas = document.createElement("canvas");
    labelCanvas.width = 128;
    labelCanvas.height = 128;
    const context = labelCanvas.getContext("2d");
    context.fillStyle = "rgba(12,15,15,.72)";
    context.fillRect(0, 0, 128, 128);
    context.strokeStyle = name === "A" ? `#${new THREE.Color(map.accent).getHexString()}` : `#${new THREE.Color(map.plant).getHexString()}`;
    context.lineWidth = 5;
    context.strokeRect(6, 6, 116, 116);
    context.fillStyle = "#f0ede3";
    context.font = "bold 76px sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(name, 64, 68);
    const marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(labelCanvas), transparent: true, depthTest: false }));
    marker.scale.set(2.2, 2.2, 1);
    marker.position.set(position.x, 3.5, position.z);
    marker.userData.blocksVision = false;
    scene.add(marker);
  }

  const haze = new THREE.Mesh(new THREE.PlaneGeometry(62, 62), new THREE.MeshBasicMaterial({ color: map.accent, transparent: true, opacity: .025, side: THREE.DoubleSide, depthWrite: false }));
  haze.rotation.x = -Math.PI / 2;
  haze.position.y = .02;
  scene.add(haze);

  worldReady = true;
  if (!matchActive) createMenuParticles();
  applyGraphicsSettings();
  if (matchActive) resetAgentsForRound();
}

function makeAgentModel(agent, side) {
  const group = new THREE.Group();
  group.userData.agent = agent;
  const ally = side === activeSide;
  const uniformColor = new THREE.Color(agent.color).lerp(new THREE.Color(ally ? 0x3b756c : 0x92503e), .34);
  const trim = ally ? 0x73cbb6 : 0xed7859;
  const dark = 0x202729;
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.33, .64, 3, 8), createMaterial(uniformColor, .72, .08));
  torso.position.y = 1.04;
  torso.castShadow = true;
  group.add(torso);
  const chest = new THREE.Mesh(new THREE.BoxGeometry(.47, .37, .18), createMaterial(agent.color, .62, .08));
  chest.position.set(0, 1.17, -.225);
  chest.castShadow = true;
  group.add(chest);

  const head = new THREE.Mesh(new THREE.SphereGeometry(.22, 12, 8), createMaterial(0xe0bba0, .9));
  head.scale.set(.89, 1.08, .92);
  head.position.y = 1.79;
  head.castShadow = true;
  group.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(.235, 9, 6), createMaterial(agent.color, .95));
  hair.scale.set(1, .63, 1.02);
  hair.position.set(0, 1.94, -.012);
  hair.castShadow = true;
  group.add(hair);
  for (const [x, z, tilt] of [[-.14, -.015, -.42], [0, -.07, 0], [.14, -.015, .42]]) {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(.105, .3, 7), createMaterial(agent.color, .92));
    spike.position.set(x, 2.1, z);
    spike.rotation.z = tilt;
    group.add(spike);
  }
  for (const x of [-.075, .075]) {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(.035, .025, .018), createMaterial(0x252729, .7));
    eye.position.set(x, 1.8, -.195);
    group.add(eye);
  }

  for (const x of [-.14, .14]) {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(.105, .46, 2, 6), createMaterial(dark, .85));
    leg.position.set(x, .39, 0);
    leg.castShadow = true;
    group.add(leg);
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(.16, 8, 6), createMaterial(trim, .7));
    shoulder.scale.set(1.2, .82, .9);
    shoulder.position.set(x * 2.05, 1.38, 0);
    shoulder.castShadow = true;
    group.add(shoulder);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(.075, .43, 2, 6), createMaterial(uniformColor, .75));
    arm.position.set(x * 2.25, 1.04, -.05);
    arm.rotation.z = x < 0 ? -.08 : .08;
    group.add(arm);
  }

  const blade = new THREE.Mesh(new THREE.BoxGeometry(.045, .045, .62), createMaterial(agent.color, .35, .35));
  blade.position.set(.28, 1.05, -.49);
  group.add(blade);
  const belt = new THREE.Mesh(new THREE.BoxGeometry(.53, .11, .33), createMaterial(dark, .75));
  belt.position.y = .73;
  group.add(belt);
  const identifier = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: trim }));
  identifier.position.set(0, 2.08, 0);
  group.add(identifier);
  if (agent.id === "mikasa" || agent.id === "levi") {
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(.29, .085, 8, 22), createMaterial(agent.id === "mikasa" ? 0x963a34 : 0x52625d, .76));
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 1.61;
    group.add(scarf);
  } else if (agent.id === "gojo" || agent.id === "kakashi" || agent.id === "itachi") {
    const band = new THREE.Mesh(new THREE.BoxGeometry(.46, .12, .39), createMaterial(agent.id === "itachi" ? 0x8793a0 : 0x22272b, .48));
    band.position.set(0, 1.86, -.19);
    group.add(band);
  } else if (agent.id === "naruto" || agent.id === "sasuke") {
    const headband = new THREE.Mesh(new THREE.BoxGeometry(.46, .09, .42), createMaterial(0x323b40, .45));
    headband.position.set(0, 1.96, -.01);
    group.add(headband);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(.17, .065, .025), createMaterial(0xc0b8a0, .33, .4));
    plate.position.set(0, 1.96, -.222);
    group.add(plate);
  } else if (agent.id === "tanjiro" || agent.id === "rengoku" || agent.id === "zenitsu") {
    const haoriColor = agent.id === "tanjiro" ? 0x3c836e : agent.id === "zenitsu" ? 0xe2c751 : 0xd0a349;
    const haori = new THREE.Mesh(new THREE.BoxGeometry(.72, .7, .13), createMaterial(haoriColor, .78));
    haori.position.set(0, 1.12, .16);
    group.add(haori);
  }
  addToonOutline(group);
  scene.add(group);
  return group;
}

function createPlayerWeapon() {
  const weapon = renderWeaponModel(selectedWeapon);
  weapon.scale.setScalar(.52);
  weapon.position.set(.27, -.23, -.62);
  camera.add(weapon);
  weapon.userData.baseY = -.23;
  return weapon;
}

let playerWeapon = createPlayerWeapon();

function resetAgentsForRound() {
  for (const actor of agentsInWorld) scene.remove(actor.mesh);
  agentsInWorld.length = 0;
  if (spikeMesh) scene.remove(spikeMesh);
  spikeMesh = null;
  const allyTeam = matchRoster.filter((item) => item.team === "ally");
  const enemyTeam = matchRoster.filter((item) => item.team === "enemy");
  const attackRoster = activeSide === "attack" ? allyTeam : enemyTeam;
  const defendRoster = activeSide === "defend" ? allyTeam : enemyTeam;
  const attackTeam = spawnTeam(attackRoster, "attack");
  const defendTeam = spawnTeam(defendRoster, "defend");
  agentsInWorld.push(...attackTeam, ...defendTeam);
  playerActor = agentsInWorld.find((actor) => actor.isPlayer) ?? null;
  spikeCarrier = attackTeam.find((actor) => actor.isPlayer) ?? attackTeam[0];
  updateTeamsHud();
  updateObjectiveHud();
}

function spawnTeam(roster, side) {
  const ordered = [...roster].sort((a, b) => Number(b.isPlayer) - Number(a.isPlayer));
  return ordered.map((entry, index) => {
    const z = (index - 2) * 3.3 + random(-.65, .65);
    const spawnX = side === "attack" ? -20 : 20;
    const mesh = makeAgentModel(entry.agent, side);
    if (entry.isPlayer) mesh.visible = false;
    mesh.position.set(spawnX + random(-.5, .5), 0, z);
    const actor = {
      agent: entry.agent,
      side,
      isPlayer: Boolean(entry.isPlayer),
      mesh,
      hp: 100,
      armor: entry.isPlayer ? playerArmor : random(12, 35),
      alive: true,
      nextShot: random(.2, 1.4),
      nextAbility: random(5, 9),
      slowedUntil: 0,
      dashUntil: 0,
      isSpikeCarrier: false,
      step: random(0, Math.PI * 2),
      guardSite: Math.random() < .5 ? "A" : "B",
      respawn: 0
    };
    return actor;
  });
}

function updateTeamsHud() {
  const allies = agentsInWorld.filter((actor) => actor.side === activeSide);
  const enemies = agentsInWorld.filter((actor) => actor.side !== activeSide);
  const makeCard = (actor) => `<div class="rail-agent${actor.alive ? "" : " dead"}" data-actor="${actor.agent.id}"><span class="rail-mark">${actor.agent.mark}</span><span class="rail-name">${actor.isPlayer ? `${actor.agent.name} · VOCÊ` : actor.agent.name}</span><span class="rail-health">${actor.alive ? Math.max(0, Math.ceil(actor.hp)) : "×"}</span></div>`;
  dom.teamRailLeft.innerHTML = allies.map(makeCard).join("");
  dom.teamRailRight.innerHTML = enemies.map(makeCard).join("");
  dom.playerAgent.textContent = `${selectedAgent.name.toUpperCase()} · ${sideLabel(activeSide)}`;
  dom.abilityName.textContent = selectedAgent.ability.toUpperCase();
  dom.attackScore.textContent = roundWins.attack;
  dom.defendScore.textContent = roundWins.defend;
  dom.attackScore.parentElement.querySelector("span").textContent = `TR ${activeSide === "attack" ? "· VOCÊ" : ""}`;
  dom.defendScore.parentElement.querySelector("span:last-child").textContent = `CT ${activeSide === "defend" ? "· VOCÊ" : ""}`;
}

function startMatch() {
  if (!playerNickname) {
    dom.profileGate.classList.add("is-open");
    dom.profileInput.focus();
    return;
  }
  if (!worldReady) buildWorld(selectedMap);
  roundWins = { attack: 0, defend: 0 };
  roundNumber = 1;
  kills = 0;
  economyWallet = createWallet();
  lossStreak = 0;
  roundWasPlanted = false;
  const sidearm = WEAPONS.find((weapon) => weapon.id === "sidearm-pistol") ?? WEAPONS[0];
  economyWallet = buyItem(economyWallet, sidearm).wallet;
  equipWeapon(sidearm);
  updateWalletHud();
  matchActive = true;
  paused = false;
  roundEnded = false;
  if (menuParticles) menuParticles.visible = false;
  dom.lobby.classList.add("hidden");
  dom.hud.classList.remove("hidden");
  document.getElementById("ability-hud").classList.remove("hidden");
  if (window.matchMedia("(pointer: coarse)").matches) {
    dom.touchControls.classList.remove("hidden");
  } else if (dom.world.requestPointerLock) {
    dom.world.requestPointerLock();
  }
  startRound();
}

function buildRoster() {
  const selected = selectedAgent;
  const remaining = AGENTS.filter((agent) => agent.id !== selected.id);
  for (let index = remaining.length - 1; index > 0; index--) {
    const next = Math.floor(Math.random() * (index + 1));
    [remaining[index], remaining[next]] = [remaining[next], remaining[index]];
  }
  const chosen = [{ agent: selected, isPlayer: true, team: "ally" }];
  for (const agent of remaining.slice(0, 4)) chosen.push({ agent, isPlayer: false, team: "ally" });
  for (const agent of remaining.slice(4, 9)) chosen.push({ agent, isPlayer: false, team: "enemy" });
  matchRoster = chosen;
}

function startRound() {
  if (roundNumber > 12 || roundWins.attack >= 6 || roundWins.defend >= 6) {
    endMatch();
    return;
  }
  activeSide = roundNumber <= 6 ? preferredSide : (preferredSide === "attack" ? "defend" : "attack");
  if (roundNumber === 7) {
    economyWallet = resetEconomy();
    const sidearm = WEAPONS.find((weapon) => weapon.id === "sidearm-pistol");
    if (sidearm) economyWallet = buyItem(economyWallet, sidearm).wallet;
    lossStreak = 0;
    equipWeapon(sidearm ?? WEAPONS[0]);
    updateWalletHud();
    showToast("TROCA DE LADOS · ECONOMIA REINICIADA");
  }
  buildRoster();
  resetAgentsForRound();
  if (!economyWallet.inventory.some((item) => item.id === "sidearm-pistol")) {
    const sidearm = WEAPONS.find((weapon) => weapon.id === "sidearm-pistol");
    if (sidearm) economyWallet = buyItem(economyWallet, sidearm).wallet;
  }
  playerHealth = 100;
  playerArmor = 50;
  ammo = selectedWeapon.magazine;
  reserveAmmo = selectedWeapon.reserve;
  ammo = selectedWeapon.magazine;
  reserveAmmo = selectedWeapon.reserve;
  isReloading = false;
  reloadTimer = 0;
  interactionProgress = 0;
  interactionHeld = false;
  roundSeconds = roundNumber === 1 || roundNumber === 7 ? 30 : 20;
  spikeSeconds = 40;
  roundWasPlanted = false;
  spikeCarrier.isSpikeCarrier = true;
  fireCooldown = .8;
  abilityCooldown = 2;
  phase = "buy";
  roundEnded = false;
  roundEndQueued = false;
  nextRoundTimer = 0;
  gameElapsed = 0;
  camera.position.set(activeSide === "attack" ? -20 : 20, 1.68, 0);
  camera.rotation.set(0, activeSide === "attack" ? -Math.PI / 2 : Math.PI / 2, 0);
  look.set(camera.rotation.y, 0);
  if (playerWeapon) playerWeapon.visible = true;
  dom.roundClock.textContent = String(roundSeconds).padStart(2, "0");
  dom.roundPhase.textContent = "FASE DE COMPRA";
  dom.buyClock.textContent = String(roundSeconds).padStart(2, "0");
  dom.buyModal.classList.add("hidden");
  buyMenuOpen = false;
  dom.hud.classList.remove("hidden");
  document.getElementById("ability-hud").classList.remove("hidden");
  dom.roundModal.classList.add("hidden");
  setMessage(`ROUND ${roundNumber}`, 1.7);
  updateHealthHud();
  renderBuyItems();
  updateTeamsHud();
  updateObjectiveHud();
  document.getElementById("ability-cooldown").textContent = "PRONTA";
  if (window.matchMedia("(pointer: coarse)").matches) dom.touchControls.classList.remove("hidden");
  else dom.world.requestPointerLock?.();
}

function updateHealthHud() {
  dom.healthValue.textContent = Math.max(0, Math.ceil(playerHealth));
  dom.healthFill.style.width = `${clamp(playerHealth, 0, 100)}%`;
  dom.armorValue.textContent = Math.max(0, Math.ceil(playerArmor));
  dom.ammoValue.textContent = isReloading ? "…" : String(ammo).padStart(2, "0");
  dom.ammoReserve.textContent = reserveAmmo;
}

function updateObjectiveHud() {
  const carrier = agentsInWorld.find((actor) => actor.isSpikeCarrier && actor.alive);
  if (phase === "planted") {
    dom.objectiveStatus.textContent = `SPIKE PLANTADA · ${Math.ceil(spikeSeconds)}S`;
    dom.objectiveMarker.textContent = `◈ SPIKE ${Math.ceil(spikeSeconds)}S`;
    dom.bottomObjective.classList.add("planted");
    return;
  }
  dom.bottomObjective.classList.remove("planted");
  if (carrier?.isPlayer && phase === "live") {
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

function getClosestSite(position) {
  const entries = Object.entries(sitePositions).sort((a, b) => flatDistance(position, a[1]) - flatDistance(position, b[1]));
  return entries[0];
}

function nearestLivingEnemy(actor) {
  let nearest = null;
  let distance = Infinity;
  for (const candidate of agentsInWorld) {
    if (!candidate.alive || candidate.side === actor.side || candidate === actor) continue;
    const candidateDistance = flatDistance(actor.mesh.position, candidate.mesh.position);
    if (candidateDistance < distance) {
      nearest = candidate;
      distance = candidateDistance;
    }
  }
  return { target: nearest, distance };
}

function clearShot(from, to) {
  const direction = new THREE.Vector3().subVectors(to, from);
  const distance = direction.length();
  direction.normalize();
  raycaster.set(from, direction);
  raycaster.far = distance;
  const hits = raycaster.intersectObjects(blockers, false);
  return hits.length === 0 || hits[0].distance > distance - .45;
}

function fireAt(actor, target, damage = 15) {
  if (!actor.alive || !target.alive) return;
  const origin = actor.isPlayer ? camera.position.clone() : actor.mesh.position.clone().add(new THREE.Vector3(0, 1.55, 0));
  const aim = target.mesh.position.clone().add(new THREE.Vector3(0, 1.25, 0));
  const direction = aim.sub(origin);
  const distance = direction.length();
  if (distance > 39 || distance < .5 || !clearShot(origin, aim)) return;
  direction.normalize();
  if (actor.isPlayer) {
    raycaster.set(origin, direction);
    raycaster.far = 44;
    const meshes = agentsInWorld.filter((item) => item.alive && item.side !== actor.side && item !== actor).map((item) => item.mesh);
    const intersection = raycaster.intersectObjects(meshes, true).find((hit) => hit.object.parent?.userData.agent || hit.object.parent?.parent?.userData.agent || hit.object.userData.agent || hit.object.parent?.parent?.parent?.userData.agent);
    if (!intersection) {
      makeTracer(origin, origin.clone().add(direction.multiplyScalar(38)), selectedAgent.color, .16);
      return;
    }
    let current = intersection.object;
    while (current && !current.userData.agent) current = current.parent;
    const hitActor = agentsInWorld.find((item) => item.mesh === current);
    if (hitActor) {
      applyDamage(hitActor, damage, actor);
      makeTracer(origin, intersection.point, selectedAgent.color, .19);
      dom.crosshair.style.transform = "translate(-50%,-50%) scale(1.45)";
      setTimeout(() => { dom.crosshair.style.transform = "translate(-50%,-50%) scale(1)"; }, 80);
    }
  } else {
    const accuracy = clamp(.92 - distance * .017, .3, .78);
    if (Math.random() < accuracy) applyDamage(target, damage * random(.7, 1.15), actor);
    makeTracer(origin, aim, actor.agent.color, .11);
    audio.sfx("shot-rifle", { position: actor.mesh.position, intensity: .8 });
  }
}

function makeTracer(start, end, color, duration = .15) {
  vfx.tracer(start, end, color, duration);
}

function createEffect(position, color, radius = 1.1, duration = .5) {
  vfx.ring(position, color, radius, duration);
}

function applyDamage(target, amount, source) {
  if (!target.alive) return;
  let remaining = amount;
  if (target.armor > 0) {
    const absorbed = Math.min(target.armor, remaining * .48);
    target.armor -= absorbed;
    remaining -= absorbed;
  }
  target.hp -= remaining;
  if (target.isPlayer) {
    audio.sfx("hurt");
    postfx.kick("damage", Math.min(1, amount / 40));
  } else if (source?.isPlayer) {
    audio.sfx("hit");
    postfx.kick("hit", .5);
  }
  if (target.isPlayer) {
    playerHealth = target.hp;
    playerArmor = target.armor;
    updateHealthHud();
  }
  if (target.hp <= 0) {
    target.hp = 0;
    target.alive = false;
    target.mesh.visible = false;
    target.respawn = 0;
    vfx.death(target.mesh.position.clone().setY(1), target.agent.color);
    audio.sfx(source?.isPlayer ? "kill" : "death", { position: target.mesh.position });
    if (target.isPlayer) {
      if (playerWeapon) playerWeapon.visible = false;
      economyWallet = applyDeath(economyWallet, false);
      const sidearm = WEAPONS.find((weapon) => weapon.id === "sidearm-pistol");
      if (sidearm) equipWeapon(sidearm);
      updateWalletHud();
      setMessage("VOCÊ FOI ELIMINADO", 1.3);
    }
    if (source?.isPlayer) {
      kills++;
      economyWallet = awardKill(economyWallet, selectedWeapon.class);
      updateWalletHud();
      addKillFeed(source.agent.name, target.agent.name, true);
    } else if (source) addKillFeed(source.agent.name, target.agent.name, false);
    updateTeamsHud();
    updateObjectiveHud();
  }
}

function addKillFeed(killer, target, isPlayerKill) {
  const row = document.createElement("div");
  row.className = "kill-entry";
  row.innerHTML = `<strong>${escapeHtml(killer)}</strong><span class="kill-separator">×</span>${escapeHtml(target)}${isPlayerKill ? " · VOCÊ" : ""}`;
  dom.killFeed.prepend(row);
  while (dom.killFeed.children.length > 4) dom.killFeed.lastElementChild.remove();
  setTimeout(() => row.remove(), 4600);
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[character]);
}

function shootPlayer() {
  if (!matchActive || paused || !playerActor?.alive || phase !== "live" || fireCooldown > 0 || isReloading) return;
  if (selectedWeapon.slot === "melee") {
    performKnifeAttack(false);
    return;
  }
  if (ammo <= 0) {
    showToast("SEM MUNIÇÃO · PRESSIONE R PARA RECARREGAR");
    fireCooldown = .35;
    return;
  }
  ammo--;
  fireCooldown = selectedWeapon.interval;
  audio.sfx(`shot-${({ rifle: "rifle", sniper: "sniper", shotgun: "shotgun", smg: "smg", heavy: "heavy" })[selectedWeapon.class] ?? "pistol"}`);
  raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
  raycaster.far = 44;
  const enemyMeshes = agentsInWorld.filter((actor) => actor.alive && actor.side !== activeSide).map((actor) => actor.mesh);
  const hit = raycaster.intersectObjects([...blockers, ...enemyMeshes], true)[0];
  let hitActor = null;
  let hitPoint = camera.position.clone().addScaledVector(raycaster.ray.direction, 38);
  if (hit) {
    hitPoint = hit.point.clone();
    let current = hit.object;
    while (current && !current.userData.agent) current = current.parent;
    hitActor = agentsInWorld.find((actor) => actor.mesh === current);
  }
  if (hitActor) {
    const localHit = hitActor.mesh.worldToLocal(hit.point.clone());
    const region = localHit.y > 1.58 ? "head" : localHit.y < .62 ? "legs" : "body";
    const baseDamage = selectedWeapon.regionDamage?.[region] ?? selectedWeapon.damage;
    const falloff = clamp(1 - Math.max(0, hit.distance - 12) / Math.max(1, selectedWeapon.range) * .42, .58, 1);
    applyDamage(hitActor, baseDamage * falloff, playerActor);
  }
  makeTracer(camera.position.clone(), hitPoint, selectedAgent.color, .11);
  vfx.muzzleFlash(camera.position.clone().addScaledVector(raycaster.ray.direction, .9), raycaster.ray.direction.clone(), selectedAgent.color);
  if (hit) vfx.impact(hitPoint, raycaster.ray.direction.clone().negate(), hitActor ? selectedAgent.color : 0xcccccc);
  if (hitActor) {
    dom.crosshair.style.transform = "translate(-50%,-50%) scale(1.45)";
    setTimeout(() => { dom.crosshair.style.transform = "translate(-50%,-50%) scale(1)"; }, 80);
  }
  playerWeapon.position.y = playerWeapon.userData.baseY - .035;
  setTimeout(() => { playerWeapon.position.y = playerWeapon.userData.baseY; }, 70);
  updateHealthHud();
}

function performKnifeAttack(heavy) {
  if (!matchActive || paused || !playerActor?.alive || phase !== "live" || fireCooldown > 0) return;
  fireCooldown = KNIFE.interval * (heavy ? 1.75 : 1);
  const direction = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  raycaster.set(camera.position, direction);
  raycaster.far = KNIFE.range + (heavy ? .35 : 0);
  const opponents = agentsInWorld.filter((actor) => actor.alive && actor.side !== activeSide);
  const hit = raycaster.intersectObjects(opponents.map((actor) => actor.mesh), true).find((intersection) => intersection.distance <= raycaster.far);
  if (hit) {
    let current = hit.object;
    while (current && !current.userData.agent) current = current.parent;
    const target = opponents.find((actor) => actor.mesh === current);
    if (target) {
      const targetForward = new THREE.Vector3(0, 0, 1).applyQuaternion(target.mesh.quaternion);
      const directionToPlayer = playerActor.mesh.position.clone().sub(target.mesh.position).normalize();
      const backstab = targetForward.dot(directionToPlayer) < -.45;
      const damage = backstab ? 220 : heavy ? 86 : KNIFE.damage;
      applyDamage(target, damage, playerActor);
      createEffect(hit.point, backstab ? 0xef704a : 0xc0d0cc, .35, .2);
      dom.crosshair.style.transform = "translate(-50%,-50%) scale(1.45)";
      setTimeout(() => { dom.crosshair.style.transform = "translate(-50%,-50%) scale(1)"; }, 90);
    }
  }
  if (playerWeapon) {
    playerWeapon.rotation.x = heavy ? -.7 : -.42;
    setTimeout(() => { if (playerWeapon) playerWeapon.rotation.x = 0; }, heavy ? 220 : 140);
  }
}

function reload() {
  if (isReloading || ammo === selectedWeapon.magazine || reserveAmmo <= 0 || phase !== "live" || !playerActor?.alive) return;
  isReloading = true;
  reloadTimer = 1.45;
  showToast("RECARREGANDO...");
  audio.sfx("reload");
  updateHealthHud();
}

function useAbility(actor = playerActor) {
  if (!matchActive || paused || !actor?.alive || phase !== "live") return;
  if (!actor.isPlayer) return;
  if (abilityCooldown > 0) {
    showToast(`HABILIDADE RECARREGANDO · ${Math.ceil(abilityCooldown)}S`);
    return;
  }
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  const enemies = agentsInWorld.filter((candidate) => candidate.alive && candidate.side !== actor.side);
  const origin = camera.position.clone();
  abilityCooldown = selectedAgent.kind === "slow" ? 18 : 15;
  audio.sfx(`ability-${selectedAgent.kind}`);
  postfx.kick("ability", .8);
  vfx.abilityEffect(selectedAgent.kind, actor.mesh.position.clone(), forward.clone().setY(0).normalize(), selectedAgent.color, { radius: 2, range: 12 });

  if (selectedAgent.kind === "dash") {
    const start = actor.mesh.position.clone();
    const destination = start.clone().addScaledVector(forward, 8.5);
    destination.y = 0;
    resolveMove(destination);
    camera.position.x = actor.mesh.position.x;
    camera.position.z = actor.mesh.position.z;
    const end = camera.position.clone().addScaledVector(forward, 5);
    makeTracer(origin, end, selectedAgent.color, .28);
    createEffect(actor.mesh.position.clone(), selectedAgent.color, 1.2, .38);
    actor.mesh.position.copy(camera.position).setY(0);
    showToast(`${selectedAgent.ability.toUpperCase()} · AVANÇO`);
  } else if (selectedAgent.kind === "slow") {
    createEffect(actor.mesh.position.clone(), selectedAgent.color, 1.1, .65);
    for (const enemy of enemies) {
      if (flatDistance(actor.mesh.position, enemy.mesh.position) < 10 && clearShot(origin, enemy.mesh.position.clone().add(new THREE.Vector3(0, 1, 0)))) {
        enemy.slowedUntil = gameElapsed + 4;
        createEffect(enemy.mesh.position.clone(), selectedAgent.color, .6, .4);
      }
    }
    showToast(`${selectedAgent.ability.toUpperCase()} · ZONA DE CONTROLE`);
  } else if (selectedAgent.kind === "heal") {
    actor.hp = Math.min(100, actor.hp + 36);
    playerHealth = actor.hp;
    for (const ally of agentsInWorld.filter((candidate) => candidate.side === actor.side && candidate.alive && candidate !== actor && flatDistance(actor.mesh.position, candidate.mesh.position) < 6)) ally.hp = Math.min(100, ally.hp + 18);
    updateHealthHud();
    createEffect(actor.mesh.position.clone(), selectedAgent.color, 1.4, .72);
    showToast(`${selectedAgent.ability.toUpperCase()} · VIDA RECUPERADA`);
  } else if (selectedAgent.kind === "slash" || selectedAgent.kind === "spin") {
    const close = enemies.filter((enemy) => flatDistance(actor.mesh.position, enemy.mesh.position) < (selectedAgent.kind === "spin" ? 7.5 : 15));
    for (const enemy of close) {
      if (selectedAgent.kind === "spin" || Math.abs(angleDifference(Math.atan2(enemy.mesh.position.x - actor.mesh.position.x, enemy.mesh.position.z - actor.mesh.position.z), Math.atan2(forward.x, forward.z))) < .48) {
        applyDamage(enemy, selectedAgent.kind === "spin" ? 51 : 45, actor);
      }
    }
    resolveMove(actor.mesh.position.clone().addScaledVector(forward, 3.8));
    actor.mesh.position.copy(camera.position).setY(0);
    createEffect(actor.mesh.position.clone(), selectedAgent.color, selectedAgent.kind === "spin" ? 3 : 1.8, .55);
    makeTracer(origin, origin.clone().addScaledVector(forward, 16), selectedAgent.color, .22);
    showToast(`${selectedAgent.ability.toUpperCase()} · CORTE`);
  } else if (selectedAgent.kind === "beam") {
    const target = enemies.filter((enemy) => {
      const toTarget = enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.3, 0)).sub(origin).normalize();
      return toTarget.dot(forward) > .86 && flatDistance(actor.mesh.position, enemy.mesh.position) < 31 && clearShot(origin, enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.3, 0)));
    }).sort((a, b) => flatDistance(actor.mesh.position, a.mesh.position) - flatDistance(actor.mesh.position, b.mesh.position))[0];
    const endpoint = target ? target.mesh.position.clone().add(new THREE.Vector3(0, 1.25, 0)) : origin.clone().addScaledVector(forward, 28);
    makeTracer(origin, endpoint, selectedAgent.color, .38);
    if (target) applyDamage(target, 60, actor);
    showToast(`${selectedAgent.ability.toUpperCase()} · IMPACTO`);
  }
  document.getElementById("ability-cooldown").textContent = `${Math.ceil(abilityCooldown)}S`;
}

function angleDifference(a, b) {
  let difference = a - b;
  while (difference < -Math.PI) difference += Math.PI * 2;
  while (difference > Math.PI) difference -= Math.PI * 2;
  return difference;
}

function resolveMove(position) {
  const half = .48;
  position.x = clamp(position.x, -arenaBounds, arenaBounds);
  position.z = clamp(position.z, -arenaBounds, arenaBounds);
  for (const object of colliders) {
    if (!object.geometry?.parameters || !object.position) continue;
    if (object.rotation.y !== 0) continue;
    const width = object.geometry.parameters.width;
    const depth = object.geometry.parameters.depth;
    const height = object.geometry.parameters.height;
    if (!width || !depth || !height || object === scene.children[0]) continue;
    const minX = object.position.x - width / 2 - half;
    const maxX = object.position.x + width / 2 + half;
    const minZ = object.position.z - depth / 2 - half;
    const maxZ = object.position.z + depth / 2 + half;
    if (position.x > minX && position.x < maxX && position.z > minZ && position.z < maxZ) {
      const overlapX = Math.min(position.x - minX, maxX - position.x);
      const overlapZ = Math.min(position.z - minZ, maxZ - position.z);
      if (overlapX < overlapZ) position.x += position.x > object.position.x ? overlapX : -overlapX;
      else position.z += position.z > object.position.z ? overlapZ : -overlapZ;
    }
  }
  return position;
}

function useBotAbility(actor, target) {
  actor.nextAbility = gameElapsed + random(13, 19);
  const enemies = agentsInWorld.filter((candidate) => candidate.alive && candidate.side !== actor.side);
  const nearby = enemies.filter((candidate) => flatDistance(actor.mesh.position, candidate.mesh.position) < 6.5);

  if (actor.agent.kind === "heal") {
    const allies = agentsInWorld.filter((candidate) => candidate.side === actor.side && candidate.alive && candidate.hp < 72);
    if (allies.length) {
      for (const ally of allies) ally.hp = Math.min(100, ally.hp + 25);
      createEffect(actor.mesh.position.clone(), actor.agent.color, 1.2, .55);
    }
  } else if (actor.agent.kind === "dash") {
    actor.dashUntil = gameElapsed + 1.8;
    const direction = new THREE.Vector3(target.mesh.position.x - actor.mesh.position.x, 0, target.mesh.position.z - actor.mesh.position.z).normalize();
    const destination = actor.mesh.position.clone().addScaledVector(direction, 2.2);
    resolveMove(destination);
    actor.mesh.position.copy(destination);
    createEffect(destination.clone(), actor.agent.color, .7, .38);
  } else if (actor.agent.kind === "slow") {
    for (const enemy of enemies) {
      if (flatDistance(actor.mesh.position, enemy.mesh.position) < 10 && clearShot(actor.mesh.position.clone().add(new THREE.Vector3(0, 1.5, 0)), enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.3, 0)))) {
        enemy.slowedUntil = gameElapsed + 3.5;
        createEffect(enemy.mesh.position.clone(), actor.agent.color, .55, .38);
      }
    }
  } else if (actor.agent.kind === "spin") {
    for (const enemy of nearby) applyDamage(enemy, 28, actor);
    createEffect(actor.mesh.position.clone(), actor.agent.color, 2.2, .48);
  } else if (actor.agent.kind === "slash") {
    if (flatDistance(actor.mesh.position, target.mesh.position) < 8 && clearShot(actor.mesh.position.clone().add(new THREE.Vector3(0, 1.45, 0)), target.mesh.position.clone().add(new THREE.Vector3(0, 1.3, 0)))) {
      applyDamage(target, 35, actor);
      createEffect(target.mesh.position.clone(), actor.agent.color, .85, .42);
    }
  } else if (actor.agent.kind === "beam" && flatDistance(actor.mesh.position, target.mesh.position) < 30 && clearShot(actor.mesh.position.clone().add(new THREE.Vector3(0, 1.5, 0)), target.mesh.position.clone().add(new THREE.Vector3(0, 1.3, 0)))) {
    applyDamage(target, 32, actor);
    makeTracer(actor.mesh.position.clone().add(new THREE.Vector3(0, 1.5, 0)), target.mesh.position.clone().add(new THREE.Vector3(0, 1.3, 0)), actor.agent.color, .22);
  }
}

function updateBots(delta) {
  for (const actor of agentsInWorld) {
    if (!actor.alive || actor.isPlayer || phase === "buy" || phase === "preparation" || phase === "post") continue;
    const { target: enemy, distance } = nearestLivingEnemy(actor);
    const position = actor.mesh.position;
    const directionToEnemy = enemy ? new THREE.Vector3(enemy.mesh.position.x - position.x, 0, enemy.mesh.position.z - position.z) : new THREE.Vector3();
    if (enemy && directionToEnemy.lengthSq() > .01) actor.mesh.rotation.y = Math.atan2(directionToEnemy.x, directionToEnemy.z);

    const attackerCarrier = spikeCarrier?.alive ? spikeCarrier : null;
    let desired;
    if (actor.side === "attack") {
      if (actor.isSpikeCarrier && phase !== "planted") desired = getClosestSite(position)[1];
      else if (attackerCarrier && attackerCarrier !== actor && phase !== "planted") desired = attackerCarrier.mesh.position;
      else desired = sitePositions[actor.guardSite];
    } else if (phase === "planted" && spikeMesh) desired = spikeMesh.position;
    else if (attackerCarrier) desired = attackerCarrier.mesh.position;
    else desired = sitePositions[actor.guardSite];

    const canEngage = enemy && distance < 20 && distance > 3 && (distance < 9 || clearShot(position.clone().add(new THREE.Vector3(0, 1.5, 0)), enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.35, 0))));
    if (!canEngage) {
      const dx = desired.x - position.x;
      const dz = desired.z - position.z;
      const length = Math.hypot(dx, dz);
      const stopDistance = actor.isSpikeCarrier && phase !== "planted" ? 1.75 : 5.1;
      if (length > stopDistance) {
        let speed = actor.agent.kind === "dash" ? 3.35 : 2.7;
        if (gameElapsed < actor.slowedUntil) speed *= .43;
        if (gameElapsed < actor.dashUntil) speed *= 1.7;
        const step = Math.min(length - stopDistance, speed * delta);
        position.add(new THREE.Vector3(dx / length * step, 0, dz / length * step));
        resolveMove(position);
        actor.mesh.rotation.y = Math.atan2(dx, dz);
        actor.step += delta * speed * 5;
        actor.mesh.position.y = Math.abs(Math.sin(actor.step)) * .045;
      }
    }

    if (enemy && distance < 23 && distance > 1.1 && gameElapsed >= actor.nextShot && clearShot(position.clone().add(new THREE.Vector3(0, 1.55, 0)), enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.35, 0)))) {
      actor.nextShot = gameElapsed + random(.47, 1.02);
      fireAt(actor, enemy, actor.agent.kind === "beam" ? 17 : 13);
      actor.mesh.rotation.y = Math.atan2(enemy.mesh.position.x - position.x, enemy.mesh.position.z - position.z);
    }

    if (enemy && distance < 25 && gameElapsed >= actor.nextAbility) useBotAbility(actor, enemy);

    if (actor.side === "attack" && actor.isSpikeCarrier && phase === "live" && getClosestSite(position)[0] && flatDistance(position, getClosestSite(position)[1]) < 2.2) {
      actor.plantProgress = (actor.plantProgress ?? 0) + delta;
      if (actor.plantProgress >= 3.4) plantSpike(actor, getClosestSite(position)[0]);
    } else actor.plantProgress = 0;

    if (actor.side === "defend" && phase === "planted" && spikeMesh && flatDistance(position, spikeMesh.position) < 2.4) {
      actor.defuseProgress = (actor.defuseProgress ?? 0) + delta;
      if (actor.defuseProgress > 3.4) finishRound("defend", "OS CTs DESARMARAM A SPIKE");
    } else actor.defuseProgress = 0;
  }
}

function updateMovement(delta) {
  if (!playerActor?.alive || phase === "buy" || phase === "preparation" || phase === "post") return;
  let x = Number(keys.has("d") || keys.has("arrowright")) - Number(keys.has("a") || keys.has("arrowleft"));
  let z = Number(keys.has("s") || keys.has("arrowdown")) - Number(keys.has("w") || keys.has("arrowup"));
  x += movementVector.x;
  z += movementVector.y;
  const length = Math.hypot(x, z);
  if (length > 1) { x /= length; z /= length; }
  const running = keys.has("shift");
  const speed = (running ? 8.1 : 5.7) * (selectedWeapon.mobility ?? 1);
  const movement = new THREE.Vector3(x, 0, z).multiplyScalar(speed * delta);
  movement.applyAxisAngle(new THREE.Vector3(0, 1, 0), camera.rotation.y);
  const current = new THREE.Vector3(camera.position.x, 0, camera.position.z);
  current.add(movement);
  resolveMove(current);
  camera.position.x = current.x;
  camera.position.z = current.z;
  playerActor.mesh.position.set(current.x, 0, current.z);
  playerActor.mesh.rotation.y = camera.rotation.y;
  playerActor.step += length * delta * 16;
  playerWeapon.position.y = playerWeapon.userData.baseY + Math.sin(playerActor.step) * length * .012;
}

function updatePlayerInteraction(delta) {
  const shouldShow = playerActor?.alive && phase !== "preparation" && phase !== "post";
  if (!shouldShow) {
    dom.interaction.classList.remove("visible");
    interactionProgress = 0;
    return;
  }
  let nearbyText = "";
  let progressRequired = 3;
  let active = false;
  if (phase === "live" && activeSide === "attack" && playerActor.isSpikeCarrier) {
    const [siteName, position] = getClosestSite(playerActor.mesh.position);
    if (flatDistance(playerActor.mesh.position, position) < 3.5) {
      nearbyText = `PLANTAR SPIKE NO SITE ${siteName}`;
      active = interactionHeld;
      progressRequired = 3;
      dom.interaction.classList.add("visible");
    }
  } else if (phase === "planted" && activeSide === "defend" && spikeMesh && flatDistance(playerActor.mesh.position, spikeMesh.position) < 3.5) {
    nearbyText = "DESARMAR A SPIKE";
    active = interactionHeld;
    progressRequired = 4;
    dom.interaction.classList.add("visible");
  } else dom.interaction.classList.remove("visible");

  if (!nearbyText) {
    interactionProgress = 0;
    return;
  }
  dom.interactionText.textContent = nearbyText;
  if (active) interactionProgress += delta;
  else interactionProgress = Math.max(0, interactionProgress - delta * 1.5);
  const percent = Math.round(clamp(interactionProgress / progressRequired, 0, 1) * 100);
  dom.interactionPercent.textContent = `${percent}%`;
  dom.interactionFill.style.width = `${percent}%`;
  if (interactionProgress >= progressRequired) {
    if (phase === "live") {
      const [siteName] = getClosestSite(playerActor.mesh.position);
      plantSpike(playerActor, siteName);
    } else {
      economyWallet = awardObjective(economyWallet, "defuse");
      updateWalletHud();
      audio.sfx("spike-defuse");
      finishRound("defend", "SPIKE DESARMADA · ROUND DOS CTs");
    }
  }
}

function plantSpike(carrier, siteName) {
  if (phase !== "live") return;
  phase = "planted";
  roundWasPlanted = true;
  if (carrier.isPlayer) {
    economyWallet = awardObjective(economyWallet, "plant");
    updateWalletHud();
  }
  interactionProgress = 0;
  interactionHeld = false;
  spikeSeconds = 40;
  spikeMesh = new THREE.Group();
  spikeMesh.position.copy(sitePositions[siteName]);
  const core = new THREE.Mesh(new THREE.BoxGeometry(.28, .34, .28), createMaterial(0xed704a, .42, .45));
  core.position.y = .32;
  core.castShadow = true;
  spikeMesh.add(core);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .3, 6), createMaterial(0xcbd6bb, .35, .6));
  antenna.position.set(0, .62, 0);
  spikeMesh.add(antenna);
  const light = new THREE.PointLight(0xff6749, 1.5, 6);
  light.position.y = .65;
  spikeMesh.add(light);
  scene.add(spikeMesh);
  carrier.isSpikeCarrier = false;
  createEffect(spikeMesh.position.clone(), 0xff704a, 1.3, .8);
  setMessage("SPIKE PLANTADA", 2);
  audio.sfx("spike-plant");
  audio.music("tension");
  showToast(`SITE ${siteName} · DEFENDA O OBJETIVO`);
  updateObjectiveHud();
}

function updateRound(delta) {
  if (phase === "buy") {
    dom.roundClock.textContent = String(Math.max(0, Math.ceil(roundSeconds))).padStart(2, "0");
    dom.roundPhase.textContent = "FASE DE COMPRA";
    dom.buyClock.textContent = String(Math.max(0, Math.ceil(roundSeconds))).padStart(2, "0");
  } else if (phase === "preparation") {
    roundSeconds -= delta;
    const countdown = Math.ceil(roundSeconds);
    dom.roundClock.textContent = String(Math.max(countdown, 0)).padStart(2, "0");
    if (roundSeconds <= 0) {
      phase = "live";
      roundSeconds = 95;
      dom.roundPhase.textContent = "ROUND EM ANDAMENTO";
      setMessage("COMBATE", 1.1);
      if (spikeCarrier) spikeCarrier.isSpikeCarrier = true;
    }
    return;
  }
  if (phase === "post") {
    nextRoundTimer -= delta;
    if (nextRoundTimer <= 0 && !roundEnded) {
      roundEnded = true;
      if (roundWins.attack >= 6 || roundWins.defend >= 6) endMatch();
      else {
        roundNumber++;
        startRound();
      }
    }
    return;
  }
  if (phase === "live") {
    roundSeconds -= delta;
    if (roundSeconds <= 0) {
      if (activeSide === "defend") finishRound("defend", "TEMPO ESGOTADO · CTs DEFENDERAM");
      else finishRound("defend", "TEMPO ESGOTADO · SPIKE NÃO PLANTADA");
    }
    const attackers = agentsInWorld.filter((actor) => actor.side === "attack" && actor.alive).length;
    if (attackers === 0) finishRound("defend", "EQUIPE TR ELIMINADA");
    else {
      const defenders = agentsInWorld.filter((actor) => actor.side === "defend" && actor.alive).length;
      if (defenders === 0 && !spikeCarrier?.alive) finishRound("attack", "SPIKE GARANTIDA · CTs ELIMINADOS");
      else if (defenders === 0 && activeSide === "attack" && !spikeCarrier?.alive) finishRound("attack", "EQUIPE CT ELIMINADA");
    }
  } else if (phase === "planted") {
    spikeSeconds -= delta;
    if (Math.floor(spikeSeconds) !== Math.floor(spikeSeconds + delta)) updateObjectiveHud();
    if (spikeSeconds <= 0) finishRound("attack", "SPIKE DETONADA · VITÓRIA TR");
    const defenders = agentsInWorld.filter((actor) => actor.side === "defend" && actor.alive).length;
    if (defenders === 0) finishRound("attack", "SPIKE ARMADA · CTs ELIMINADOS");
  }
}

function finishRound(winner, reason) {
  if (phase === "post" || !matchActive) return;
  phase = "post";
  roundEndQueued = true;
  roundWins[winner]++;
  const playerWonRound = winner === activeSide;
  const streakBeforeRound = lossStreak;
  lossStreak = playerWonRound ? 0 : lossStreak + 1;
  economyWallet = awardRound(economyWallet, { won: playerWonRound, lossStreak: streakBeforeRound, side: activeSide, planted: roundWasPlanted });
  economyWallet = applyDeath(economyWallet, Boolean(playerActor?.alive));
  updateWalletHud();
  dom.attackScore.textContent = roundWins.attack;
  dom.defendScore.textContent = roundWins.defend;
  nextRoundTimer = 5;
  audio.sfx(playerWonRound ? "round-win" : "round-lose");
  audio.music("match");
  interactionHeld = false;
  dom.interaction.classList.remove("visible");
  dom.roundTitle.textContent = winner === activeSide ? "ROUND VENCIDO" : "ROUND PERDIDO";
  dom.roundKicker.textContent = `${sideLabel(winner)} VENCEU · ROUND ${roundNumber}`;
  dom.roundDescription.textContent = `${reason} · PLACAR ${roundWins.attack} — ${roundWins.defend}`;
  dom.roundCountdown.textContent = "PRÓXIMO ROUND EM 5";
  dom.roundModal.classList.remove("hidden");
  dom.roundModal.querySelector(".modal-card").classList.toggle("is-victory", winner === activeSide);
  if (document.pointerLockElement) document.exitPointerLock();
  if (roundWins.attack >= 6 || roundWins.defend >= 6) {
    dom.roundCountdown.textContent = "PARTIDA ENCERRADA";
    dom.nextRoundButton.classList.remove("hidden");
    dom.nextRoundButton.querySelector("span").textContent = "VER RESULTADO";
    nextRoundTimer = 8;
  } else dom.nextRoundButton.classList.add("hidden");
}

function endMatch() {
  matchActive = false;
  paused = true;
  const playerWon = roundWins[activeSide] >= 6;
  profileStats.kills += kills;
  profileStats.wins += Number(playerWon);
  profileStats.matches++;
  profileStats.rounds += roundWins.attack + roundWins.defend;
  profileStats.lastMatch = `${selectedMap.name} · ${roundWins.attack} TR — ${roundWins.defend} CT · ${new Date().toLocaleDateString("pt-BR")}`;
  profileStats.modeRecords ??= {};
  const modeRecord = profileStats.modeRecords[selectedMode.id] ?? { wins: 0, matches: 0 };
  modeRecord.matches++;
  modeRecord.wins += Number(playerWon);
  profileStats.modeRecords[selectedMode.id] = modeRecord;
  try { localStorage.setItem("anime-strike-stats", JSON.stringify(profileStats)); } catch { /* Estatísticas seguem disponíveis nesta sessão. */ }
  renderProfile();
  renderModeCards();
  dom.roundKicker.textContent = "PARTIDA ENCERRADA";
  dom.roundTitle.textContent = playerWon ? "VITÓRIA TOTAL" : "FIM DE JOGO";
  dom.roundDescription.textContent = `${playerWon ? "Seu esquadrão venceu" : "O outro esquadrão venceu"} · Placar final ${roundWins.attack} TR — ${roundWins.defend} CT · ${kills} eliminações suas`;
  dom.roundCountdown.textContent = "";
  dom.nextRoundButton.classList.remove("hidden");
  dom.nextRoundButton.querySelector("span").textContent = "JOGAR NOVAMENTE";
  dom.roundModal.classList.remove("hidden");
  dom.touchControls.classList.add("hidden");
  if (document.pointerLockElement) document.exitPointerLock();
}

function setMessage(message, duration = 1.5) {
  dom.centerMessage.textContent = message;
  dom.centerMessage.classList.add("visible");
  setTimeout(() => dom.centerMessage.classList.remove("visible"), duration * 1000);
}

function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add("visible");
  toastTimer = 2;
}

function pauseGame() {
  if (!matchActive || paused) return;
  paused = true;
  buyMenuOpen = false;
  dom.buyModal.classList.add("hidden");
  interactionHeld = false;
  dom.pauseModal.classList.remove("hidden");
  if (document.pointerLockElement) document.exitPointerLock();
}

function resumeGame() {
  if (!matchActive) return;
  paused = false;
  dom.pauseModal.classList.add("hidden");
  if (!window.matchMedia("(pointer: coarse)").matches) dom.world.requestPointerLock?.();
}

function returnToLobby() {
  matchActive = false;
  paused = false;
  phase = "lobby";
  buyMenuOpen = false;
  dom.buyModal.classList.add("hidden");
  dom.pauseModal.classList.add("hidden");
  dom.roundModal.classList.add("hidden");
  dom.hud.classList.add("hidden");
  document.getElementById("ability-hud").classList.add("hidden");
  dom.touchControls.classList.add("hidden");
  dom.lobby.classList.remove("hidden");
  if (menuParticles) menuParticles.visible = true;
  dom.killFeed.innerHTML = "";
  if (document.pointerLockElement) document.exitPointerLock();
}

function resize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  applyGraphicsSettings();
}

function onKeyDown(event) {
  const key = event.key.toLowerCase();
  if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) event.preventDefault();
  keys.add(key);
  if (key === "b" && matchActive && !paused && phase === "buy" && !event.repeat) {
    setBuyMenu(!buyMenuOpen);
    return;
  }
  if (!matchActive || paused || event.repeat) return;
  if (["1", "2", "3", "4"].includes(key)) { selectWeaponSlot(Number(key)); return; }
  if (key === "z") { selectWeaponSlot(lastWeaponSlot); return; }
  if (key === "q") useAbility();
  if (key === "r") reload();
  if (key === "e") interactionHeld = true;
  if (key === "escape" && !document.pointerLockElement) pauseGame();
}

function onKeyUp(event) {
  keys.delete(event.key.toLowerCase());
  if (event.key.toLowerCase() === "e") interactionHeld = false;
}

function updateTouchLook(clientX, clientY) {
  if (!previousTouchLook) {
    previousTouchLook = { x: clientX, y: clientY };
    return;
  }
  const dx = clientX - previousTouchLook.x;
  const dy = clientY - previousTouchLook.y;
  const sensitivity = .004 * mouseSensitivity;
  look.x -= dx * sensitivity;
  look.y = clamp(look.y - dy * sensitivity, -1.18, 1.18);
  camera.rotation.set(look.y, look.x, 0);
  previousTouchLook = { x: clientX, y: clientY };
}

function bindInputs() {
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", () => { keys.clear(); interactionHeld = false; });
  document.addEventListener("pointerlockchange", () => {
    pointerLocked = document.pointerLockElement === dom.world;
    if (matchActive && phase !== "buy" && phase !== "post" && !pointerLocked && !paused && !window.matchMedia("(pointer: coarse)").matches) pauseGame();
  });
  document.addEventListener("mousemove", (event) => {
    if (!pointerLocked || paused) return;
    const sensitivity = .00205 * mouseSensitivity;
    look.x -= event.movementX * sensitivity;
    look.y = clamp(look.y - event.movementY * sensitivity, -1.18, 1.18);
    camera.rotation.set(look.y, look.x, 0);
  });
  dom.world.addEventListener("mousedown", (event) => {
    if (event.button === 2 && selectedWeapon.slot === "melee" && matchActive && !paused) {
      performKnifeAttack(true);
    } else if (event.button === 0 && matchActive && !paused) {
      fireHeld = true;
      shootPlayer();
    }
  });
  dom.world.addEventListener("contextmenu", (event) => event.preventDefault());
  dom.world.addEventListener("wheel", (event) => {
    if (!matchActive || paused) return;
    event.preventDefault();
    cycleWeapon(event.deltaY > 0 ? 1 : -1);
  }, { passive: false });
  window.addEventListener("mouseup", (event) => { if (event.button === 0) fireHeld = false; });
  dom.world.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || !matchActive || paused) return;
    lookTouchId = event.pointerId;
    previousTouchLook = { x: event.clientX, y: event.clientY };
    dom.world.setPointerCapture(event.pointerId);
  });
  dom.world.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" && event.pointerId === lookTouchId && matchActive && !paused) updateTouchLook(event.clientX, event.clientY);
  });
  dom.world.addEventListener("pointerup", (event) => {
    if (event.pointerId === lookTouchId) { lookTouchId = null; previousTouchLook = null; }
  });
  dom.pauseButton.addEventListener("click", pauseGame);
  dom.resumeButton.addEventListener("click", resumeGame);
  dom.menuButton.addEventListener("click", returnToLobby);
  dom.roundMenuButton.addEventListener("click", returnToLobby);
  dom.nextRoundButton.addEventListener("click", () => {
    if (!matchActive) {
      roundNumber = 1;
      roundWins = { attack: 0, defend: 0 };
      kills = 0;
      matchActive = true;
      paused = false;
      startRound();
    } else {
      roundEnded = true;
      nextRoundTimer = .1;
    }
  });
  dom.movePad.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    leftTouchId = event.pointerId;
    dom.movePad.setPointerCapture(event.pointerId);
    updateMovementPad(event);
  });
  dom.movePad.addEventListener("pointermove", (event) => { if (event.pointerId === leftTouchId) updateMovementPad(event); });
  dom.movePad.addEventListener("pointerup", resetMovementPad);
  dom.movePad.addEventListener("pointercancel", resetMovementPad);
  document.querySelectorAll(".touch-actions button").forEach((button) => {
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      if (button.dataset.action === "fire") { fireHeld = true; shootPlayer(); }
      if (button.dataset.action === "interact") interactionHeld = true;
      if (button.dataset.action === "skill") useAbility();
    });
    const release = () => {
      if (button.dataset.action === "fire") fireHeld = false;
      if (button.dataset.action === "interact") interactionHeld = false;
    };
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("pointerleave", release);
  });
}

function updateMovementPad(event) {
  const rect = dom.movePad.getBoundingClientRect();
  const dx = event.clientX - (rect.left + rect.width / 2);
  const dy = event.clientY - (rect.top + rect.height / 2);
  const max = rect.width * .34;
  const distance = Math.hypot(dx, dy);
  const factor = distance > max ? max / distance : 1;
  const px = dx * factor;
  const py = dy * factor;
  dom.moveThumb.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px))`;
  movementVector.set(px / max, py / max);
}

function resetMovementPad() {
  leftTouchId = null;
  movementVector.set(0, 0);
  dom.moveThumb.style.transform = "translate(-50%,-50%)";
}

function updateHud(delta) {
  lastHudUpdate += delta;
  if (lastHudUpdate < .12) return;
  lastHudUpdate = 0;
  dom.attackScore.textContent = roundWins.attack;
  dom.defendScore.textContent = roundWins.defend;
  if (phase === "preparation") {
    dom.roundClock.textContent = String(Math.max(0, Math.ceil(roundSeconds))).padStart(2, "0");
    dom.roundPhase.textContent = "PREPARAÇÃO";
  } else if (phase === "live") {
    dom.roundClock.textContent = String(Math.max(0, Math.ceil(roundSeconds))).padStart(2, "0");
    dom.roundPhase.textContent = "ROUND EM ANDAMENTO";
  } else if (phase === "planted") {
    dom.roundClock.textContent = String(Math.max(0, Math.ceil(spikeSeconds))).padStart(2, "0");
    dom.roundPhase.textContent = "SPIKE ATIVA";
  } else if (phase === "post") {
    dom.roundClock.textContent = String(Math.max(0, Math.ceil(nextRoundTimer))).padStart(2, "0");
    dom.roundPhase.textContent = "FIM DO ROUND";
    dom.roundCountdown.textContent = matchActive ? `PRÓXIMO ROUND EM ${Math.ceil(nextRoundTimer)}` : "";
  }
  if (matchActive && abilityCooldown > 0) {
    abilityCooldown = Math.max(0, abilityCooldown - .12);
    document.getElementById("ability-cooldown").textContent = abilityCooldown > 0 ? `${Math.ceil(abilityCooldown)}S` : "PRONTA";
  }
  if (isReloading) {
    reloadTimer -= .12;
    if (reloadTimer <= 0) {
      isReloading = false;
      const loaded = Math.min(selectedWeapon.magazine - ammo, reserveAmmo);
      ammo += loaded;
      reserveAmmo -= loaded;
      showToast("CARREGADOR COMPLETO");
    }
    updateHealthHud();
  }
  if (toastTimer > 0) {
    toastTimer -= .12;
    if (toastTimer <= 0) dom.toast.classList.remove("visible");
  }
  if (matchActive) updateObjectiveHud();
  for (const actor of agentsInWorld) {
    const card = document.querySelector(`[data-actor="${actor.agent.id}"]`);
    if (card) {
      card.classList.toggle("dead", !actor.alive);
      const hp = card.querySelector(".rail-health");
      if (hp) hp.textContent = actor.alive ? Math.ceil(actor.hp) : "×";
    }
  }
}

function updateEffects(delta) {
  vfx.update(delta);
}

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), .04);
  renderPreviews(delta);
  if (!matchActive) {
    const orbit = clock.elapsedTime * .075;
    camera.position.set(Math.sin(orbit) * 2.4, 2.2 + Math.sin(orbit * .65) * .16, 20 + Math.cos(orbit) * .7);
    camera.lookAt(0, 1.4, 0);
    if (menuParticles) menuParticles.rotation.y += delta * .012;
  }
  if (matchActive && !paused) {
    gameElapsed += delta;
    if (phase === "buy") {
      roundSeconds -= delta;
      if (roundSeconds <= 0) {
        phase = "live";
        roundSeconds = 95;
        setBuyMenu(false);
        setMessage("COMBATE", 1.1);
      }
    } else if (phase === "preparation") {
      roundSeconds -= delta;
      if (roundSeconds <= 0) {
        roundSeconds = 95;
        phase = "live";
        if (spikeCarrier) spikeCarrier.isSpikeCarrier = true;
        setMessage("COMBATE", 1.1);
      }
    } else if (phase === "post") {
      nextRoundTimer -= delta;
      if (nextRoundTimer <= 0 && !roundEnded) {
        roundEnded = true;
        if (roundWins.attack >= 6 || roundWins.defend >= 6) endMatch();
        else { roundNumber++; startRound(); }
      }
    } else if (phase === "live" || phase === "planted") {
      updateMovement(delta);
      if (fireHeld && fireCooldown <= 0) shootPlayer();
      updatePlayerInteraction(delta);
      updateBots(delta);
      if (phase === "live") {
        roundSeconds -= delta;
        if (roundSeconds <= 0) finishRound("defend", "TEMPO ESGOTADO · SPIKE NÃO PLANTADA");
        const attackers = agentsInWorld.filter((actor) => actor.side === "attack" && actor.alive).length;
        const defenders = agentsInWorld.filter((actor) => actor.side === "defend" && actor.alive).length;
        if (attackers === 0) finishRound("defend", "EQUIPE TR ELIMINADA");
        else if (defenders === 0) finishRound("attack", "EQUIPE CT ELIMINADA");
      } else if (phase === "planted") {
        spikeSeconds -= delta;
        const defenders = agentsInWorld.filter((actor) => actor.side === "defend" && actor.alive).length;
        if (spikeSeconds <= 0) finishRound("attack", "SPIKE DETONADA · VITÓRIA TR");
        else if (defenders === 0) finishRound("attack", "SPIKE ARMADA · CTs ELIMINADOS");
      }
    }
    fireCooldown = Math.max(0, fireCooldown - delta);
    if (playerActor?.alive && playerActor.armor !== playerArmor) playerArmor = playerActor.armor;
    updateHud(delta);
  }
  updateEffects(delta);
  audio.setListener(camera);
  postfx.render(delta);
}

function addLobbyEnvironment() {
  buildWorld(selectedMap);
  camera.position.set(0, 2.2, 20);
  camera.lookAt(0, 1.4, 0);
}

setupProfile();
initializePreviewRenderers();
applyGraphicsSettings();
buildLobby();
showMenuScreen("play");
bindInputs();
dom.mapSelect.value = selectedMap.id;
addLobbyEnvironment();
animate();

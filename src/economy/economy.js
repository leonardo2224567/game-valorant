import economyData from "../data/economy.json" with { type: "json" };

export const ECONOMY_RULES = economyData;

const clampCredits = (credits) => Math.min(economyData.creditCap, Math.max(0, Math.floor(credits)));

export function createWallet(credits = economyData.startingCredits) {
  return { credits: clampCredits(credits), inventory: [], previousLoadout: [] };
}

export function awardRound(wallet, { won, lossStreak = 0, side = "defend", planted = false }) {
  let reward = won ? economyData.roundRewards.win : economyData.roundRewards.lossStreak[Math.min(Math.max(0, lossStreak), economyData.roundRewards.lossStreak.length - 1)];
  if (!won && side === "attack" && planted) reward += economyData.roundRewards.attackPlantLossBonus;
  return { ...wallet, credits: clampCredits(wallet.credits + reward) };
}

export function awardObjective(wallet, objective) {
  const reward = economyData.objectiveRewards[objective];
  if (reward === undefined) throw new RangeError(`Objetivo desconhecido: ${objective}`);
  return { ...wallet, credits: clampCredits(wallet.credits + reward) };
}

export function awardKill(wallet, weaponClass) {
  const reward = economyData.killRewards[weaponClass];
  if (reward === undefined) throw new RangeError(`Classe de arma desconhecida: ${weaponClass}`);
  return { ...wallet, credits: clampCredits(wallet.credits + reward) };
}

export function buyItem(wallet, item) {
  if (!item || typeof item.id !== "string" || !Number.isFinite(item.cost) || item.cost < 0) {
    throw new TypeError("Item de compra inválido.");
  }
  if (wallet.inventory.some((owned) => owned.id === item.id)) {
    return { ok: false, reason: "already-owned", wallet };
  }
  if (item.slot && wallet.inventory.some((owned) => owned.slot === item.slot)) {
    return { ok: false, reason: "slot-occupied", wallet };
  }
  if (wallet.credits < item.cost) return { ok: false, reason: "insufficient-credits", wallet };

  const inventory = [...wallet.inventory, { id: item.id, cost: item.cost, slot: item.slot }];
  return {
    ok: true,
    wallet: {
      ...wallet,
      credits: clampCredits(wallet.credits - item.cost),
      inventory,
      previousLoadout: inventory.map((owned) => ({ ...owned }))
    }
  };
}

export function sellItem(wallet, itemId) {
  const index = wallet.inventory.findIndex((item) => item.id === itemId);
  if (index < 0) return { ok: false, reason: "not-owned", wallet };

  const [item] = wallet.inventory.slice(index, index + 1);
  const inventory = wallet.inventory.filter((_, itemIndex) => itemIndex !== index);
  const refund = Math.floor(item.cost * economyData.sellRefundRatio);
  return {
    ok: true,
    refund,
    wallet: { ...wallet, credits: clampCredits(wallet.credits + refund), inventory }
  };
}

export function rebuyLoadout(wallet, catalog) {
  const items = wallet.previousLoadout.map((owned) => catalog.find((item) => item.id === owned.id));
  if (items.some((item) => !item)) return { ok: false, reason: "loadout-item-missing", wallet };

  let nextWallet = { ...wallet, inventory: [] };
  for (const item of items) {
    const result = buyItem(nextWallet, item);
    if (!result.ok) return { ok: false, reason: result.reason, wallet };
    nextWallet = result.wallet;
  }
  return { ok: true, wallet: nextWallet };
}

export function applyDeath(wallet, survived) {
  return survived ? wallet : { ...wallet, inventory: [] };
}

export function resetEconomy() {
  return createWallet();
}

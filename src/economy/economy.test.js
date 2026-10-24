import test from "node:test";
import assert from "node:assert/strict";
import {
  ECONOMY_RULES,
  applyDeath,
  awardKill,
  awardObjective,
  awardRound,
  buyItem,
  createWallet,
  rebuyLoadout,
  resetEconomy,
  sellItem
} from "./economy.js";
import weaponsData from "../data/weapons.json" with { type: "json" };

const rifle = weaponsData.items.find((item) => item.id === "arc-rifle");

test("weapon catalog has ten configurable primary weapons and three-slot categories", () => {
  assert.equal(weaponsData.items.filter((item) => item.slot === "primary").length, 10);
  assert.equal(weaponsData.items.filter((item) => item.slot === "secondary").length, 4);
  for (const weapon of weaponsData.items) {
    assert.ok(weapon.regionDamage.head > 0);
    assert.ok(weapon.regionDamage.body > 0);
    assert.ok(weapon.regionDamage.legs > 0);
    assert.ok(Number.isFinite(weapon.cost));
    assert.ok(Number.isFinite(weapon.killReward));
  }
});

test("wallet starts with the configured credits and obeys the cap", () => {
  assert.equal(createWallet().credits, 800);
  assert.equal(createWallet(12000).credits, 9000);
});

test("loss bonuses increase by streak and planted TR gain the configured bonus", () => {
  const wallet = createWallet();
  assert.equal(awardRound(wallet, { won: false, lossStreak: 0 }).credits, 2700);
  assert.equal(awardRound(wallet, { won: false, lossStreak: 1 }).credits, 3200);
  assert.equal(awardRound(wallet, { won: false, lossStreak: 2, side: "attack", planted: true }).credits, 4700);
});

test("round and objective rewards cannot exceed the credit cap", () => {
  const wallet = createWallet(8500);
  assert.equal(awardRound(wallet, { won: true }).credits, ECONOMY_RULES.creditCap);
  assert.equal(awardObjective(wallet, "plant").credits, 8800);
  assert.equal(awardObjective(wallet, "defuse").credits, 8800);
});

test("purchases reject unaffordable items and successful purchases can be sold", () => {
  const poorWallet = createWallet();
  assert.deepEqual(buyItem(poorWallet, rifle), { ok: false, reason: "insufficient-credits", wallet: poorWallet });

  const fundedWallet = createWallet(4000);
  const purchase = buyItem(fundedWallet, rifle);
  assert.equal(purchase.ok, true);
  assert.equal(purchase.wallet.credits, 1100);
  assert.deepEqual(purchase.wallet.inventory.map((item) => item.id), ["arc-rifle"]);

  const sale = sellItem(purchase.wallet, "arc-rifle");
  assert.equal(sale.ok, true);
  assert.equal(sale.refund, 1450);
  assert.equal(sale.wallet.credits, 2550);
  assert.deepEqual(sale.wallet.inventory, []);
});

test("only one weapon can occupy each inventory slot", () => {
  const sidearm = weaponsData.items.find((item) => item.id === "sidearm-pistol");
  const heavyPistol = weaponsData.items.find((item) => item.id === "handcannon-pistol");
  const walletWithSidearm = buyItem(createWallet(), sidearm).wallet;
  const attempt = buyItem(walletWithSidearm, heavyPistol);
  assert.equal(attempt.ok, false);
  assert.equal(attempt.reason, "slot-occupied");
  assert.equal(attempt.wallet, walletWithSidearm);
});

test("loadouts can be repurchased and equipment is dropped on death only", () => {
  const purchase = buyItem(createWallet(4000), rifle).wallet;
  const rebuy = rebuyLoadout({ ...purchase, inventory: [], credits: 4000 }, weaponsData.items);
  assert.equal(rebuy.ok, true);
  assert.equal(rebuy.wallet.credits, 1100);
  assert.deepEqual(applyDeath(rebuy.wallet, true).inventory, rebuy.wallet.inventory);
  assert.deepEqual(applyDeath(rebuy.wallet, false).inventory, []);
});

test("kill rewards vary by weapon and economy reset restores the initial state", () => {
  const wallet = createWallet();
  assert.equal(awardKill(wallet, "knife").credits, 1400);
  assert.equal(awardKill(wallet, "sniper").credits, 900);
  assert.deepEqual(resetEconomy(), { credits: 800, inventory: [], previousLoadout: [] });
});

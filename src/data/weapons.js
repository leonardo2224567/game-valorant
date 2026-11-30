import weaponCatalog from "./weapons.json";

export const WEAPONS = weaponCatalog.items.filter((weapon) => weapon.slot !== "melee");
export const KNIFE = weaponCatalog.items.find((weapon) => weapon.slot === "melee");
export const SIDEARM = WEAPONS.find((weapon) => weapon.id === "sidearm-pistol") ?? WEAPONS[0];
export const getWeapon = (id) => weaponCatalog.items.find((weapon) => weapon.id === id);

/** Nome do efeito sonoro de disparo por classe de arma. */
export const SHOT_SOUND = { pistol: "shot-pistol", rifle: "shot-rifle", smg: "shot-smg", shotgun: "shot-shotgun", sniper: "shot-sniper", heavy: "shot-heavy", knife: "knife" };

/** Slot numérico (1 principal, 2 secundária, 3 faca) de uma arma. */
export const slotNumber = (weapon) => (weapon.slot === "primary" ? 1 : weapon.slot === "secondary" ? 2 : 3);

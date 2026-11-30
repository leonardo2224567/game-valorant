import * as THREE from "three";
import { createMaterial } from "./materials.js";

/** Modelo low-poly de arma (usado no viewmodel em primeira pessoa e na prévia do arsenal). */
export function renderWeaponModel(weapon) {
  const model = new THREE.Group();
  if (weapon.slot === "melee") {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.28, 8), createMaterial(0x303b3b));
    grip.rotation.x = Math.PI / 2;
    grip.position.z = 0.27;
    model.add(grip);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.045, 0.055), createMaterial(0x899995));
    guard.position.z = 0.1;
    model.add(guard);
    const blade = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.55, 4), createMaterial(weapon.color));
    blade.rotation.x = -Math.PI / 2;
    blade.position.z = -0.18;
    model.add(blade);
    return model;
  }
  const size = weapon.style === "sniper" ? 1.34 : weapon.style === "compact" ? 0.82 : 1;
  const metal = createMaterial(weapon.color);
  const dark = createMaterial(0x202929);
  const part = (geometry, material, x, y, z, rotationX = 0) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.x = rotationX;
    mesh.castShadow = true;
    model.add(mesh);
    return mesh;
  };
  part(new THREE.BoxGeometry(0.2, 0.18, 0.62 * size), metal, 0, 0, 0);
  const barrel = part(new THREE.CylinderGeometry(0.034, 0.045, 0.59 * size, 10), dark, 0, 0, -0.52 * size);
  barrel.rotation.x = Math.PI / 2;
  part(new THREE.BoxGeometry(0.14, 0.13, 0.32), dark, 0, -0.025, 0.43);
  part(new THREE.BoxGeometry(0.12, 0.29, 0.17), dark, 0, -0.22, -0.02, -0.12);
  part(new THREE.BoxGeometry(0.12, 0.22, 0.14), dark, 0, -0.19, 0.2);
  part(new THREE.BoxGeometry(0.08, weapon.style === "sniper" ? 0.27 : 0.1, 0.17), weapon.style === "sniper" ? createMaterial(0x4d7573) : metal, 0, 0.13, -0.04);
  model.userData.muzzleZ = -0.52 * size - 0.3 * size;
  return model;
}

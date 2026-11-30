import * as THREE from "three";

/** Rampa de sombreamento cel-shaded compartilhada por todos os materiais toon. */
export const toonGradient = new THREE.DataTexture(new Uint8Array([
  46, 51, 49, 255, 104, 111, 103, 255, 171, 176, 165, 255, 238, 235, 222, 255
]), 4, 1, THREE.RGBAFormat);
toonGradient.magFilter = THREE.NearestFilter;
toonGradient.minFilter = THREE.NearestFilter;
toonGradient.generateMipmaps = false;
toonGradient.needsUpdate = true;

const toonCache = new Map();
const basicCache = new Map();

/**
 * Material toon COMPARTILHADO por cor (cache). Nunca chame dispose() nele nem altere
 * suas propriedades: se precisar de uma variação, use `createUniqueMaterial`.
 * Os parâmetros extras são aceitos por compatibilidade e ignorados.
 */
export function createMaterial(color) {
  const key = new THREE.Color(color).getHex();
  let material = toonCache.get(key);
  if (!material) {
    material = new THREE.MeshToonMaterial({ color: key, gradientMap: toonGradient });
    material.userData.shared = true;
    toonCache.set(key, material);
  }
  return material;
}

/** Material toon exclusivo (pode ser alterado/descartado). */
export function createUniqueMaterial(color) {
  return new THREE.MeshToonMaterial({ color: new THREE.Color(color), gradientMap: toonGradient });
}

/** MeshBasicMaterial compartilhado (sem iluminação) por cor. */
export function createBasicMaterial(color) {
  const key = new THREE.Color(color).getHex();
  let material = basicCache.get(key);
  if (!material) {
    material = new THREE.MeshBasicMaterial({ color: key });
    material.userData.shared = true;
    basicCache.set(key, material);
  }
  return material;
}

export const outlineMaterial = new THREE.MeshBasicMaterial({ color: 0x101515, side: THREE.BackSide });
outlineMaterial.userData.shared = true;

/**
 * Adiciona contorno cel-shaded a TODAS as malhas do modelo (inclusive hierarquias articuladas):
 * cada contorno é filho da própria malha, então acompanha qualquer animação de juntas.
 * Os contornos não participam de raycast.
 */
export function addToonOutline(root, thickness = 1.045) {
  const targets = [];
  root.traverse((child) => {
    if (child.isMesh && !child.userData.isOutline && !(child.material instanceof THREE.MeshBasicMaterial)) targets.push(child);
  });
  for (const mesh of targets) {
    const outline = new THREE.Mesh(mesh.geometry, outlineMaterial);
    outline.scale.setScalar(thickness);
    outline.userData.isOutline = true;
    outline.raycast = () => {};
    outline.castShadow = false;
    outline.receiveShadow = false;
    outline.renderOrder = 1;
    mesh.add(outline);
  }
  return root;
}

/** Descarta recursivamente geometrias de um objeto (materiais compartilhados são preservados). */
export function disposeObject(root) {
  root.traverse((child) => {
    if (child.isMesh || child.isLine || child.isPoints) {
      child.geometry?.dispose?.();
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      for (const material of materials) {
        if (material && material.userData?.unique) material.dispose();
      }
    }
  });
}

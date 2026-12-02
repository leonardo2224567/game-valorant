import * as THREE from "three";
import { createMaterial, createBasicMaterial } from "../render/materials.js";
import { createRng, clamp } from "../core/utils.js";

export const ARENA_BOUNDS = 40;
export const SPAWN_X = 31;
export const SITE_POSITIONS = { A: new THREE.Vector3(-19, 0, 0), B: new THREE.Vector3(19, 0, 0) };

const GRID = 84; // 1 m por célula; origem em (-42, -42)
const AGENT_RADIUS = 0.55;

/* ---------- Pequenos construtores de peças ---------- */
function boxMesh(w, h, d, color, x = 0, y = 0, z = 0, cast = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), createMaterial(color));
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  return mesh;
}
function cylMesh(rt, rb, h, color, x = 0, y = 0, z = 0, seg = 8) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), createMaterial(color));
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
function coneMesh(r, h, color, x = 0, y = 0, z = 0, seg = 4) {
  const mesh = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), createMaterial(color));
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  return mesh;
}
function glowMesh(geometry, color, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, createBasicMaterial(color));
  mesh.position.set(x, y, z);
  return mesh;
}

/* ---------- Fábricas de props por estilo ---------- */
// Cada fábrica devolve um Object3D com origem no centro da pegada, no chão (y=0).
function roofedHouse(map, w, d, h, wallColor, roofColor, wide = 0.72) {
  const g = new THREE.Group();
  g.add(boxMesh(w, h, d, wallColor, 0, h / 2, 0));
  const roofH = Math.max(0.9, h * 0.22);
  const roof = coneMesh(Math.max(w, d) * wide, roofH, roofColor, 0, h + roofH / 2 - 0.1, 0, 4);
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(1, 1, Math.min(w, d) / Math.max(w, d));
  g.add(roof);
  g.add(boxMesh(w * 0.66, 0.08, 0.08, map.accent, 0, Math.min(h - 0.2, 2.1), d / 2 + 0.04, false));
  for (const offset of [-0.28, 0.28]) {
    const pane = boxMesh(0.48, 0.72, 0.045, map.plant, offset * w * 0.65, Math.min(h - 0.45, 1.45), d / 2 + 0.05, false);
    g.add(pane);
  }
  return g;
}

const STYLES = {
  walls: {
    big: (map, w, d, h) => roofedHouse(map, w, d, h, map.wall, map.roof),
    mid: (map, w, d, h) => {
      const g = new THREE.Group();
      g.add(boxMesh(w, h, d, new THREE.Color(map.wall).multiplyScalar(0.8), 0, h / 2, 0));
      g.add(boxMesh(w + 0.2, 0.16, d + 0.2, map.accent, 0, h + 0.08, 0, false));
      return g;
    },
    small: (map, w, d, h) => {
      const g = new THREE.Group();
      g.add(boxMesh(w, h, d, map.wall, 0, h / 2, 0));
      g.add(boxMesh(w + 0.06, 0.1, d + 0.06, map.accent, 0, h * 0.7, 0, false));
      return g;
    }
  },
  leaf: {
    big: (map, w, d, h) => {
      const g = roofedHouse(map, w, d, h, map.wall, map.roof, 0.85);
      g.add(boxMesh(w + 0.5, 0.14, d + 0.5, 0x4a3326, 0, h - 0.02, 0, false));
      return g;
    },
    mid: (map, w, d, h) => {
      const g = new THREE.Group();
      const post = (sx) => g.add(boxMesh(0.4, h, d, map.accent, sx * w * 0.42, h / 2, 0));
      post(-1); post(1);
      g.add(boxMesh(w * 1.1, 0.3, d * 1.2, map.accent, 0, h * 0.95, 0));
      g.add(boxMesh(w * 0.95, 0.2, d, map.accent, 0, h * 0.72, 0));
      g.add(boxMesh(w * 0.8, h * 0.55, d * 0.4, map.wall, 0, h * 0.28, 0));
      return g;
    },
    small: (map, w, d, h) => {
      const g = new THREE.Group();
      g.add(cylMesh(Math.min(w, d) / 2, Math.min(w, d) / 2, h, 0x7a5a3a, 0, h / 2, 0, 10));
      g.add(cylMesh(Math.min(w, d) / 2 + 0.03, Math.min(w, d) / 2 + 0.03, 0.08, map.accent, 0, h * 0.6, 0, 10));
      return g;
    }
  },
  desert: {
    big: (map, w, d, h) => {
      const g = new THREE.Group();
      g.add(boxMesh(w, h, d, map.wall, 0, h / 2, 0));
      g.add(coneMesh(Math.min(w, d) * 0.62, h * 0.55, map.wall, 0, h + h * 0.27, 0, 6));
      for (let rib = 0; rib < 3; rib++) g.add(boxMesh(w + 0.12, 0.16, d + 0.12, map.roof, 0, h * (0.25 + rib * 0.25), 0, false));
      g.add(glowMesh(new THREE.OctahedronGeometry(0.4), map.accent, 0, h + h * 0.62, 0));
      return g;
    },
    mid: (map, w, d, h) => {
      const g = new THREE.Group();
      g.add(boxMesh(w, h * 0.6, d, map.wall, 0, h * 0.3, 0));
      const count = Math.max(3, Math.floor(w / 0.9));
      for (let index = 0; index < count; index++) g.add(coneMesh(0.2, h * 0.9, map.wall, (index / (count - 1) - 0.5) * (w - 0.4), h * 0.6 + h * 0.3, 0, 5));
      return g;
    },
    small: (map, w, d, h) => {
      const g = new THREE.Group();
      g.add(boxMesh(w, h * 0.35, d, map.path, 0, h * 0.18, 0));
      const crystal = glowMesh(new THREE.OctahedronGeometry(Math.min(w, d) * 0.42), map.accent, 0, h * 0.5, 0);
      crystal.scale.y = 1.9;
      g.add(crystal);
      return g;
    }
  },
  alien: {
    big: (map, w, d, h) => {
      const g = new THREE.Group();
      const radius = Math.min(w, d) / 2;
      g.add(cylMesh(radius, radius, 1.2, map.wall, 0, 0.6, 0, 12));
      const dome = new THREE.Mesh(new THREE.SphereGeometry(radius, 14, 9, 0, Math.PI * 2, 0, Math.PI / 2), createMaterial(map.wall));
      dome.position.y = 1.2;
      dome.scale.y = Math.max(1, h / 3.2);
      dome.castShadow = true;
      g.add(dome);
      g.add(glowMesh(new THREE.CircleGeometry(0.5, 12), map.accent, 0, 0.9, radius + 0.02));
      return g;
    },
    mid: (map, w, d, h) => {
      const g = new THREE.Group();
      const rock = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8), createMaterial(map.path));
      rock.scale.set(w, h * 1.1, d);
      rock.position.y = h * 0.3;
      rock.castShadow = true;
      g.add(rock);
      return g;
    },
    small: (map, w, d, h) => {
      const g = new THREE.Group();
      const egg = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), createMaterial(map.plant));
      egg.scale.set(w, h * 1.4, d);
      egg.position.y = h * 0.5;
      egg.castShadow = true;
      g.add(egg);
      return g;
    }
  },
  city: {
    big: (map, w, d, h) => {
      const g = new THREE.Group();
      g.add(boxMesh(w, h, d, map.wall, 0, h / 2, 0));
      g.add(boxMesh(w + 0.3, 0.3, d + 0.3, map.roof, 0, h + 0.15, 0, false));
      const rows = Math.max(2, Math.floor(h / 1.6));
      for (let row = 0; row < rows; row++) {
        for (const side of [-1, 1]) {
          const strip = boxMesh(w * 0.7, 0.34, 0.04, (row + (side > 0 ? 1 : 0)) % 3 === 0 ? 0xffe9a8 : 0x6f8fb0, 0, 1.2 + row * 1.5, side * (d / 2 + 0.03), false);
          strip.material = createBasicMaterial(strip.material.color);
          g.add(strip);
        }
      }
      const sign = glowMesh(new THREE.BoxGeometry(w * 0.5, 0.5, 0.1), map.accent, 0, h + 0.8, d / 2 - 0.2);
      g.add(sign);
      return g;
    },
    mid: (map, w, d, h) => {
      const g = new THREE.Group();
      g.add(boxMesh(w, h, d, map.roof, 0, h / 2, 0));
      g.add(glowMesh(new THREE.BoxGeometry(w * 0.8, 0.12, 0.05), map.accent, 0, h * 0.8, d / 2 + 0.03));
      return g;
    },
    small: (map, w, d, h) => {
      const g = new THREE.Group();
      g.add(boxMesh(w, h, d, map.wall, 0, h / 2, 0));
      g.add(glowMesh(new THREE.BoxGeometry(w * 0.6, 0.1, 0.04), map.plant, 0, h * 0.7, d / 2 + 0.03));
      return g;
    }
  }
};

/* ---------- Decoração sem colisão por estilo ---------- */
function addDecor(style, map, group, rng) {
  if (style === "leaf") {
    for (let index = 0; index < 14; index++) {
      const angle = (index / 14) * Math.PI * 2;
      const x = Math.cos(angle) * 50 + (rng() - 0.5) * 4;
      const z = Math.sin(angle) * 50 + (rng() - 0.5) * 4;
      const tree = new THREE.Group();
      tree.add(cylMesh(0.3, 0.45, 5, 0x4d3b2c, 0, 2.5, 0));
      for (let layer = 0; layer < 3; layer++) tree.add(coneMesh(2.2 - layer * 0.4, 3, layer % 2 ? 0x395442 : 0x46614a, 0, 5 + layer * 1.3, 0, 7));
      tree.position.set(x, 0, z);
      group.add(tree);
    }
    for (const x of [-11, 11]) {
      const pole = cylMesh(0.075, 0.12, 4.8, 0x51402e, x, 2.4, x < 0 ? -7 : 7, 8);
      group.add(pole);
      group.add(glowMesh(new THREE.BoxGeometry(0.6, 0.55, 0.6), 0xe5a55b, x, 4.6, x < 0 ? -7 : 7));
    }
  } else if (style === "walls") {
    for (const [x, z, w, d] of [[0, -42, 84, 1], [0, 42, 84, 1], [-42, 0, 1, 84], [42, 0, 1, 84]]) {
      const count = Math.floor(Math.max(w, d) / 3);
      for (let index = 0; index < count; index++) {
        const along = -Math.max(w, d) / 2 + (index + 0.5) * (Math.max(w, d) / count);
        group.add(boxMesh(1.3, 0.9, 1.3, map.wall, w > d ? along : x, 4.85, w > d ? z : along));
      }
    }
  } else if (style === "desert") {
    for (let index = 0; index < 16; index++) {
      const angle = (index / 16) * Math.PI * 2;
      const spire = coneMesh(1.4 + rng() * 1.6, 9 + rng() * 9, 0x8d958f, Math.cos(angle) * (36 + rng() * 6), 5, Math.sin(angle) * (36 + rng() * 6), 5);
      group.add(spire);
    }
    const moon = glowMesh(new THREE.SphereGeometry(5, 16, 12), 0xdfe9ff, -30, 38, -40);
    moon.material = createBasicMaterial(0xdfe9ff);
    group.add(moon);
  } else if (style === "alien") {
    for (let index = 0; index < 12; index++) {
      const angle = (index / 12) * Math.PI * 2 + rng();
      const spire = cylMesh(1.2 + rng(), 2 + rng() * 1.5, 12 + rng() * 10, 0x6a8f62, Math.cos(angle) * (36 + rng() * 5), 7, Math.sin(angle) * (36 + rng() * 5), 9);
      group.add(spire);
    }
    for (const [x, z] of [[-6, -17], [7, 18]]) {
      const pool = new THREE.Mesh(new THREE.CircleGeometry(3.2, 24), createBasicMaterial(0x4fb7d6));
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(x, -0.09, z);
      group.add(pool);
    }
  } else if (style === "city") {
    for (let lane = -1; lane <= 1; lane += 2) {
      for (let stripe = -4; stripe <= 4; stripe++) {
        const bar = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 5), createBasicMaterial(0xd7dbe0));
        bar.rotation.x = -Math.PI / 2;
        bar.position.set(stripe * 1.3, -0.1, lane * 11);
        group.add(bar);
      }
    }
    for (const [x, z, color] of [[-6, -10, 0xff4fa8], [6, 10, 0x4fc8ff]]) {
      group.add(cylMesh(0.1, 0.12, 5, 0x20262c, x, 2.5, z, 6));
      group.add(glowMesh(new THREE.BoxGeometry(0.9, 0.4, 0.2), color, x, 5, z));
    }
  }
}

/* ---------- Construtor do mundo ---------- */
export function createWorld(map, { seed = 1, quality = "medium", reducedMotion = false } = {}) {
  const rng = createRng(seed ^ (map.id.length * 7919));
  const style = STYLES[map.style] ? map.style : "walls";
  const factories = STYLES[style];
  const group = new THREE.Group();
  group.name = `mundo-${map.id}`;
  const colliders = [];
  const blocked = new Int16Array(GRID * GRID);
  const reserved = [
    { x0: -41, x1: -22, z0: -12, z1: 12 },
    { x0: 22, x1: 41, z0: -12, z1: 12 }
  ];

  const cellRange = (collider, pad) => {
    const x0 = Math.max(0, Math.floor(collider.minX - pad + GRID / 2));
    const x1 = Math.min(GRID - 1, Math.floor(collider.maxX + pad + GRID / 2));
    const z0 = Math.max(0, Math.floor(collider.minZ - pad + GRID / 2));
    const z1 = Math.min(GRID - 1, Math.floor(collider.maxZ + pad + GRID / 2));
    return [x0, x1, z0, z1];
  };
  const markCollider = (collider, delta) => {
    const [x0, x1, z0, z1] = cellRange(collider, AGENT_RADIUS);
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) blocked[z * GRID + x] += delta;
  };
  const anchors = [[-SPAWN_X, 0], [SPAWN_X, 0], [SITE_POSITIONS.A.x, 0], [SITE_POSITIONS.B.x, 0], [0, 16], [0, -16]];
  const fullyConnected = () => {
    const visited = new Uint8Array(GRID * GRID);
    const start = (anchors[0][1] + GRID / 2) * GRID + Math.floor(anchors[0][0] + GRID / 2);
    const queue = [start];
    visited[start] = 1;
    while (queue.length) {
      const current = queue.pop();
      const cx = current % GRID;
      const cz = (current - cx) / GRID;
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 1 || nz < 1 || nx >= GRID - 1 || nz >= GRID - 1) continue;
        const index = nz * GRID + nx;
        if (visited[index] || blocked[index] > 0) continue;
        visited[index] = 1;
        queue.push(index);
      }
    }
    return anchors.every(([x, z]) => visited[(Math.floor(z + GRID / 2)) * GRID + Math.floor(x + GRID / 2)]);
  };

  const flowCache = new Map();
  /** Campo de distâncias (BFS) até a célula do alvo; -1 = bloqueado/inalcançável. Em cache por alvo. */
  const flowField = (tx, tz) => {
    const cx = clamp(Math.floor(tx + GRID / 2), 1, GRID - 2);
    const cz = clamp(Math.floor(tz + GRID / 2), 1, GRID - 2);
    const key = cz * GRID + cx;
    let field = flowCache.get(key);
    if (field) return field;
    field = new Int16Array(GRID * GRID).fill(-1);
    const queue = [key];
    field[key] = 0;
    for (let head = 0; head < queue.length; head++) {
      const current = queue[head];
      const x = current % GRID;
      const z = (current - x) / GRID;
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx;
        const nz = z + dz;
        if (nx < 1 || nz < 1 || nx >= GRID - 1 || nz >= GRID - 1) continue;
        const index = nz * GRID + nx;
        if (field[index] !== -1 || blocked[index] > 0) continue;
        field[index] = field[current] + 1;
        queue.push(index);
      }
    }
    if (flowCache.size >= 32) flowCache.delete(flowCache.keys().next().value);
    flowCache.set(key, field);
    return field;
  };

  const isFree = (x, z, w, d) => {
    const pad = 1.4;
    for (const area of reserved) if (x + w / 2 > area.x0 && x - w / 2 < area.x1 && z + d / 2 > area.z0 && z - d / 2 < area.z1) return false;
    for (const site of Object.values(SITE_POSITIONS)) {
      const nearX = clamp(site.x, x - w / 2, x + w / 2);
      const nearZ = clamp(site.z, z - d / 2, z + d / 2);
      if (Math.hypot(nearX - site.x, nearZ - site.z) < 3.4) return false;
    }
    for (const other of colliders) {
      if (x + w / 2 + pad > other.minX && x - w / 2 - pad < other.maxX && z + d / 2 + pad > other.minZ && z - d / 2 - pad < other.maxZ) return false;
    }
    return Math.abs(x) + w / 2 < ARENA_BOUNDS - 0.4 && Math.abs(z) + d / 2 < ARENA_BOUNDS - 0.4;
  };

  const place = (x, z, w, d, h, kind) => {
    if (!isFree(x, z, w, d)) return false;
    const collider = { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, height: h };
    markCollider(collider, 1);
    if (!fullyConnected()) {
      markCollider(collider, -1);
      return false;
    }
    colliders.push(collider);
    const prop = factories[kind](map, w, d, h, rng);
    prop.position.set(x, 0, z);
    group.add(prop);
    return true;
  };

  const scatter = (count, kind, region, size, height) => {
    let placed = 0;
    for (let attempt = 0; attempt < count * 14 && placed < count; attempt++) {
      const w = size[0] + rng() * (size[1] - size[0]);
      const d = size[0] + rng() * (size[1] - size[0]);
      const h = height[0] + rng() * (height[1] - height[0]);
      const x = region.x0 + rng() * (region.x1 - region.x0);
      const z = region.z0 + rng() * (region.z1 - region.z0);
      if (place(x, z, w, d, h, kind)) placed++;
    }
    return placed;
  };

  // Chão e faixas.
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), createMaterial(map.ground));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.12;
  floor.receiveShadow = true;
  group.add(floor);
  const lane = new THREE.Mesh(new THREE.PlaneGeometry(38, 10), createMaterial(map.path));
  lane.rotation.x = -Math.PI / 2;
  lane.position.y = -0.105;
  lane.receiveShadow = true;
  group.add(lane);

  // Muralha de perímetro (colisão tratada pelo clamp em ARENA_BOUNDS).
  const perimeterColor = new THREE.Color(map.wall).multiplyScalar(0.76);
  const wallHeight = style === "walls" ? 6.2 : 4.4;
  for (const [x, z, w, d] of [[0, -42, 84, 1], [0, 42, 84, 1], [-42, 0, 1, 84], [42, 0, 1, 84]]) group.add(boxMesh(w, wallHeight, d, perimeterColor, x, wallHeight / 2, z));

  // Layout variável: tamanho e posição dependem do seed.
  const bigCount = 14 + Math.floor(rng() * 7);
  scatter(Math.ceil(bigCount / 2), "big", { x0: -37, x1: 37, z0: 10, z1: 37 }, [3.4, 5.4], [3.4, style === "city" ? 12 : 7]);
  scatter(Math.floor(bigCount / 2), "big", { x0: -37, x1: 37, z0: -37, z1: -10 }, [3.4, 5.4], [3.4, style === "city" ? 12 : 7]);
  scatter(8 + Math.floor(rng() * 4), "mid", { x0: -14, x1: 14, z0: -22, z1: 22 }, [1.6, 5.8], [1.8, 3.6]);
  for (const site of Object.values(SITE_POSITIONS)) {
    scatter(5 + Math.floor(rng() * 4), "small", { x0: site.x - 11, x1: site.x + 11, z0: -11, z1: 11 }, [1.5, 2.4], [1.2, 1.8]);
  }
  addDecor(style, map, group, rng);

  // Marcadores dos sites (anel + placa).
  for (const name of ["A", "B"]) {
    const position = SITE_POSITIONS[name];
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.7, 2.84, 48), new THREE.MeshBasicMaterial({ color: name === "A" ? map.accent : map.plant, transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(position.x, 0.025, position.z);
    group.add(ring);
    if (typeof document === "undefined") continue;
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext("2d");
    context.fillStyle = "rgba(12,15,15,.72)";
    context.fillRect(0, 0, 128, 128);
    context.strokeStyle = `#${new THREE.Color(name === "A" ? map.accent : map.plant).getHexString()}`;
    context.lineWidth = 5;
    context.strokeRect(6, 6, 116, 116);
    context.fillStyle = "#f0ede3";
    context.font = "bold 76px sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(name, 64, 68);
    const marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthTest: false }));
    marker.scale.set(2.2, 2.2, 1);
    marker.position.set(position.x, 3.5, position.z);
    marker.userData.siteMarker = true;
    group.add(marker);
  }

  // Iluminação do tema.
  const hemi = new THREE.HemisphereLight(map.hemi.sky, map.ground, map.hemi.intensity);
  group.add(hemi);
  const sun = new THREE.DirectionalLight(map.sun.color, map.sun.intensity);
  sun.position.set(...map.sun.position);
  sun.castShadow = true;
  sun.shadow.camera.left = -52;
  sun.shadow.camera.right = 52;
  sun.shadow.camera.top = 52;
  sun.shadow.camera.bottom = -52;
  sun.shadow.bias = -0.0004;
  group.add(sun);
  const pointLights = map.lights.map((spec) => {
    const light = new THREE.PointLight(spec.color, spec.intensity, spec.distance, 1.6);
    light.position.set(spec.x, spec.y, spec.z);
    light.userData.base = spec.intensity;
    light.userData.phase = rng() * 6;
    group.add(light);
    return light;
  });

  // Partículas ambientes (pétalas, poeira, chuva...).
  const spec = map.particles;
  let particles = null;
  let particleData = null;
  if (spec) {
    const count = spec.count;
    const positions = new Float32Array(count * (spec.mode === "rain" ? 6 : 3));
    particleData = new Float32Array(count * 3);
    for (let index = 0; index < count; index++) {
      particleData[index * 3] = (rng() - 0.5) * 60;
      particleData[index * 3 + 1] = rng() * 12;
      particleData[index * 3 + 2] = (rng() - 0.5) * 60;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    if (spec.mode === "rain") {
      particles = new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ color: spec.color, transparent: true, opacity: 0.35, depthWrite: false }));
    } else {
      particles = new THREE.Points(geometry, new THREE.PointsMaterial({ color: spec.color, size: spec.size * 2.2, transparent: true, opacity: 0.75, depthWrite: false, sizeAttenuation: true, blending: THREE.AdditiveBlending }));
    }
    particles.frustumCulled = false;
    group.add(particles);
  }
  let elapsed = 0;
  let reduced = reducedMotion;

  function writeParticles() {
    if (!particles) return;
    const positions = particles.geometry.attributes.position.array;
    const rain = spec.mode === "rain";
    for (let index = 0; index < spec.count; index++) {
      const x = particleData[index * 3];
      const y = particleData[index * 3 + 1];
      const z = particleData[index * 3 + 2];
      if (rain) {
        positions.set([x, y, z, x - 0.05, y + 0.6, z], index * 6);
      } else {
        positions[index * 3] = x + Math.sin(elapsed * 0.4 + index) * 0.4;
        positions[index * 3 + 1] = y;
        positions[index * 3 + 2] = z;
      }
    }
    particles.geometry.attributes.position.needsUpdate = true;
  }
  writeParticles();

  const world = {
    map,
    seed,
    group,
    sun,
    colliders,
    sites: SITE_POSITIONS,
    get reducedMotion() { return reduced; },
    setReducedMotion(value) { reduced = Boolean(value); },
    setQuality(level) {
      const settings = { high: [true, 1536], medium: [true, 1024], low: [false, 512] }[level] ?? [true, 1024];
      sun.castShadow = settings[0];
      sun.shadow.mapSize.set(settings[1], settings[1]);
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    },
    update(delta) {
      elapsed += delta;
      for (const light of pointLights) light.intensity = light.userData.base * (reduced ? 1 : 0.9 + Math.sin(elapsed * 3 + light.userData.phase) * 0.1);
      if (!particles || reduced) return;
      const rain = spec.mode === "rain";
      for (let index = 0; index < spec.count; index++) {
        let y = particleData[index * 3 + 1];
        if (spec.mode === "fall" || rain) y -= spec.speed * delta;
        else y += spec.speed * delta;
        if (y < 0) y += 12;
        if (y > 12) y -= 12;
        particleData[index * 3 + 1] = y;
      }
      writeParticles();
    },
    /** Empurra a posição para fora de colisões e a mantém dentro da arena. */
    resolveMove(position, half = 0.48) {
      position.x = clamp(position.x, -ARENA_BOUNDS, ARENA_BOUNDS);
      position.z = clamp(position.z, -ARENA_BOUNDS, ARENA_BOUNDS);
      for (let pass = 0; pass < 2; pass++) {
        for (const box of colliders) {
          const minX = box.minX - half;
          const maxX = box.maxX + half;
          const minZ = box.minZ - half;
          const maxZ = box.maxZ + half;
          if (position.x > minX && position.x < maxX && position.z > minZ && position.z < maxZ) {
            const overlapX = Math.min(position.x - minX, maxX - position.x);
            const overlapZ = Math.min(position.z - minZ, maxZ - position.z);
            if (overlapX < overlapZ) position.x += position.x > (box.minX + box.maxX) / 2 ? overlapX : -overlapX;
            else position.z += position.z > (box.minZ + box.maxZ) / 2 ? overlapZ : -overlapZ;
          }
        }
      }
      return position;
    },
    /**
     * Próximo ponto (centro de célula) no caminho de `position` até o alvo, contornando obstáculos.
     * Escreve em `out` ({x, z}) e devolve true; false se já está no alvo ou não há caminho.
     */
    stepToward(position, tx, tz, out) {
      const field = flowField(tx, tz);
      const cx = clamp(Math.floor(position.x + GRID / 2), 1, GRID - 2);
      const cz = clamp(Math.floor(position.z + GRID / 2), 1, GRID - 2);
      const here = field[cz * GRID + cx];
      if (here === 0) return false;
      let best = here >= 0 ? here : Infinity;
      let bx = -1;
      let bz = -1;
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 1 || nz < 1 || nx >= GRID - 1 || nz >= GRID - 1) continue;
        const value = field[nz * GRID + nx];
        if (value < 0 || value >= best) continue;
        if (dx !== 0 && dz !== 0 && (blocked[cz * GRID + nx] > 0 || blocked[nz * GRID + cx] > 0)) continue;
        best = value;
        bx = nx;
        bz = nz;
      }
      if (bx < 0) return false;
      out.x = bx - GRID / 2 + 0.5;
      out.z = bz - GRID / 2 + 0.5;
      return true;
    },
    /** Distância até o primeiro obstáculo (ou o chão) ao longo do raio; Infinity se livre até `maxDistance`. */
    rayDistance(origin, direction, maxDistance) {
      let best = Infinity;
      if (direction.y < -1e-5) {
        const t = (-0.12 - origin.y) / direction.y;
        if (t > 0) best = t;
      }
      for (const box of colliders) {
        let tMin = 0;
        let tMax = best;
        const axes = [[origin.x, direction.x, box.minX, box.maxX], [origin.y, direction.y, 0, box.height], [origin.z, direction.z, box.minZ, box.maxZ]];
        let hit = true;
        for (const [o, d, lo, hi] of axes) {
          if (Math.abs(d) < 1e-8) {
            if (o < lo || o > hi) { hit = false; break; }
          } else {
            let t1 = (lo - o) / d;
            let t2 = (hi - o) / d;
            if (t1 > t2) [t1, t2] = [t2, t1];
            tMin = Math.max(tMin, t1);
            tMax = Math.min(tMax, t2);
            if (tMin > tMax) { hit = false; break; }
          }
        }
        if (hit && tMin < best) best = tMin;
      }
      return best <= maxDistance ? best : Infinity;
    },
    /** true se há obstáculo entre `from` e `to` (tolerância de 0,45 m antes do alvo). */
    segmentBlocked(from, to) {
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const dz = to.z - from.z;
      const length = Math.hypot(dx, dy, dz);
      if (length < 0.001) return false;
      const direction = new THREE.Vector3(dx / length, dy / length, dz / length);
      const distance = world.rayDistance(from, direction, length - 0.45);
      return distance !== Infinity;
    },
    dispose() {
      group.parent?.remove(group);
      group.traverse((child) => {
        if (child.isMesh || child.isPoints || child.isLineSegments) {
          child.geometry?.dispose();
          if (child.material && !child.material.userData?.shared) child.material.dispose?.();
        }
        if (child.isSprite) { child.material.map?.dispose(); child.material.dispose(); }
        if (child.isLight && child.shadow?.map) child.shadow.map.dispose();
      });
    }
  };
  world.setQuality(quality);
  return world;
}

import * as THREE from "three";
import { clamp, random } from "../core/utils.js";

/**
 * Sistema de VFX com tudo em POOLS pré-alocados:
 * - partículas: um único THREE.Points (ShaderMaterial aditivo, cor/tamanho/vida por instância);
 * - tracers, anéis, clarões, fantasmas, domos, cortes, raios, spinners e brilho da spike: pools de meshes reutilizados.
 * Nenhuma geometria/material é criada no caminho quente.
 */

const MAX_PARTICLES = 1800;
const QUALITY_PRESETS = {
  low: { cap: 350, mult: 0.4 },
  medium: { cap: 1000, mult: 0.75 },
  high: { cap: MAX_PARTICLES, mult: 1 }
};

const Z_AXIS = new THREE.Vector3(0, 0, 1);
const easeOut = (t) => 1 - (1 - t) * (1 - t) * (1 - t);

// scratch reutilizável (evita alocação por chamada)
const _c = new THREE.Color();
const _d = new THREE.Vector3();
const _v = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _size = new THREE.Vector2();

function pickColor(color) {
  _c.set(color === undefined || color === null ? 0xffffff : color);
  return _c;
}

/** Pool simples: acquire() devolve um slot livre ou reaproveita o mais antigo (round-robin). */
function makePool(size, factory) {
  const items = [];
  for (let i = 0; i < size; i++) items.push(factory(i));
  let cursor = 0;
  return {
    items,
    acquire() {
      for (let k = 0; k < size; k++) {
        const idx = (cursor + k) % size;
        if (!items[idx].active) {
          cursor = (idx + 1) % size;
          return items[idx];
        }
      }
      const item = items[cursor];
      cursor = (cursor + 1) % size;
      return item;
    }
  };
}

function makeGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.75)");
  g.addColorStop(0.6, "rgba(255,255,255,0.18)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  // pontas de estrela (estilo anime)
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  for (const [w, h] of [[60, 5], [5, 60]]) {
    ctx.beginPath();
    ctx.ellipse(32, 32, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function additiveBasic(extra = {}) {
  return new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    ...extra
  });
}

const SHADER_TAIL = /* glsl */ `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;

export function createVFX(scene) {
  const root = new THREE.Group();
  root.name = "vfx-root";
  let qualityName = "high";
  let preset = QUALITY_PRESETS.high;
  let reduced = false;
  let time = 0;
  let disposed = false;

  const disposables = [];
  const track = (resource) => { disposables.push(resource); return resource; };

  /** Escala de contagem por qualidade/movimento reduzido. */
  const mult = () => preset.mult * (reduced ? 0.4 : 1);
  const cnt = (n) => (n <= 0 ? 0 : Math.max(1, Math.round(n * mult())));
  const flashMul = () => (reduced ? 0.35 : 1);

  const glowTexture = track(makeGlowTexture());

  // =============================================================
  // Partículas (THREE.Points único)
  // =============================================================
  const pPos = new Float32Array(MAX_PARTICLES * 3);
  const pVel = new Float32Array(MAX_PARTICLES * 3);
  const aColor = new Float32Array(MAX_PARTICLES * 3);
  const aSize = new Float32Array(MAX_PARTICLES);
  const bCol = new Float32Array(MAX_PARTICLES * 3);
  const bSize = new Float32Array(MAX_PARTICLES);
  const pLife = new Float32Array(MAX_PARTICLES);
  const pAge = new Float32Array(MAX_PARTICLES);
  const pGrav = new Float32Array(MAX_PARTICLES);
  const pDrag = new Float32Array(MAX_PARTICLES);
  let pCursor = 0;
  let pAnyActive = false;

  const particleGeometry = track(new THREE.BufferGeometry());
  const posAttr = new THREE.BufferAttribute(pPos, 3).setUsage(THREE.DynamicDrawUsage);
  const colAttr = new THREE.BufferAttribute(aColor, 3).setUsage(THREE.DynamicDrawUsage);
  const sizeAttr = new THREE.BufferAttribute(aSize, 1).setUsage(THREE.DynamicDrawUsage);
  particleGeometry.setAttribute("position", posAttr);
  particleGeometry.setAttribute("aColor", colAttr);
  particleGeometry.setAttribute("aSize", sizeAttr);
  particleGeometry.setDrawRange(0, preset.cap);

  const particleMaterial = track(new THREE.ShaderMaterial({
    uniforms: { uScale: { value: 600 } },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSize;
      uniform float uScale;
      varying vec3 vColor;
      void main() {
        vColor = aColor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uScale / max(0.1, -mv.z), 0.0, 96.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = dot(c, c) * 4.0;
        if (d > 1.0) discard;
        float a = (1.0 - d);
        a *= a;
        gl_FragColor = vec4(vColor * a, 1.0);
        ${SHADER_TAIL}
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  }));

  const points = new THREE.Points(particleGeometry, particleMaterial);
  points.frustumCulled = false;
  points.renderOrder = 5;
  // calcula a escala do tamanho em pixels a partir do renderer/câmera atuais
  points.onBeforeRender = (renderer, _scene, cam) => {
    if (!cam.isPerspectiveCamera) return;
    renderer.getDrawingBufferSize(_size);
    particleMaterial.uniforms.uScale.value = _size.y / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2));
  };
  root.add(points);

  function emit(px, py, pz, vx, vy, vz, r, g, b, size, life, grav = 0, drag = 0) {
    const i = pCursor;
    pCursor = (pCursor + 1) % preset.cap;
    const i3 = i * 3;
    pPos[i3] = px; pPos[i3 + 1] = py; pPos[i3 + 2] = pz;
    pVel[i3] = vx; pVel[i3 + 1] = vy; pVel[i3 + 2] = vz;
    bCol[i3] = r; bCol[i3 + 1] = g; bCol[i3 + 2] = b;
    bSize[i] = size;
    pLife[i] = life;
    pAge[i] = 0;
    pGrav[i] = grav;
    pDrag[i] = drag;
    pAnyActive = true;
  }

  /** Direção aleatória num cone em torno de (nx,ny,nz); resultado em _d. */
  function coneDir(nx, ny, nz, spread) {
    return _d.set(nx + random(-1, 1) * spread, ny + random(-1, 1) * spread, nz + random(-1, 1) * spread).normalize();
  }

  function clearParticles() {
    pLife.fill(0);
    aSize.fill(0);
    aColor.fill(0);
    sizeAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    pAnyActive = false;
  }

  function updateParticles(dt) {
    if (!pAnyActive) return;
    let any = false;
    const cap = MAX_PARTICLES;
    for (let i = 0; i < cap; i++) {
      const life = pLife[i];
      if (life <= 0) continue;
      const age = pAge[i] + dt;
      const i3 = i * 3;
      if (age >= life) {
        pLife[i] = 0;
        aSize[i] = 0;
        aColor[i3] = aColor[i3 + 1] = aColor[i3 + 2] = 0;
        continue;
      }
      any = true;
      pAge[i] = age;
      const t = age / life;
      const damp = 1 / (1 + pDrag[i] * dt);
      pVel[i3] *= damp;
      pVel[i3 + 1] = pVel[i3 + 1] * damp - pGrav[i] * dt;
      pVel[i3 + 2] *= damp;
      pPos[i3] += pVel[i3] * dt;
      pPos[i3 + 1] += pVel[i3 + 1] * dt;
      pPos[i3 + 2] += pVel[i3 + 2] * dt;
      const fade = (1 - t) * (1 - t);
      aColor[i3] = bCol[i3] * fade;
      aColor[i3 + 1] = bCol[i3 + 1] * fade;
      aColor[i3 + 2] = bCol[i3 + 2] * fade;
      aSize[i] = bSize[i] * (1 - t * 0.6);
    }
    pAnyActive = any;
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    sizeAttr.needsUpdate = true;
  }

  // =============================================================
  // Clarões (sprites) - muzzle flash, impactos, mortes
  // =============================================================
  const flashPool = makePool(12, () => {
    const material = track(new THREE.SpriteMaterial({
      map: glowTexture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0
    }));
    const sprite = new THREE.Sprite(material);
    sprite.visible = false;
    sprite.renderOrder = 6;
    root.add(sprite);
    return { active: false, sprite, material, age: 0, dur: 0.1, size: 1, grow: 1, opacity: 1 };
  });

  function spawnFlash(x, y, z, size, dur, color, opacity = 1, grow = 1.5) {
    const slot = flashPool.acquire();
    slot.active = true;
    slot.age = 0;
    slot.dur = dur;
    slot.size = size;
    slot.grow = grow;
    slot.opacity = opacity;
    slot.material.color.copy(color).multiplyScalar(1.6);
    slot.material.rotation = random(0, Math.PI * 2);
    slot.sprite.position.set(x, y, z);
    slot.sprite.scale.setScalar(size);
    slot.sprite.visible = true;
  }

  function updateFlashes(dt) {
    for (const s of flashPool.items) {
      if (!s.active) continue;
      s.age += dt;
      const t = s.age / s.dur;
      if (t >= 1) { s.active = false; s.sprite.visible = false; continue; }
      s.material.opacity = s.opacity * (1 - t) * (1 - t * 0.5);
      s.sprite.scale.setScalar(s.size * (1 + (s.grow - 1) * easeOut(t)));
    }
  }

  // =============================================================
  // Tracers (dois planos cruzados com gradiente; geometria compartilhada)
  // =============================================================
  const tracerGeometry = track(new THREE.BufferGeometry());
  tracerGeometry.setAttribute("position", new THREE.Float32BufferAttribute([
    -0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5,
    0, -0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5
  ], 3));
  // brilho: cauda escura -> cabeça clara; as bordas laterais também esmaecem
  tracerGeometry.setAttribute("color", new THREE.Float32BufferAttribute([0, 0, 1, 1, 0, 0, 1, 1].flatMap((v) => [v, v, v]), 3));
  tracerGeometry.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);

  const tracerPool = makePool(40, () => {
    const material = track(additiveBasic({ vertexColors: true, side: THREE.DoubleSide }));
    const mesh = new THREE.Mesh(tracerGeometry, material);
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.renderOrder = 4;
    root.add(mesh);
    return {
      active: false, mesh, material, age: 0, dur: 0.12, width: 0.03,
      sx: 0, sy: 0, sz: 0, dx: 0, dy: 0, dz: 0, length: 1
    };
  });

  function spawnTracer(sx, sy, sz, ex, ey, ez, color, dur, width, boost = 1.6) {
    const dx = ex - sx, dy = ey - sy, dz = ez - sz;
    const length = Math.hypot(dx, dy, dz);
    if (length < 1e-4) return;
    const slot = tracerPool.acquire();
    slot.active = true;
    slot.age = 0;
    slot.dur = Math.max(0.02, dur);
    slot.width = width;
    slot.sx = sx; slot.sy = sy; slot.sz = sz;
    slot.dx = dx; slot.dy = dy; slot.dz = dz;
    slot.length = length;
    slot.material.color.copy(color).multiplyScalar(boost);
    slot.material.opacity = 1;
    _d.set(dx / length, dy / length, dz / length);
    slot.mesh.quaternion.setFromUnitVectors(Z_AXIS, _d);
    slot.mesh.visible = true;
    updateTracerSlot(slot);
  }

  function updateTracerSlot(s) {
    const p = clamp(s.age / s.dur, 0, 1);
    const head = Math.min(1, p / 0.7);
    const tail = Math.max(0, (p - 0.3) / 0.7);
    const mid = (head + tail) * 0.5;
    s.mesh.position.set(s.sx + s.dx * mid, s.sy + s.dy * mid, s.sz + s.dz * mid);
    const w = s.width * (1 - p * 0.5);
    s.mesh.scale.set(w, w, Math.max(1e-3, (head - tail) * s.length));
    s.material.opacity = 1 - p * p * 0.6;
  }

  function updateTracers(dt) {
    for (const s of tracerPool.items) {
      if (!s.active) continue;
      s.age += dt;
      if (s.age >= s.dur) { s.active = false; s.mesh.visible = false; continue; }
      updateTracerSlot(s);
    }
  }

  // =============================================================
  // Anéis expansivos no chão
  // =============================================================
  const ringGeometry = track(new THREE.RingGeometry(0.82, 1, 56).rotateX(-Math.PI / 2));
  const ringPool = makePool(24, () => {
    const material = track(additiveBasic({ side: THREE.DoubleSide, opacity: 0 }));
    const mesh = new THREE.Mesh(ringGeometry, material);
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.renderOrder = 3;
    root.add(mesh);
    return { active: false, mesh, material, age: 0, dur: 0.5, radius: 1, start: 0.15, alpha: 0.9 };
  });

  function spawnRing(x, y, z, color, radius, dur, start = 0.15, alpha = 0.9) {
    const slot = ringPool.acquire();
    slot.active = true;
    slot.age = 0;
    slot.dur = Math.max(0.05, dur);
    slot.radius = radius;
    slot.start = start;
    slot.alpha = alpha;
    slot.material.color.copy(color).multiplyScalar(1.4);
    slot.mesh.position.set(x, y + 0.04, z);
    slot.mesh.scale.setScalar(Math.max(0.01, radius * start));
    slot.mesh.visible = true;
  }

  function updateRings(dt) {
    for (const s of ringPool.items) {
      if (!s.active) continue;
      s.age += dt;
      const t = s.age / s.dur;
      if (t >= 1) { s.active = false; s.mesh.visible = false; continue; }
      s.mesh.scale.setScalar(s.radius * (s.start + (1 - s.start) * easeOut(t)));
      s.material.opacity = s.alpha * Math.pow(1 - t, 1.3);
    }
  }

  // =============================================================
  // Fantasmas do dash (cápsulas aditivas com delay)
  // =============================================================
  const ghostGeometry = track(new THREE.CapsuleGeometry(0.3, 0.9, 4, 10));
  const ghostPool = makePool(12, () => {
    const material = track(additiveBasic({ opacity: 0 }));
    const mesh = new THREE.Mesh(ghostGeometry, material);
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.renderOrder = 3;
    root.add(mesh);
    return { active: false, mesh, material, age: 0, dur: 0.4, delay: 0, alpha: 0.5 };
  });

  function updateGhosts(dt) {
    for (const s of ghostPool.items) {
      if (!s.active) continue;
      if (s.delay > 0) {
        s.delay -= dt;
        if (s.delay > 0) continue;
        s.mesh.visible = true;
      }
      s.age += dt;
      const t = s.age / s.dur;
      if (t >= 1) { s.active = false; s.mesh.visible = false; continue; }
      s.material.opacity = s.alpha * (1 - t) * (1 - t);
      const k = 1 - t * 0.35;
      s.mesh.scale.set(k, 1, k);
    }
  }

  // =============================================================
  // Domo do "slow" (shader com fresnel + faixas)
  // =============================================================
  const domeGeometry = track(new THREE.SphereGeometry(1, 36, 20));
  const domePool = makePool(4, () => {
    const material = track(new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color() }, uAlpha: { value: 0 }, uTime: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec3 vN; varying vec3 vV; varying float vY;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          vY = position.y;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor; uniform float uAlpha; uniform float uTime;
        varying vec3 vN; varying vec3 vV; varying float vY;
        void main() {
          float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
          float bands = 0.5 + 0.5 * sin(vY * 12.0 - uTime * 3.5);
          float a = (0.06 + rim * 0.85 + bands * 0.07) * uAlpha;
          gl_FragColor = vec4(uColor * (0.8 + rim * 1.2) * a, 1.0);
          ${SHADER_TAIL}
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    }));
    const mesh = new THREE.Mesh(domeGeometry, material);
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.renderOrder = 2;
    root.add(mesh);
    return { active: false, mesh, material, age: 0, dur: 1.6, radius: 3 };
  });

  function updateDomes(dt) {
    for (const s of domePool.items) {
      if (!s.active) continue;
      s.age += dt;
      const t = s.age / s.dur;
      if (t >= 1) { s.active = false; s.mesh.visible = false; continue; }
      const grow = easeOut(Math.min(1, s.age / 0.25));
      const pulse = reduced ? 0 : Math.sin(s.age * 9) * 0.025;
      s.mesh.scale.setScalar(s.radius * (0.2 + 0.8 * grow) * (1 + pulse));
      const fadeOut = 1 - clamp((t - 0.7) / 0.3, 0, 1);
      s.material.uniforms.uAlpha.value = fadeOut * Math.min(1, s.age / 0.12) * (reduced ? 0.7 : 1);
      s.material.uniforms.uTime.value = time;
    }
  }

  // =============================================================
  // Corte (crescente com revelação por shader)
  // =============================================================
  const crescentGeometry = (() => {
    const segments = 28;
    const arc = (Math.PI * 140) / 180;
    const positions = [];
    const uvs = [];
    const indices = [];
    for (let i = 0; i <= segments; i++) {
      const u = i / segments;
      const theta = (u - 0.5) * arc;
      const taper = Math.pow(Math.sin(Math.PI * u), 0.8);
      const outer = 1;
      const inner = 1 - 0.34 * taper;
      positions.push(Math.sin(theta) * outer, 0, Math.cos(theta) * outer);
      positions.push(Math.sin(theta) * inner, 0, Math.cos(theta) * inner);
      uvs.push(u, 0, u, 1);
      if (i < segments) {
        const a = i * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    return track(geometry);
  })();
  const CRESCENT_HALF_ARC = (Math.PI * 70) / 180;

  const crescentPool = makePool(5, () => {
    const material = track(new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color() }, uProgress: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor; uniform float uProgress;
        varying vec2 vUv;
        void main() {
          float s = uProgress * 1.6;
          float head = smoothstep(s, s - 0.12, vUv.x);
          float tail = 0.3 + 0.7 * smoothstep(s - 0.9, s - 0.1, vUv.x);
          float life = 1.0 - smoothstep(0.55, 1.0, uProgress);
          vec3 col = mix(vec3(1.4), uColor * 1.6, smoothstep(0.0, 0.85, vUv.y));
          gl_FragColor = vec4(col * head * tail * life, 1.0);
          ${SHADER_TAIL}
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    }));
    const mesh = new THREE.Mesh(crescentGeometry, material);
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.renderOrder = 4;
    root.add(mesh);
    return { active: false, mesh, material, age: 0, dur: 0.35 };
  });

  function updateCrescents(dt) {
    for (const s of crescentPool.items) {
      if (!s.active) continue;
      s.age += dt;
      const t = s.age / s.dur;
      if (t >= 1) { s.active = false; s.mesh.visible = false; continue; }
      s.material.uniforms.uProgress.value = t;
    }
  }

  // =============================================================
  // Raio (núcleo claro + halo; cilindros abertos ao longo de +Z)
  // =============================================================
  const beamGeometry = track(new THREE.CylinderGeometry(1, 1, 1, 14, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5));
  const beamPool = makePool(4, () => {
    const group = new THREE.Group();
    group.visible = false;
    group.frustumCulled = false;
    const haloMat = track(additiveBasic({ opacity: 0.6, side: THREE.DoubleSide }));
    const coreMat = track(additiveBasic({ opacity: 1, side: THREE.DoubleSide }));
    const halo = new THREE.Mesh(beamGeometry, haloMat);
    const core = new THREE.Mesh(beamGeometry, coreMat);
    halo.frustumCulled = core.frustumCulled = false;
    halo.renderOrder = 4;
    core.renderOrder = 5;
    group.add(halo, core);
    root.add(group);
    return { active: false, group, halo, core, haloMat, coreMat, age: 0, dur: 0.5, range: 10, width: 0.3 };
  });

  function updateBeams(dt) {
    for (const s of beamPool.items) {
      if (!s.active) continue;
      s.age += dt;
      const t = s.age / s.dur;
      if (t >= 1) { s.active = false; s.group.visible = false; continue; }
      const open = Math.min(1, s.age / 0.06);
      const flicker = reduced ? 1 : 1 + 0.12 * Math.sin(s.age * 90);
      const w = s.width * open * (1 - t * t * t) * flicker;
      s.halo.scale.set(w * 1.6, w * 1.6, s.range);
      s.core.scale.set(w * 0.45, w * 0.45, s.range);
      s.haloMat.opacity = 0.55 * (1 - t * t);
      s.coreMat.opacity = 1 - t * t * t;
    }
  }

  // =============================================================
  // Spinners (anéis giratórios 3D)
  // =============================================================
  const spinGeometry = track(new THREE.TorusGeometry(1, 0.03, 6, 56));
  const spinPool = makePool(9, () => {
    const material = track(additiveBasic({ opacity: 0 }));
    const mesh = new THREE.Mesh(spinGeometry, material);
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.renderOrder = 4;
    root.add(mesh);
    return { active: false, mesh, material, age: 0, dur: 0.7, radius: 1.4, speed: 8, tilt: 0 };
  });

  function updateSpinners(dt) {
    for (const s of spinPool.items) {
      if (!s.active) continue;
      s.age += dt;
      const t = s.age / s.dur;
      if (t >= 1) { s.active = false; s.mesh.visible = false; continue; }
      const scale = s.radius * (0.3 + 0.7 * easeOut(Math.min(1, t * 1.6)));
      s.mesh.scale.setScalar(scale);
      s.mesh.rotation.set(Math.PI / 2 + s.tilt, s.age * s.speed, 0, "YXZ");
      s.material.opacity = Math.pow(1 - t, 1.2);
    }
  }

  // =============================================================
  // Emissores (heal em espiral)
  // =============================================================
  const emitterPool = makePool(6, () => ({
    active: false, age: 0, dur: 1.4, x: 0, y: 0, z: 0, r: 1, g: 1, b: 1, radius: 1.2, acc: 0
  }));

  function updateEmitters(dt) {
    for (const e of emitterPool.items) {
      if (!e.active) continue;
      e.age += dt;
      if (e.age >= e.dur) { e.active = false; continue; }
      e.acc += 46 * mult() * dt;
      while (e.acc >= 1) {
        e.acc -= 1;
        const k = e.age / e.dur;
        const angle = e.age * 8 + e.acc * 3.1;
        const rr = e.radius * (0.55 + 0.35 * Math.sin(e.age * 4)) * (1 - k * 0.3);
        emit(
          e.x + Math.cos(angle) * rr, e.y + 0.05, e.z + Math.sin(angle) * rr,
          -Math.sin(angle) * 0.5, random(1.6, 2.6), Math.cos(angle) * 0.5,
          e.r * 1.4, e.g * 1.4, e.b * 1.4, random(0.1, 0.18), random(0.6, 0.9), 0, 0.4
        );
      }
    }
  }

  // =============================================================
  // Brilho persistente da spike
  // =============================================================
  const SPIKE_COLOR = new THREE.Color(0xef704a);
  const spikePool = makePool(3, () => {
    const spriteMat = track(new THREE.SpriteMaterial({
      map: glowTexture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0
    }));
    const sprite = new THREE.Sprite(spriteMat);
    sprite.visible = false;
    sprite.renderOrder = 6;
    const rings = [0, 1].map(() => {
      const mat = track(additiveBasic({ side: THREE.DoubleSide, opacity: 0 }));
      const mesh = new THREE.Mesh(ringGeometry, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.renderOrder = 3;
      root.add(mesh);
      return { mesh, mat };
    });
    root.add(sprite);
    return { active: false, sprite, spriteMat, rings, x: 0, y: 0, z: 0, age: 0, fade: 1, stopping: false, gen: 0, sparkAcc: 0 };
  });
  let spikeGen = 0;

  function releaseSpike(s) {
    s.active = false;
    s.sprite.visible = false;
    for (const r of s.rings) r.mesh.visible = false;
  }

  function updateSpikes(dt) {
    for (const s of spikePool.items) {
      if (!s.active) continue;
      s.age += dt;
      if (s.stopping) {
        s.fade -= dt / 0.3;
        if (s.fade <= 0) { releaseSpike(s); continue; }
      }
      const beat = reduced ? 0.8 : 0.65 + 0.35 * Math.abs(Math.sin(s.age * 4.2));
      s.spriteMat.opacity = 0.8 * beat * s.fade;
      s.sprite.scale.setScalar(0.9 + beat * 0.3);
      for (let i = 0; i < 2; i++) {
        const r = s.rings[i];
        const phase = ((s.age / 1.3) + i * 0.5) % 1;
        const radius = 0.25 + 1.5 * easeOut(phase);
        r.mesh.scale.setScalar(radius);
        r.mat.opacity = (reduced ? 0.35 : 0.8) * Math.pow(1 - phase, 1.4) * s.fade;
      }
      if (!reduced) {
        s.sparkAcc += dt * 6 * mult();
        while (s.sparkAcc >= 1) {
          s.sparkAcc -= 1;
          const a = random(0, Math.PI * 2);
          emit(s.x + Math.cos(a) * 0.15, s.y + 0.15, s.z + Math.sin(a) * 0.15,
            random(-0.3, 0.3), random(0.8, 1.6), random(-0.3, 0.3),
            1.8, 0.6, 0.3, random(0.05, 0.1), random(0.6, 1), 0, 0.6);
        }
      }
    }
  }

  // =============================================================
  // API pública
  // =============================================================
  function attach() {
    if (disposed) return;
    if (root.parent !== scene) scene.add(root);
  }
  attach();

  function releaseAll() {
    for (const s of flashPool.items) { s.active = false; s.sprite.visible = false; }
    for (const s of tracerPool.items) { s.active = false; s.mesh.visible = false; }
    for (const s of ringPool.items) { s.active = false; s.mesh.visible = false; }
    for (const s of ghostPool.items) { s.active = false; s.mesh.visible = false; }
    for (const s of domePool.items) { s.active = false; s.mesh.visible = false; }
    for (const s of crescentPool.items) { s.active = false; s.mesh.visible = false; }
    for (const s of beamPool.items) { s.active = false; s.group.visible = false; }
    for (const s of spinPool.items) { s.active = false; s.mesh.visible = false; }
    for (const s of emitterPool.items) s.active = false;
    for (const s of spikePool.items) releaseSpike(s);
    clearParticles();
  }

  function setupDirection(direction) {
    // normaliza para _d sem alterar o vetor recebido; fallback para +Z
    if (direction && direction.lengthSq() > 1e-8) return _d.copy(direction).normalize();
    return _d.set(0, 0, 1);
  }

  return {
    attach,

    muzzleFlash(origin, direction, color) {
      const col = pickColor(color);
      const dir = setupDirection(direction);
      const dx = dir.x, dy = dir.y, dz = dir.z;
      const r = col.r, g = col.g, b = col.b;
      const fm = flashMul();
      const ox = origin.x + dx * 0.12, oy = origin.y + dy * 0.12, oz = origin.z + dz * 0.12;
      spawnFlash(ox, oy, oz, random(0.45, 0.65) * (reduced ? 0.6 : 1), 0.07, col, fm);
      spawnTracer(origin.x, origin.y, origin.z, origin.x + dx * 0.8, origin.y + dy * 0.8, origin.z + dz * 0.8, col, 0.06, 0.13 * (reduced ? 0.6 : 1), 1.8 * fm + 0.3);
      for (let i = 0, n = cnt(5); i < n; i++) {
        coneDir(dx, dy, dz, 0.35);
        const sp = random(4, 10);
        emit(ox, oy, oz, _d.x * sp, _d.y * sp, _d.z * sp, r * 2 + 0.4, g * 2 + 0.4, b * 2 + 0.3, random(0.03, 0.06), random(0.1, 0.22), 4, 3);
      }
    },

    tracer(start, end, color, duration = 0.12) {
      const col = pickColor(color);
      spawnTracer(start.x, start.y, start.z, end.x, end.y, end.z, col, duration, reduced ? 0.025 : 0.035);
    },

    impact(point, normal, color, { kind = "wall" } = {}) {
      const col = pickColor(color);
      const r = col.r, g = col.g, b = col.b;
      const nx = normal ? normal.x : 0, ny = normal ? normal.y : 1, nz = normal ? normal.z : 0;
      const px = point.x + nx * 0.03, py = point.y + ny * 0.03, pz = point.z + nz * 0.03;
      if (kind === "flesh") {
        // gotas estilizadas: pesadas, caem rápido
        for (let i = 0, n = cnt(10); i < n; i++) {
          coneDir(nx, ny, nz, 0.9);
          const sp = random(2, 5.5);
          emit(px, py, pz, _d.x * sp, _d.y * sp + 1, _d.z * sp, r * 1.5 + 0.2, g * 1.2, b * 1.2, random(0.06, 0.13), random(0.3, 0.6), 14, 0.5);
        }
        spawnFlash(px, py, pz, 0.4, 0.09, col, 0.7 * flashMul());
      } else {
        for (let i = 0, n = cnt(8); i < n; i++) {
          coneDir(nx, ny, nz, 0.7);
          const sp = random(3, 8);
          emit(px, py, pz, _d.x * sp, _d.y * sp, _d.z * sp, r * 1.2 + 0.7, g * 1.2 + 0.6, b * 1.2 + 0.5, random(0.035, 0.07), random(0.2, 0.42), 9, 2);
        }
        // poeira: lenta, grande, tom apagado
        for (let i = 0, n = cnt(4); i < n; i++) {
          coneDir(nx, ny, nz, 0.5);
          const sp = random(0.4, 1.3);
          emit(px, py, pz, _d.x * sp, _d.y * sp + 0.2, _d.z * sp, r * 0.3 + 0.12, g * 0.3 + 0.12, b * 0.3 + 0.12, random(0.22, 0.4), random(0.5, 0.85), -0.2, 2.5);
        }
        spawnFlash(px, py, pz, 0.35, 0.07, col, 0.8 * flashMul());
      }
    },

    ring(position, color, radius = 1.1, duration = 0.5) {
      spawnRing(position.x, position.y, position.z, pickColor(color), radius, duration);
    },

    burst(position, color, count = 12, speed = 4) {
      const col = pickColor(color);
      const r = col.r, g = col.g, b = col.b;
      for (let i = 0, n = cnt(count); i < n; i++) {
        _d.set(random(-1, 1), random(-0.3, 1), random(-1, 1)).normalize();
        const sp = speed * random(0.4, 1);
        emit(position.x, position.y, position.z, _d.x * sp, _d.y * sp, _d.z * sp, r * 1.6, g * 1.6, b * 1.6, random(0.06, 0.14), random(0.35, 0.7), 5, 1.5);
      }
    },

    abilityEffect(kind, position, direction, color, { radius, range, duration } = {}) {
      const col = pickColor(color);
      const r = col.r, g = col.g, b = col.b;
      const px = position.x, py = position.y, pz = position.z;
      const dir = setupDirection(direction);
      const dx = dir.x, dy = dir.y, dz = dir.z;

      switch (kind) {
        case "dash": {
          const len = range ?? 5;
          const dur = duration ?? 0.45;
          const flatLen = Math.hypot(dx, dz) || 1;
          // fantasmas lineares com atraso crescente
          const ghosts = reduced ? 3 : 6;
          for (let i = 0; i < ghosts; i++) {
            const t = i / ghosts;
            const s = ghostPool.acquire();
            s.active = true; s.age = 0; s.dur = dur * 0.8; s.delay = t * dur * 0.3;
            s.alpha = 0.45 * (reduced ? 0.6 : 1);
            s.material.color.copy(col).multiplyScalar(1.3);
            s.mesh.position.set(px + dx * len * t, py + 0.9 + dy * len * t, pz + dz * len * t);
            s.mesh.rotation.set(0, Math.atan2(dx, dz), 0);
            s.mesh.scale.set(1, 1, 1);
            s.material.opacity = 0;
            s.mesh.visible = false;
          }
          // listras de velocidade
          for (let i = 0, n = reduced ? 2 : 5; i < n; i++) {
            const ox = (random(-1, 1)) * 0.5, oy = random(0.2, 1.6), oz = random(-1, 1) * 0.5;
            const sx = px - dz / flatLen * ox, sz = pz + dx / flatLen * ox;
            spawnTracer(sx, py + oy + oz * 0, sz, sx + dx * len, py + oy + dy * len, sz + dz * len, col, dur * 0.7, random(0.05, 0.14), 1.2);
          }
          for (let i = 0, n = cnt(18); i < n; i++) {
            const t = random(0, 1);
            emit(px + dx * len * t, py + random(0.1, 1.7), pz + dz * len * t, random(-0.5, 0.5), random(0, 0.6), random(-0.5, 0.5),
              r * 1.5, g * 1.5, b * 1.5, random(0.06, 0.12), random(0.3, 0.6), 0, 2);
          }
          spawnRing(px, py, pz, col, 1.0, 0.35);
          spawnRing(px + dx * len, py + dy * len, pz + dz * len, col, 0.8, 0.35);
          break;
        }

        case "slow": {
          const rad = radius ?? 3;
          const dur = duration ?? 1.6;
          const s = domePool.acquire();
          s.active = true; s.age = 0; s.dur = dur; s.radius = rad;
          s.material.uniforms.uColor.value.copy(col);
          s.material.uniforms.uAlpha.value = 0;
          s.mesh.position.set(px, py, pz);
          s.mesh.scale.setScalar(0.01);
          s.mesh.visible = true;
          spawnRing(px, py, pz, col, rad, 0.7, 0.1, 0.9);
          spawnRing(px, py, pz, col, rad * 0.65, dur * 0.9, 0.9, 0.5);
          for (let i = 0, n = cnt(18); i < n; i++) {
            const a = random(0, Math.PI * 2), rr = rad * Math.sqrt(random(0.1, 1));
            emit(px + Math.cos(a) * rr, py + random(0.1, rad * 0.8), pz + Math.sin(a) * rr, random(-0.2, 0.2), random(0.1, 0.5), random(-0.2, 0.2),
              r * 1.3, g * 1.3, b * 1.3, random(0.07, 0.14), random(0.8, 1.4), 0, 0.5);
          }
          break;
        }

        case "heal": {
          const e = emitterPool.acquire();
          e.active = true; e.age = 0; e.acc = 0;
          e.dur = duration ?? 1.4;
          e.x = px; e.y = py; e.z = pz;
          e.r = r; e.g = g; e.b = b;
          e.radius = radius ?? 0.9;
          spawnRing(px, py, pz, col, (radius ?? 0.9) * 1.8, 0.7);
          spawnRing(px, py, pz, col, (radius ?? 0.9) * 1.1, 0.9, 0.3, 0.7);
          spawnFlash(px, py + 0.6, pz, 1.2, 0.3, col, 0.5 * flashMul());
          break;
        }

        case "slash": {
          const rad = radius ?? 2.2;
          const s = crescentPool.acquire();
          s.active = true; s.age = 0; s.dur = duration ?? 0.35;
          s.material.uniforms.uColor.value.copy(col);
          s.material.uniforms.uProgress.value = 0;
          // yaw na direção do golpe + inclinação (roll) para corte diagonal
          _e.set(0, Math.atan2(dx, dz), random(-0.5, 0.5), "YXZ");
          s.mesh.quaternion.setFromEuler(_e);
          s.mesh.position.set(px, py + 1.1, pz);
          s.mesh.scale.setScalar(rad);
          s.mesh.visible = true;
          s.mesh.updateMatrix();
          for (let i = 0, n = cnt(12); i < n; i++) {
            const theta = random(-CRESCENT_HALF_ARC, CRESCENT_HALF_ARC);
            _v.set(Math.sin(theta), 0, Math.cos(theta)).applyMatrix4(s.mesh.matrix);
            emit(_v.x, _v.y, _v.z, dx * random(1, 3) + random(-1, 1), random(-0.5, 1), dz * random(1, 3) + random(-1, 1),
              r * 1.6 + 0.4, g * 1.6 + 0.4, b * 1.6 + 0.4, random(0.05, 0.1), random(0.2, 0.45), 2, 2);
          }
          break;
        }

        case "spin": {
          const rad = radius ?? 1.4;
          const dur = duration ?? 0.7;
          const heights = [0.3, 0.9, 1.5];
          for (let i = 0; i < 3; i++) {
            const s = spinPool.acquire();
            s.active = true; s.age = 0; s.dur = dur; s.radius = rad * (1 - i * 0.12);
            s.speed = (i % 2 === 0 ? 1 : -1) * (9 + i * 2);
            s.tilt = (i - 1) * 0.25;
            s.material.color.copy(col).multiplyScalar(1.5);
            s.mesh.position.set(px, py + heights[i], pz);
            s.mesh.visible = true;
          }
          spawnRing(px, py, pz, col, rad * 1.3, dur * 0.8);
          for (let i = 0, n = cnt(14); i < n; i++) {
            const a = random(0, Math.PI * 2);
            emit(px + Math.cos(a) * rad * 0.6, py + random(0.2, 1.6), pz + Math.sin(a) * rad * 0.6,
              Math.cos(a + 1.57) * 3, random(-0.3, 0.6), Math.sin(a + 1.57) * 3,
              r * 1.6, g * 1.6, b * 1.6, random(0.05, 0.1), random(0.3, 0.55), 0, 2);
          }
          break;
        }

        case "beam": {
          const len = range ?? 12;
          const s = beamPool.acquire();
          s.active = true; s.age = 0; s.dur = duration ?? 0.5; s.range = len;
          s.width = clamp(radius ?? 0.3, 0.08, 1.2);
          s.haloMat.color.copy(col).multiplyScalar(1.4);
          s.coreMat.color.setRGB(1.6, 1.6, 1.6);
          s.group.position.set(px, py, pz);
          s.group.quaternion.setFromUnitVectors(Z_AXIS, dir);
          s.halo.scale.set(0.001, 0.001, len);
          s.core.scale.set(0.001, 0.001, len);
          s.group.visible = true;
          spawnFlash(px, py, pz, 1.3, 0.2, col, 0.8 * flashMul());
          const ex = px + dx * len, ey = py + dy * len, ez = pz + dz * len;
          spawnFlash(ex, ey, ez, 1.6, 0.3, col, 0.8 * flashMul());
          for (let i = 0, n = cnt(14); i < n; i++) {
            _d.set(random(-1, 1), random(-1, 1), random(-1, 1)).normalize();
            const sp = random(2, 6);
            emit(ex, ey, ez, _d.x * sp, _d.y * sp, _d.z * sp, r * 1.6 + 0.3, g * 1.6 + 0.3, b * 1.6 + 0.3, random(0.06, 0.12), random(0.3, 0.6), 4, 2);
          }
          break;
        }

        default:
          // tipo desconhecido: pelo menos um anel + explosão
          spawnRing(px, py, pz, col, radius ?? 1.2, 0.5);
          break;
      }
    },

    death(position, color) {
      const col = pickColor(color);
      const r = col.r, g = col.g, b = col.b;
      const px = position.x, py = position.y, pz = position.z;
      for (let i = 0, n = cnt(30); i < n; i++) {
        _d.set(random(-1, 1), random(-0.2, 1.2), random(-1, 1)).normalize();
        const sp = random(2, 7);
        emit(px, py + 0.9, pz, _d.x * sp, _d.y * sp, _d.z * sp, r * 1.7 + 0.2, g * 1.7 + 0.2, b * 1.7 + 0.2, random(0.07, 0.17), random(0.5, 1.0), 7, 1.2);
      }
      for (let i = 0, n = cnt(8); i < n; i++) {
        emit(px + random(-0.3, 0.3), py + 0.3, pz + random(-0.3, 0.3), random(-0.3, 0.3), random(1.5, 3.5), random(-0.3, 0.3),
          1.2, 1.2, 1.2, random(0.1, 0.18), random(0.7, 1.1), 1, 0.8);
      }
      spawnFlash(px, py + 0.9, pz, 2.2, 0.28, col, 0.85 * flashMul(), 1.8);
      spawnRing(px, py, pz, col, 1.8, 0.55);
      spawnRing(px, py, pz, col, 1.1, 0.4, 0.3, 0.7);
    },

    spikeGlow(position) {
      const s = spikePool.acquire();
      if (s.active) releaseSpike(s);
      s.active = true;
      s.stopping = false;
      s.fade = 1;
      s.age = 0;
      s.sparkAcc = 0;
      s.gen = ++spikeGen;
      s.x = position.x; s.y = position.y; s.z = position.z;
      s.spriteMat.color.copy(SPIKE_COLOR).multiplyScalar(1.5);
      s.sprite.position.set(s.x, s.y + 0.25, s.z);
      s.sprite.visible = true;
      for (const r of s.rings) {
        r.mat.color.copy(SPIKE_COLOR).multiplyScalar(1.5);
        r.mesh.position.set(s.x, s.y + 0.05, s.z);
        r.mesh.visible = true;
      }
      const gen = s.gen;
      return {
        stop() {
          if (s.active && s.gen === gen) s.stopping = true;
        }
      };
    },

    update(delta) {
      if (disposed) return;
      const dt = clamp(delta, 0, 0.1);
      time += dt;
      updateParticles(dt);
      updateFlashes(dt);
      updateTracers(dt);
      updateRings(dt);
      updateGhosts(dt);
      updateDomes(dt);
      updateCrescents(dt);
      updateBeams(dt);
      updateSpinners(dt);
      updateEmitters(dt);
      updateSpikes(dt);
    },

    clear: releaseAll,

    setQuality(name) {
      if (!(name in QUALITY_PRESETS)) return;
      qualityName = name;
      preset = QUALITY_PRESETS[name];
      particleGeometry.setDrawRange(0, preset.cap);
      // descarta partículas fora do novo limite
      for (let i = preset.cap; i < MAX_PARTICLES; i++) { pLife[i] = 0; aSize[i] = 0; }
      if (pCursor >= preset.cap) pCursor = 0;
      sizeAttr.needsUpdate = true;
    },

    setReducedMotion(value) {
      reduced = !!value;
    },

    get quality() { return qualityName; },

    dispose() {
      if (disposed) return;
      releaseAll();
      disposed = true;
      if (root.parent) root.parent.remove(root);
      for (const resource of disposables) resource.dispose();
      disposables.length = 0;
    }
  };
}

import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { clamp, random } from "../core/utils.js";

/**
 * Shader final (roda em espaço linear, ANTES do OutputPass):
 * vinheta + aberração cromática + tint de kick (dano / cura / acerto).
 */
const FXShader = {
  name: "AnimeStrikeFXShader",
  uniforms: {
    tDiffuse: { value: null },
    uVignette: { value: 0.3 },
    uAberration: { value: 0 },
    uDamage: { value: 0 },
    uHeal: { value: 0 },
    uHit: { value: 0 },
    uShake: { value: new THREE.Vector2() }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uVignette;
    uniform float uAberration;
    uniform float uDamage;
    uniform float uHeal;
    uniform float uHit;
    uniform vec2 uShake;
    varying vec2 vUv;
    void main() {
      vec2 uv = vUv + uShake;
      vec2 c = uv - 0.5;
      float dist = length(c) * 1.4142;
      float ab = uAberration + uHit * 0.01;
      vec4 tex = texture2D(tDiffuse, uv);
      vec3 col = tex.rgb;
      if (ab > 0.00001) {
        vec2 off = c * ab * (0.4 + dist);
        col.r = texture2D(tDiffuse, uv + off).r;
        col.b = texture2D(tDiffuse, uv - off).b;
      }
      // vinheta suave
      float edge = smoothstep(0.35, 1.1, dist);
      col *= 1.0 - smoothstep(0.55, 1.15, dist) * uVignette;
      // dano: vermelho pulsando nas bordas
      col = mix(col, vec3(1.0, 0.06, 0.07), edge * edge * uDamage * 0.8);
      col += vec3(0.9, 0.02, 0.03) * edge * uDamage * 0.15;
      // cura: verde-água nas bordas
      col = mix(col, vec3(0.2, 0.62, 0.5), edge * uHeal * 0.55);
      // micro-flash de acerto
      col += vec3(1.0, 0.95, 0.9) * uHit * 0.05;
      gl_FragColor = vec4(col, tex.a);
    }
  `
};

const QUALITY = {
  // bloomScale = fração da resolução usada pelo bloom; null = sem composer
  low: null,
  medium: { bloomScale: 0.5, strength: 0.3, aberration: 0, vignette: 0.28 },
  high: { bloomScale: 1, strength: 0.4, aberration: 0.0006, vignette: 0.3 }
};

export function createPostFX(renderer, scene, camera) {
  let activeCamera = camera;
  let quality = "high";
  let enabled = true;
  let reducedMotion = false;
  let time = 0;

  // estado dos kicks (0..1.5), decaem sozinhos em render()
  const kicks = { damage: 0, hit: 0, ability: 0, heal: 0 };
  const DECAY = { damage: 1.5, hit: 7, ability: 3.2, heal: 1.8 };

  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  {
    const size = renderer.getSize(new THREE.Vector2());
    width = size.x || 1;
    height = size.y || 1;
    pixelRatio = renderer.getPixelRatio();
  }

  let composer = null;
  let renderPass = null;
  let bloomPass = null;
  let fxPass = null;
  let outputPass = null;
  let disposed = false;

  /** Cria o composer sob demanda (qualidade "low" nunca paga esse custo). */
  function ensureComposer() {
    if (composer) return;
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    composer = new EffectComposer(renderer, target);
    composer.setPixelRatio(pixelRatio);
    composer.setSize(width, height);
    renderPass = new RenderPass(scene, activeCamera);
    bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.4, 0.25, 1.0);
    fxPass = new ShaderPass(FXShader);
    outputPass = new OutputPass();
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(fxPass);
    composer.addPass(outputPass);
    applyBloomSize();
  }

  /** Bloom em meia resolução no modo medium: sobrescreve apenas o tamanho interno do bloom. */
  function applyBloomSize() {
    if (!bloomPass) return;
    const q = QUALITY[quality] || QUALITY.high;
    const scale = q.bloomScale ?? 1;
    const w = Math.max(2, Math.floor(width * pixelRatio * scale));
    const h = Math.max(2, Math.floor(height * pixelRatio * scale));
    UnrealBloomPass.prototype.setSize.call(bloomPass, w, h);
  }

  function usesComposer() {
    return enabled && QUALITY[quality] !== null && !disposed;
  }

  function decayKicks(delta) {
    for (const key in kicks) {
      if (kicks[key] > 0) kicks[key] = Math.max(0, kicks[key] - DECAY[key] * delta);
    }
  }

  function render(delta = 1 / 60) {
    delta = clamp(delta, 0, 0.1);
    decayKicks(delta);
    time += delta;

    if (!usesComposer()) {
      renderer.render(scene, activeCamera);
      return;
    }
    ensureComposer();
    const q = QUALITY[quality];
    const u = fxPass.uniforms;
    const rm = reducedMotion;

    // dano: pulsa (ou fica estável com movimento reduzido)
    const pulse = rm ? 0.85 : 0.72 + 0.28 * Math.sin(time * 16);
    u.uDamage.value = Math.min(1, kicks.damage) * pulse;
    u.uHeal.value = Math.min(1, kicks.heal);
    u.uHit.value = Math.min(1, kicks.hit) * (rm ? 0.25 : 1);
    u.uVignette.value = q.vignette;
    // aberração base só no "high"; a parte dinâmica (hit) some com movimento reduzido
    u.uAberration.value = rm ? q.aberration * 0.5 : q.aberration + Math.min(1, kicks.hit) * 0.0035;
    const shake = rm ? 0 : Math.min(1, kicks.damage) * 0.0035;
    u.uShake.value.set(shake ? random(-shake, shake) : 0, shake ? random(-shake, shake) : 0);

    bloomPass.strength = q.strength + Math.min(1, kicks.ability) * (rm ? 0.25 : 0.7);
    bloomPass.radius = 0.25;
    bloomPass.threshold = 1.0;

    renderPass.camera = activeCamera;
    composer.render(delta);
  }

  return {
    render,

    setSize(w, h, pr = pixelRatio) {
      width = Math.max(1, w);
      height = Math.max(1, h);
      pixelRatio = pr || 1;
      if (composer) {
        composer.setPixelRatio(pixelRatio);
        composer.setSize(width, height);
        applyBloomSize();
      }
    },

    setQuality(value) {
      if (!(value in QUALITY)) return;
      quality = value;
      applyBloomSize();
    },

    setEnabled(value) {
      enabled = !!value;
    },

    setReducedMotion(value) {
      reducedMotion = !!value;
    },

    setCamera(nextCamera) {
      if (nextCamera) activeCamera = nextCamera;
    },

    /** kind: 'damage' | 'hit' | 'ability' | 'heal' */
    kick(kind, intensity = 1) {
      if (!(kind in kicks)) return;
      kicks[kind] = Math.min(1.5, Math.max(kicks[kind], intensity));
    },

    dispose() {
      disposed = true;
      if (composer) {
        composer.dispose();
        composer = renderPass = bloomPass = fxPass = outputPass = null;
      }
    }
  };
}

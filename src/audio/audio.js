// Motor de áudio 100% procedural (Web Audio API) com som espacial 3D.
// Sem arquivos de áudio: tudo é sintetizado com osciladores, ruído filtrado e envelopes.
// Todos os métodos viram no-op silencioso se o AudioContext não existir ou não estiver rodando.

const MAX_VOICES = 32;
const VOICE_RESERVE = 8; // vagas extras só para sons importantes
const PRIORITY = new Set(['kill', 'headshot', 'spike-explode', 'spike-plant', 'spike-defuse', 'round-start', 'round-win', 'round-lose', 'death', 'hurt']);
const NO_VOL_SCALE = new Set(['spike-beep']); // intensity = urgência, não volume

// Intervalo mínimo (ms) entre disparos do mesmo nome.
const THROTTLE = {
  step: 90, hit: 30, headshot: 30, 'ui-hover': 40, 'ui-click': 30, hurt: 60, knife: 80,
  'shot-pistol': 25, 'shot-rifle': 25, 'shot-smg': 25, 'shot-shotgun': 40, 'shot-sniper': 40, 'shot-heavy': 25,
  empty: 80, 'spike-beep': 40,
};
const DEFAULT_THROTTLE = 15;

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const num = (x, d) => (typeof x === 'number' && isFinite(x) ? x : d);

// Frequência (Hz) de uma nota MIDI.
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Configuração das trilhas: acordes (notas MIDI), progressão e andamento.
const MUSIC = {
  menu: {
    bpm: 72, padType: 'triangle', cutoff: 700, padVol: 0.5, pulseVol: 0.0, pulseNote: 45,
    chords: [[45, 52, 57], [41, 48, 53], [48, 55, 60], [43, 50, 55]], chordSteps: 16,
  },
  match: {
    bpm: 92, padType: 'sawtooth', cutoff: 900, padVol: 0.35, pulseVol: 0.35, pulseNote: 33,
    chords: [[45, 52, 57], [45, 52, 59], [41, 48, 55], [43, 50, 57]], chordSteps: 16,
  },
  tension: {
    bpm: 132, padType: 'sawtooth', cutoff: 1400, padVol: 0.3, pulseVol: 0.5, pulseNote: 40,
    chords: [[52, 59, 64], [52, 58, 64], [50, 57, 62], [51, 58, 63]], chordSteps: 16,
  },
};

export function createAudio() {
  const Ctor = typeof window !== 'undefined' ? (window.AudioContext || window.webkitAudioContext) : null;

  let ctx = null;
  let master = null, comp = null, sfxBus = null, musicBus = null;
  let noiseBuf = null;
  let activeVoices = 0;
  let disposed = false;
  let enabled = true;
  const vol = { master: 0.8, sfx: 1, music: 0.35 };
  const lastPlay = Object.create(null);

  // Estado da música.
  let wantedMode = null;       // modo pedido pelo jogo (pode vir antes do unlock)
  let musicState = null;       // { mode, cfg, gain, step, next }
  let musicTimer = null;
  const fading = new Set();    // ganhos de música em fade-out

  const safe = (fn) => { try { return fn(); } catch (_) { return undefined; } };
  const ready = () => !disposed && ctx && ctx.state === 'running';

  // ---------- Inicialização ----------
  function buildGraph() {
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.knee.value = 12; comp.ratio.value = 6;
    comp.attack.value = 0.003; comp.release.value = 0.2;
    master = ctx.createGain();
    sfxBus = ctx.createGain();
    musicBus = ctx.createGain();
    sfxBus.connect(master);
    musicBus.connect(master);
    master.connect(comp);
    comp.connect(ctx.destination);
    applyVolumes(true);

    // Um único buffer de ruído branco (2 s) reaproveitado por todos os sons.
    const len = Math.floor(ctx.sampleRate * 2);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }

  function applyVolumes(immediate) {
    if (!ctx || !master) return;
    const t = ctx.currentTime;
    const set = (g, v) => {
      if (immediate) g.gain.value = v; else g.gain.setTargetAtTime(v, t, 0.03);
    };
    set(master, enabled ? clamp01(vol.master) : 0);
    set(sfxBus, clamp01(vol.sfx));
    set(musicBus, clamp01(vol.music));
  }

  function unlock() {
    safe(() => {
      if (disposed || !Ctor) return;
      if (!ctx) {
        ctx = new Ctor({ latencyHint: 'interactive' });
        buildGraph();
        ctx.onstatechange = () => { if (ready()) applyMusic(); };
      }
      if (ctx.state !== 'running') {
        const p = ctx.resume();
        if (p && p.then) p.then(() => applyMusic()).catch(() => {});
      } else {
        applyMusic();
      }
    });
  }

  function setVolumes(v = {}) {
    safe(() => {
      if (v.master != null) vol.master = clamp01(num(v.master, vol.master));
      if (v.sfx != null) vol.sfx = clamp01(num(v.sfx, vol.sfx));
      if (v.music != null) vol.music = clamp01(num(v.music, vol.music));
      applyVolumes(false);
    });
  }

  function setEnabled(b) {
    safe(() => { enabled = !!b; applyVolumes(false); });
  }

  // ---------- Listener 3D ----------
  function setListener(camera) {
    if (!ready() || !camera || !camera.matrixWorld) return;
    safe(() => {
      const e = camera.matrixWorld.elements;
      const l = ctx.listener;
      // posição = coluna 4; forward = -Z local; up = +Y local
      if (l.positionX) {
        l.positionX.value = e[12]; l.positionY.value = e[13]; l.positionZ.value = e[14];
        l.forwardX.value = -e[8]; l.forwardY.value = -e[9]; l.forwardZ.value = -e[10];
        l.upX.value = e[4]; l.upY.value = e[5]; l.upZ.value = e[6];
      } else if (l.setPosition) {
        l.setPosition(e[12], e[13], e[14]);
        l.setOrientation(-e[8], -e[9], -e[10], e[4], e[5], e[6]);
      }
    });
  }

  // ---------- Voz (um sfx = um conjunto de fontes + ganho de saída) ----------
  function createVoice(position, volume, tailMs) {
    const out = ctx.createGain();
    out.gain.value = volume;
    let panner = null;
    let dest = sfxBus;
    if (position && typeof position.x === 'number') {
      panner = ctx.createPanner();
      panner.panningModel = 'HRTF';
      panner.distanceModel = 'inverse';
      panner.refDistance = 3;
      panner.rolloffFactor = 1.3;
      panner.maxDistance = 90;
      if (panner.positionX) {
        panner.positionX.value = position.x; panner.positionY.value = position.y; panner.positionZ.value = position.z;
      } else {
        panner.setPosition(position.x, position.y, position.z);
      }
      panner.connect(sfxBus);
      dest = panner;
    }
    out.connect(dest);

    const extra = [];   // nós auxiliares (eco) para desconectar no fim
    const v = { out, dest, pending: 0, sealed: false, tailMs, pv: 1 };

    function finish() {
      safe(() => {
        out.disconnect();
        if (panner) panner.disconnect();
        for (const n of extra) n.disconnect();
      });
      activeVoices = Math.max(0, activeVoices - 1);
    }
    function maybeFinish() {
      if (v.sealed && v.pending === 0 && !v.done) {
        v.done = true;
        if (v.tailMs > 0) setTimeout(finish, v.tailMs); else finish();
      }
    }
    v.seal = () => { v.sealed = true; maybeFinish(); };

    // Registra fonte iniciada + nós da cadeia para liberar no onended.
    function track(src, chain) {
      v.pending++;
      src.onended = () => {
        safe(() => { src.disconnect(); for (const n of chain) n.disconnect(); });
        v.pending--;
        maybeFinish();
      };
    }

    // Oscilador com envelope. f0 -> f1 (exponencial). t = atraso em segundos.
    v.tone = ({ type = 'sine', f0, f1 = f0, t = 0, dur = 0.1, vol: a = 0.5, attack = 0.002, lp = 0, hp = 0, detune = 0 }) => {
      const t0 = ctx.currentTime + t;
      const o = ctx.createOscillator();
      o.type = type;
      const pv = v.pv;
      o.frequency.setValueAtTime(Math.max(10, f0 * pv), t0);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(10, f1 * pv), t0 + dur);
      if (detune) o.detune.value = detune;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(a, t0 + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      const chain = [g];
      let node = o;
      if (lp) {
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.Q.value = 0.7;
        node.connect(f); node = f; chain.push(f);
      }
      if (hp) {
        const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp;
        node.connect(f); node = f; chain.push(f);
      }
      node.connect(g); g.connect(out);
      track(o, chain);
      o.start(t0);
      o.stop(t0 + dur + 0.03);
    };

    // Ruído filtrado com envelope; f0 -> f1 varre a frequência do filtro.
    v.noise = ({ type = 'bandpass', f0 = 1000, f1 = f0, q = 0.8, t = 0, dur = 0.1, vol: a = 0.5, attack = 0.001 }) => {
      const t0 = ctx.currentTime + t;
      const s = ctx.createBufferSource();
      s.buffer = noiseBuf; s.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = type; f.Q.value = q;
      const pv = v.pv;
      f.frequency.setValueAtTime(Math.max(20, f0 * pv), t0);
      if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(Math.max(20, f1 * pv), t0 + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(a, t0 + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      s.connect(f); f.connect(g); g.connect(out);
      track(s, [f, g]);
      s.start(t0, Math.random() * 1.5);
      s.stop(t0 + dur + 0.03);
    };

    // Reverb falsa: delay com feedback curto + lowpass.
    v.echo = ({ time = 0.1, fb = 0.4, cutoff = 1800, wet = 0.4 }) => {
      const d = ctx.createDelay(1); d.delayTime.value = time;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cutoff;
      const g = ctx.createGain(); g.gain.value = fb;
      const w = ctx.createGain(); w.gain.value = wet;
      out.connect(d); d.connect(f); f.connect(g); g.connect(d); f.connect(w); w.connect(dest);
      extra.push(d, f, g, w);
    };

    return v;
  }

  // ---------- Biblioteca de sons ----------
  // Cada entrada: (v, i /*intensidade*/, ctxExtra) => void ; tail = ms de cauda após o último nó.
  const S = {};
  const def = (name, fn, tail = 0) => { S[name] = { fn, tail }; };

  // UI
  def('ui-click', (v) => {
    v.tone({ type: 'square', f0: 1400, f1: 900, dur: 0.04, vol: 0.18, lp: 5000 });
    v.noise({ type: 'highpass', f0: 4000, dur: 0.015, vol: 0.12 });
  });
  def('ui-hover', (v) => { v.tone({ type: 'sine', f0: 1900, dur: 0.035, vol: 0.09 }); });
  def('ui-confirm', (v) => {
    v.tone({ type: 'triangle', f0: 660, dur: 0.12, vol: 0.28 });
    v.tone({ type: 'triangle', f0: 990, t: 0.07, dur: 0.22, vol: 0.3 });
  });
  def('ui-error', (v) => {
    v.tone({ type: 'sawtooth', f0: 170, f1: 150, dur: 0.12, vol: 0.28, lp: 1200 });
    v.tone({ type: 'sawtooth', f0: 150, f1: 120, t: 0.14, dur: 0.18, vol: 0.28, lp: 1000 });
  });

  // Armas: estalo de ruído + corpo grave por classe.
  def('shot-pistol', (v) => {
    v.noise({ type: 'bandpass', f0: 3000, q: 0.7, dur: 0.06, vol: 0.7 });
    v.noise({ type: 'lowpass', f0: 1800, f1: 400, dur: 0.12, vol: 0.4 });
    v.tone({ type: 'sine', f0: 220, f1: 80, dur: 0.1, vol: 0.7 });
  });
  def('shot-rifle', (v) => {
    v.noise({ type: 'bandpass', f0: 2500, q: 0.6, dur: 0.05, vol: 0.8 });
    v.noise({ type: 'lowpass', f0: 1400, f1: 300, dur: 0.16, vol: 0.55 });
    v.tone({ type: 'sine', f0: 150, f1: 45, dur: 0.18, vol: 0.85 });
  });
  def('shot-smg', (v) => {
    v.noise({ type: 'bandpass', f0: 3600, q: 0.7, dur: 0.04, vol: 0.6 });
    v.noise({ type: 'lowpass', f0: 2000, f1: 500, dur: 0.08, vol: 0.3 });
    v.tone({ type: 'sine', f0: 190, f1: 70, dur: 0.07, vol: 0.55 });
  });
  def('shot-shotgun', (v) => {
    v.noise({ type: 'bandpass', f0: 2000, q: 0.5, dur: 0.09, vol: 0.9 });
    v.noise({ type: 'lowpass', f0: 2200, f1: 250, dur: 0.38, vol: 0.8 });
    v.tone({ type: 'sine', f0: 110, f1: 32, dur: 0.32, vol: 0.95 });
    v.tone({ type: 'sawtooth', f0: 90, f1: 40, dur: 0.15, vol: 0.25, lp: 400 });
    v.echo({ time: 0.07, fb: 0.25, cutoff: 1200, wet: 0.25 });
  }, 700);
  def('shot-sniper', (v) => {
    v.noise({ type: 'bandpass', f0: 2200, q: 0.5, dur: 0.07, vol: 0.95 });
    v.noise({ type: 'lowpass', f0: 1800, f1: 200, dur: 0.5, vol: 0.7 });
    v.tone({ type: 'sine', f0: 95, f1: 28, dur: 0.5, vol: 1.0 });
    v.tone({ type: 'sine', f0: 600, f1: 200, dur: 0.12, vol: 0.25 });
    v.echo({ time: 0.11, fb: 0.45, cutoff: 1500, wet: 0.5 });
  }, 1600);
  def('shot-heavy', (v) => {
    v.noise({ type: 'bandpass', f0: 1800, q: 0.5, dur: 0.07, vol: 0.85 });
    v.noise({ type: 'lowpass', f0: 1200, f1: 200, dur: 0.28, vol: 0.7 });
    v.tone({ type: 'sawtooth', f0: 75, f1: 33, dur: 0.3, vol: 0.5, lp: 300 });
    v.tone({ type: 'sine', f0: 100, f1: 30, dur: 0.3, vol: 0.9 });
  });

  def('knife', (v) => {
    v.noise({ type: 'bandpass', f0: 1500, f1: 6000, q: 1.2, dur: 0.18, vol: 0.45, attack: 0.05 });
    v.tone({ type: 'sine', f0: 3200, f1: 2800, t: 0.14, dur: 0.05, vol: 0.12 });
  });
  def('reload', (v) => {
    v.noise({ type: 'bandpass', f0: 1800, q: 2, dur: 0.035, vol: 0.5 });
    v.tone({ type: 'square', f0: 300, f1: 180, dur: 0.05, vol: 0.18, lp: 1500 });
    v.noise({ type: 'bandpass', f0: 700, f1: 1400, q: 1.5, t: 0.28, dur: 0.1, vol: 0.3 });
    v.noise({ type: 'bandpass', f0: 2400, q: 2, t: 0.5, dur: 0.04, vol: 0.55 });
    v.tone({ type: 'sine', f0: 140, f1: 70, t: 0.5, dur: 0.09, vol: 0.5 });
  });
  def('empty', (v) => {
    v.noise({ type: 'bandpass', f0: 2800, q: 3, dur: 0.025, vol: 0.4 });
    v.tone({ type: 'square', f0: 700, f1: 350, dur: 0.03, vol: 0.12, lp: 2500 });
  });

  // Feedback de combate
  def('hit', (v) => {
    v.tone({ type: 'sine', f0: 2600, f1: 2200, dur: 0.05, vol: 0.4 });
    v.noise({ type: 'highpass', f0: 5000, dur: 0.02, vol: 0.25 });
  });
  def('headshot', (v) => {
    v.tone({ type: 'sine', f0: 1760, dur: 0.5, vol: 0.35, attack: 0.001 });
    v.tone({ type: 'sine', f0: 1760 * 2.76, dur: 0.3, vol: 0.2, attack: 0.001 });
    v.tone({ type: 'sine', f0: 1760 * 5.4, dur: 0.15, vol: 0.1, attack: 0.001 });
    v.noise({ type: 'highpass', f0: 5000, dur: 0.025, vol: 0.3 });
  });
  def('kill', (v) => {
    v.tone({ type: 'triangle', f0: 784, dur: 0.14, vol: 0.35 });
    v.tone({ type: 'triangle', f0: 1175, t: 0.1, dur: 0.3, vol: 0.38 });
    v.tone({ type: 'sine', f0: 2350, t: 0.1, dur: 0.2, vol: 0.1 });
  });
  def('hurt', (v) => {
    v.noise({ type: 'lowpass', f0: 800, f1: 200, dur: 0.22, vol: 0.6 });
    v.tone({ type: 'sine', f0: 130, f1: 60, dur: 0.2, vol: 0.7 });
    v.tone({ type: 'sawtooth', f0: 200, f1: 120, dur: 0.15, vol: 0.15, lp: 600 });
  });
  def('step', (v, i) => {
    v.noise({ type: 'lowpass', f0: 500, f1: 250, q: 0.7, dur: 0.07, vol: 0.5 });
    v.tone({ type: 'sine', f0: 90, f1: 55, dur: 0.07, vol: 0.4 });
  });
  def('death', (v) => {
    v.tone({ type: 'sine', f0: 320, f1: 40, dur: 1.2, vol: 0.5 });
    v.tone({ type: 'sawtooth', f0: 160, f1: 30, dur: 1.0, vol: 0.2, lp: 500 });
    v.noise({ type: 'lowpass', f0: 900, f1: 80, dur: 0.9, vol: 0.5 });
  });

  // Habilidades
  def('ability-dash', (v) => {
    v.noise({ type: 'bandpass', f0: 400, f1: 3500, q: 1.2, dur: 0.3, vol: 0.6, attack: 0.08 });
    v.tone({ type: 'sine', f0: 200, f1: 600, dur: 0.25, vol: 0.2 });
  });
  def('ability-slow', (v) => {
    v.tone({ type: 'sine', f0: 420, f1: 90, dur: 0.9, vol: 0.4, attack: 0.05 });
    v.tone({ type: 'sawtooth', f0: 210, f1: 60, dur: 0.9, vol: 0.15, lp: 500, attack: 0.05 });
    v.noise({ type: 'lowpass', f0: 1500, f1: 100, dur: 0.8, vol: 0.2, attack: 0.05 });
  });
  def('ability-heal', (v) => {
    const notes = [523, 659, 784, 1047, 1319];
    notes.forEach((f, k) => {
      v.tone({ type: 'sine', f0: f, t: k * 0.08, dur: 0.35, vol: 0.28 });
      v.tone({ type: 'triangle', f0: f * 2, t: k * 0.08, dur: 0.25, vol: 0.08 });
    });
  });
  def('ability-slash', (v) => {
    v.noise({ type: 'highpass', f0: 2500, f1: 9000, q: 0.8, dur: 0.16, vol: 0.6, attack: 0.02 });
    v.tone({ type: 'sawtooth', f0: 1000, f1: 280, dur: 0.16, vol: 0.2, lp: 3000 });
    v.tone({ type: 'sine', f0: 3300, f1: 3000, t: 0.12, dur: 0.12, vol: 0.12 });
  });
  def('ability-spin', (v) => {
    for (let k = 0; k < 4; k++) {
      v.noise({ type: 'bandpass', f0: 500 + k * 100, f1: 1600 + k * 100, q: 1.5, t: k * 0.17, dur: 0.2, vol: 0.4, attack: 0.05 });
    }
    v.tone({ type: 'sawtooth', f0: 220, f1: 520, dur: 0.7, vol: 0.12, lp: 1200, attack: 0.1 });
  });
  def('ability-beam', (v) => {
    v.tone({ type: 'sawtooth', f0: 220, f1: 330, dur: 0.8, vol: 0.25, lp: 2500, attack: 0.05 });
    v.tone({ type: 'square', f0: 222, f1: 333, dur: 0.8, vol: 0.12, lp: 2500, attack: 0.05 });
    v.tone({ type: 'sine', f0: 1200, f1: 2000, dur: 0.7, vol: 0.15, attack: 0.1 });
    v.noise({ type: 'bandpass', f0: 800, f1: 4000, q: 1, dur: 0.7, vol: 0.2, attack: 0.1 });
  });

  // Spike
  def('spike-plant', (v) => {
    [0, 0.16, 0.32].forEach((t) => v.tone({ type: 'square', f0: 520, t, dur: 0.09, vol: 0.2, lp: 3000 }));
    v.noise({ type: 'bandpass', f0: 1200, q: 2, t: 0.5, dur: 0.05, vol: 0.5 });
    v.tone({ type: 'sine', f0: 120, f1: 50, t: 0.5, dur: 0.3, vol: 0.7 });
  });
  def('spike-defuse', (v) => {
    [600, 720, 860, 1030, 1240].forEach((f, k) => v.tone({ type: 'sine', f0: f, t: k * 0.11, dur: 0.1, vol: 0.28 }));
    v.tone({ type: 'triangle', f0: 1650, t: 0.6, dur: 0.35, vol: 0.3 });
  });
  def('spike-beep', (v, i) => {
    const u = clamp01(i);
    const f = 900 + u * 1100;
    const d = 0.13 - u * 0.07;
    v.tone({ type: 'square', f0: f, dur: d, vol: 0.2, lp: 4000, attack: 0.001 });
    v.tone({ type: 'sine', f0: f * 2, dur: d * 0.7, vol: 0.1, attack: 0.001 });
  });
  def('spike-explode', (v) => {
    v.noise({ type: 'bandpass', f0: 2000, q: 0.4, dur: 0.15, vol: 1.0 });
    v.noise({ type: 'lowpass', f0: 3200, f1: 70, dur: 2.2, vol: 1.0 });
    v.tone({ type: 'sine', f0: 70, f1: 18, dur: 2.0, vol: 1.0 });
    v.tone({ type: 'sawtooth', f0: 55, f1: 25, dur: 1.4, vol: 0.3, lp: 250 });
    v.echo({ time: 0.13, fb: 0.5, cutoff: 1200, wet: 0.5 });
  }, 2000);

  // Rodada / economia
  def('round-start', (v) => {
    [[392, 0, 0.22], [392, 0.2, 0.22], [587, 0.4, 0.7]].forEach(([f, t, d]) => {
      v.tone({ type: 'sawtooth', f0: f, t, dur: d, vol: 0.22, lp: 1800, attack: 0.02 });
      v.tone({ type: 'square', f0: f * 1.003, t, dur: d, vol: 0.1, lp: 1500, attack: 0.02 });
    });
  });
  def('round-win', (v) => {
    [523, 659, 784, 1047].forEach((f, k) => {
      const last = k === 3;
      v.tone({ type: 'triangle', f0: f, t: k * 0.11, dur: last ? 0.8 : 0.2, vol: 0.3 });
      v.tone({ type: 'sine', f0: f * 2, t: k * 0.11, dur: last ? 0.6 : 0.15, vol: 0.08 });
    });
  });
  def('round-lose', (v) => {
    [392, 349, 311, 233].forEach((f, k) => {
      const last = k === 3;
      v.tone({ type: 'sawtooth', f0: f, t: k * 0.18, dur: last ? 0.9 : 0.25, vol: 0.2, lp: 900, attack: 0.02 });
    });
  });
  def('buy', (v) => {
    v.tone({ type: 'sine', f0: 1568, dur: 0.12, vol: 0.28, attack: 0.001 });
    v.tone({ type: 'sine', f0: 2093, t: 0.06, dur: 0.3, vol: 0.28, attack: 0.001 });
    v.noise({ type: 'highpass', f0: 6000, dur: 0.02, vol: 0.2 });
  });

  // ---------- sfx() ----------
  function sfx(name, opts) {
    if (!ready()) return;
    safe(() => {
      const def_ = S[name];
      if (!def_) return;
      const o = opts || {};
      const now = performance.now();
      const gap = THROTTLE[name] != null ? THROTTLE[name] : DEFAULT_THROTTLE;
      if (now - (lastPlay[name] || -1e9) < gap) return;
      const limit = PRIORITY.has(name) ? MAX_VOICES + VOICE_RESERVE : MAX_VOICES;
      if (activeVoices >= limit) return;
      lastPlay[name] = now;

      const intensity = clamp01(num(o.intensity, 1));
      const volume = NO_VOL_SCALE.has(name) ? 1 : (name === 'step' ? 0.3 + 0.7 * intensity : 0.35 + 0.65 * intensity);
      activeVoices++;
      let v;
      try {
        v = createVoice(o.position, volume, def_.tail);
        // Variação aleatória leve (±4%) + variante opcional (+3% por unidade).
        v.pv = (1 + (Math.random() - 0.5) * 0.08) * (1 + num(o.variant, 0) * 0.03);
        def_.fn(v, intensity);
        v.seal();
      } catch (err) {
        activeVoices = Math.max(0, activeVoices - 1);
        if (v) safe(() => v.out.disconnect());
      }
    });
  }

  // ---------- Música ----------
  function pad(cfg, gainNode, t0, notes, dur) {
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = cfg.cutoff; lp.Q.value = 0.5;
    const env = ctx.createGain();
    const a = Math.min(1.5, dur * 0.3), r = Math.min(2.0, dur * 0.4);
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(cfg.padVol * 0.12, t0 + a);
    env.gain.setValueAtTime(cfg.padVol * 0.12, t0 + dur - r);
    env.gain.linearRampToValueAtTime(0.0001, t0 + dur);
    lp.connect(env); env.connect(gainNode);
    let remaining = 0;
    const oscs = [];
    for (const n of notes) {
      for (const cents of [-8, 0, 8]) {
        const o = ctx.createOscillator();
        o.type = cfg.padType;
        o.frequency.value = mtof(n);
        o.detune.value = cents;
        o.connect(lp);
        remaining++;
        o.onended = () => {
          safe(() => o.disconnect());
          if (--remaining === 0) safe(() => { lp.disconnect(); env.disconnect(); });
        };
        oscs.push(o);
      }
    }
    for (const o of oscs) { o.start(t0); o.stop(t0 + dur + 0.05); }
  }

  function pluck(cfg, gainNode, t0, midi, accent) {
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = mtof(midi);
    const g = ctx.createGain();
    const peak = cfg.pulseVol * 0.22 * (accent ? 1 : 0.55);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
    o.connect(g); g.connect(gainNode);
    o.onended = () => safe(() => { o.disconnect(); g.disconnect(); });
    o.start(t0); o.stop(t0 + 0.3);
  }

  function musicTick() {
    if (!ready() || !musicState) return;
    safe(() => {
      const m = musicState, cfg = m.cfg;
      const stepDur = 60 / cfg.bpm / 2;
      const horizon = ctx.currentTime + 0.35;
      if (m.next < ctx.currentTime) m.next = ctx.currentTime + 0.05; // recuperou de uma pausa
      while (m.next < horizon) {
        const s = m.step;
        if (s % cfg.chordSteps === 0) {
          const chord = cfg.chords[(s / cfg.chordSteps) % cfg.chords.length];
          pad(cfg, m.gain, m.next, chord, stepDur * cfg.chordSteps + 1.2);
        }
        if (cfg.pulseVol > 0) {
          const accent = s % 4 === 0;
          if (accent || s % 2 === 0) {
            const chord = cfg.chords[Math.floor(s / cfg.chordSteps) % cfg.chords.length];
            const root = cfg.pulseNote + ((chord[0] - 45 + 12) % 12) % 12;
            pluck(cfg, m.gain, m.next, root + (s % 8 === 6 ? 12 : 0), accent);
          }
        }
        m.step++;
        m.next += stepDur;
      }
    });
  }

  function stopMusicTimer() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
  }

  function fadeOut(gainNode, sec) {
    const t = ctx.currentTime;
    safe(() => {
      gainNode.gain.cancelScheduledValues(t);
      gainNode.gain.setValueAtTime(gainNode.gain.value, t);
      gainNode.gain.linearRampToValueAtTime(0.0001, t + sec);
    });
    fading.add(gainNode);
    setTimeout(() => { safe(() => gainNode.disconnect()); fading.delete(gainNode); }, (sec + 3.2) * 1000);
  }

  function applyMusic() {
    if (!ready()) return;
    safe(() => {
      const mode = MUSIC[wantedMode] ? wantedMode : null;
      if (musicState && musicState.mode === mode) { if (mode && !musicTimer) musicTimer = setInterval(musicTick, 100); return; }
      if (musicState) {
        fadeOut(musicState.gain, 1.5);
        musicState = null;
      }
      if (!mode) { stopMusicTimer(); return; }
      const g = ctx.createGain();
      const t = ctx.currentTime;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(1, t + 1.5); // crossfade de entrada
      g.connect(musicBus);
      musicState = { mode, cfg: MUSIC[mode], gain: g, step: 0, next: t + 0.05 };
      if (!musicTimer) musicTimer = setInterval(musicTick, 100);
      musicTick();
    });
  }

  function music(mode) {
    safe(() => {
      wantedMode = typeof mode === 'string' && MUSIC[mode] ? mode : null;
      applyMusic();
    });
  }

  // ---------- Encerramento ----------
  function dispose() {
    safe(() => {
      disposed = true;
      stopMusicTimer();
      musicState = null;
      const c = ctx;
      ctx = null;
      if (c) {
        c.onstatechange = null;
        const p = c.close();
        if (p && p.catch) p.catch(() => {});
      }
    });
  }

  return { unlock, setVolumes, setListener, sfx, music, setEnabled, dispose };
}

// Resonant and FM instruments. No samples. All frequencies in Hz and attacks in seconds.
import { rand, TAU, clamp, S } from '../src/kit/index.js'
export const SR = 48000,
  hz = (n) => 440 * Math.pow(2, (n - 69) / 12)
const { sin, cos, exp, abs, PI, tanh, sqrt } = Math
const voices = {
  string: (p, t, n) =>
    0.56 * sin(p) +
    0.26 * sin(2 * p + 0.12 * sin(31 * t)) +
    0.18 * sin(3 * p) +
    0.09 * sin(4 * p) +
    0.04 * sin(6 * p) +
    0.16 * sin(0.994 * p) +
    0.12 * sin(1.006 * p) +
    0.017 * n,
  choir: (p, t, n) =>
    0.41 * sin(p) +
    0.16 * sin(p * 2) +
    0.23 * sin(3 * p + 0.33 * sin(7 * t)) +
    0.18 * sin(4 * p) +
    0.05 * sin(7 * p) +
    0.17 * sin(0.991 * p) +
    0.018 * n,
  organ: (p, t) =>
    0.59 * sin(p) + 0.26 * sin(2 * p) + 0.07 * sin(3 * p) + 0.12 * sin(4.003 * p) + 0.12 * sin(0.5 * p),
  piano: (p, t, n) =>
    0.63 * sin(p) +
    0.32 * sin(p * 2.001) * exp(-2 * t) +
    0.15 * sin(3.006 * p) * exp(-3 * t) +
    0.08 * sin(4.013 * p) * exp(-6 * t) +
    0.17 * sin(0.997 * p) +
    n * 0.089 * exp(-48 * t),
  harp: (p, t) =>
    sin(p) * 0.72 +
    0.31 * sin(2.001 * p) * exp(-3 * t) +
    0.17 * sin(3.002 * p) * exp(-1.2 * t) +
    0.05 * sin(5 * p),
  bell: (p, t) =>
    0.55 * sin(p) +
    0.33 * sin(2.026 * p) +
    0.28 * sin(2.731 * p) * exp(-1.2 * t) +
    0.18 * sin(4.21 * p) * exp(-3 * t) +
    0.09 * sin(5.18 * p) * exp(-7 * t),
  chime: (p, t) =>
    sin(p) +
    0.33 * sin(p * 1.496) +
    0.32 * sin(p * 3.88) * exp(-2 * t) +
    0.38 * sin(p * 2.004) +
    0.16 * sin(5.14 * p) * exp(-6 * t),
  gong: (p, t) =>
    sin(p + 0.72 * sin(p * 1.15)) * 0.62 +
    0.24 * sin(1.47 * p) +
    0.29 * sin(2.81 * p) +
    0.19 * sin(3.82 * p) +
    0.33 * sin(1.016 * p),
  gamelan: (p, t) =>
    sin(p) * 0.55 + 0.33 * sin(1.013 * p) + 0.32 * sin(2.54 * p) + 0.16 * sin(4.19 * p) * exp(-3 * t),
  pipa: (p, t, n) =>
    0.63 * sin(p + 1.32 * exp(-9 * t) * sin(p * 2)) +
    0.21 * sin(2 * p) +
    0.17 * sin(3 * p + 0.38) +
    0.11 * sin(5 * p) * exp(-5 * t) +
    0.34 * n * exp(-85 * t),
  qin: (p, t, n) =>
    0.54 * sin(p + 0.65 * exp(-8 * t) * sin(p * 3)) +
    0.21 * sin(2.002 * p) +
    0.23 * sin(p * 0.995) +
    0.13 * sin(p * 4) * exp(-1.5 * t) +
    0.1 * n * exp(-40 * t),
  flute: (p, t, n) =>
    0.78 * sin(p) + 0.13 * sin(2 * p + 0.15 * sin(12 * t)) + 0.078 * sin(3 * p) + n * 0.046,
  xiao: (p, t, n) => 0.66 * sin(p) + 0.22 * sin(2 * p) + 0.052 * sin(3 * p) + n * 0.087,
  clay: (p, t, n) => 0.9 * sin(p + 0.2 * sin(p)) + 0.035 * sin(p * 3) + n * 0.023,
  sitar: (p, t, n) =>
    0.58 * sin(p + 1.9 * sin(p) * exp(-3 * t)) +
    0.21 * sin(2 * p) +
    0.19 * sin(4 * p) +
    0.19 * sin(3.01 * p) +
    0.083 * sin(6 * p) +
    n * 0.13 * exp(-55 * t),
  shamisen: (p, t, n) =>
    0.53 * sin(p + 1.6 * exp(-10 * t) * sin(3 * p)) +
    0.26 * sin(p * 2) +
    0.14 * sin(4 * p) +
    0.11 * sin(p * 5.006) +
    0.35 * n * exp(-65 * t),
  sine: (p) => sin(p),
  pulse: (p) => (sin(p) > 0.3 ? 0.64 : -0.36),
  square: (p) => (sin(p) > 0 ? 0.51 : -0.51),
  triangle: (p) => (2 / PI) * Math.asin(sin(p)),
  ring: (p, t) => 0.66 * sin(p + 1.66 * exp(-6 * t) * sin(2 * p)) + 0.35 * sin(p * 2.003),
  rhodes: (p, t) =>
    0.79 * sin(p + 0.87 * exp(-3 * t) * sin(2 * p)) + 0.14 * sin(2 * p + 2.5 * exp(-4 * t) * sin(7 * p)),
  jazz: (p, t, n) =>
    0.58 * sin(p + (1.1 + 0.34 * sin(9 * t)) * sin(p + 0.23 * sin(2 * p))) +
    0.28 * sin(2 * p + 0.23 * sin(3 * p)) +
    0.13 * sin(3 * p) +
    0.043 * n,
  fretless: (p, t) => 0.78 * sin(p + 0.48 * exp(-3 * t) * sin(p)) + 0.3 * sin(2 * p) + 0.068 * sin(3 * p),
  bass: (p, t) => 0.85 * sin(p) + 0.24 * sin(p * 2) + 0.14 * sin(p * 3) * exp(-5 * t),
  pad: (p, t) => 0.54 * sin(p) + 0.21 * sin(p * 0.994) + 0.21 * sin(p * 1.008) + 0.16 * sin(2.001 * p),
  wood: (p, t, n) => 0.74 * sin(p) + 0.3 * sin(2.77 * p) + 0.25 * n * exp(-98 * t),
  drum: (p, t, n) =>
    0.86 * sin(p + 3.4 * (1 - exp(-70 * t))) + 0.29 * sin(1.49 * p) + 0.51 * n * exp(-52 * t),
  tabla: (p, t, n) =>
    0.64 * sin(p + 4 * sin(13 * t) * exp(-8 * t)) +
    0.28 * sin(p * 2.03) +
    0.11 * sin(p * 4.02) +
    0.28 * n * exp(-80 * t),
  kick: (p, t, n) => sin(p + 7.4 * (1 - exp(-57 * t))) + 0.14 * n * exp(-105 * t),
  snare: (p, t, n) => n * 0.8 + 0.28 * sin(p) * exp(-26 * t),
  hat: (p, t, n) => n,
  click: (p, t, n) => 0.44 * n + 0.41 * sin(p) + 0.29 * sin(1.38 * p),
  shutter: (p, t, n) => n * (0.8 + 0.2 * sin(p)) + 0.33 * sin(p * 0.16),
  scream: (p, t, n) =>
    0.48 * sin(p + 1.7 * sin(p * 1.011)) + 0.24 * sin(p * 1.8) + 0.16 * sin(3 * p) + 0.05 * n,
}
const profiles = {
  string: [0.085, 0.14, 0, 0.003],
  choir: [0.085, 0.13, 0, 0.006],
  organ: [0.03, 0.14, 0, 0.0005],
  piano: [0.003, 0.21, 2.15],
  harp: [0.003, 0.15, 2.8],
  bell: [0.002, 0.18, 1.9],
  chime: [0.002, 0.25, 2.15],
  gong: [0.005, 0.26, 1.5],
  gamelan: [0.002, 0.18, 2.8],
  pipa: [0.002, 0.1, 4.7],
  qin: [0.005, 0.21, 2.7, 0.0036],
  flute: [0.048, 0.072, 0, 0.005],
  xiao: [0.078, 0.15, 0, 0.005],
  clay: [0.026, 0.072, 0, 0.004],
  sitar: [0.004, 0.18, 2.54, 0.006],
  shamisen: [0.001, 0.13, 4.4],
  sine: [0.009, 0.051, 0.82],
  pulse: [0.001, 0.004],
  square: [0.001, 0.004],
  triangle: [0.001, 0.005],
  ring: [0.003, 0.15, 3.18],
  rhodes: [0.005, 0.19, 1.32],
  jazz: [0.044, 0.09, 0, 0.008],
  fretless: [0.018, 0.15, 1.22, 0.002],
  bass: [0.007, 0.07, 2.5],
  pad: [0.13, 0.18],
  wood: [0.001, 0.05, 14],
  drum: [0.001, 0.12, 9],
  tabla: [0.001, 0.1, 9],
  kick: [0.001, 0.06, 12],
  snare: [0.001, 0.04, 14],
  hat: [0.0005, 0.012, 32],
  click: [0.00035, 0.02, 72],
  shutter: [0.001, 0.02, 41],
  scream: [0.035, 0.12, 0, 0.017],
}
export function ensemble(seconds, seed) {
  const r = rand(19771 + seed),
    n = Math.round(seconds * SR),
    L = new Float32Array(n),
    R = new Float32Array(n)
  function play(name, at, midi, duration, volume, pan = 0, bend = null) {
    let f = midi < 0 ? -midi : hz(midi),
      s = Math.round(at * SR),
      end = Math.min(n - s, Math.round(duration * SR))
    let [att, rel, decay = 0, vib = 0] = profiles[name],
      v = voices[name],
      phase = 0,
      smooth = 0,
      prev = 0
    att = Math.min(duration * 0.36, att)
    rel = Math.min(duration * 0.48, rel)
    let left = volume * sqrt(0.5 - pan * 0.5),
      right = volume * sqrt(0.5 + pan * 0.5),
      omega = (TAU * f) / SR,
      depth = vib ? TAU * (4.91 + r() * 0.5) : 0
    for (let i = 0; i < end; i++) {
      let t = i / SR,
        noise = r() * 2 - 1,
        air = noise - prev
      prev = noise
      smooth += 0.32 * (noise - smooth)
      let amp = Math.min(t / att, 1) * Math.min(1, (end - i) / SR / rel) * (decay ? exp(-t * decay) : 1)
      let freq = bend ? bend(t) : 1
      phase += omega * freq * (vib ? 1 + vib * sin(t * depth) * Math.min(1, t * 7) : 1)
      let y =
        v(phase, t, name === 'hat' ? air : name === 'xiao' || name === 'flute' ? smooth : noise) * amp
      if (i + s >= 0) {
        L[i + s] += y * left
        R[i + s] += y * right
      }
    }
  }
  function polish(level = 0.108, room = 0.1) {
    let energy = 0
    for (let i = 0; i < n; i++) {
      if (room && i > 7883) {
        L[i] += room * (R[i - 4849] + 0.7 * L[i - 7637])
        R[i] += room * (L[i - 5497] + 0.69 * R[i - 7883])
      }
      energy += 0.5 * (L[i] ** 2 + R[i] ** 2)
    }
    let g = level / Math.max(0.001, sqrt(energy / n))
    for (let i = 0; i < n; i++) {
      let fade = Math.min(1, (n - i) / 1400)
      L[i] = 0.9 * tanh((L[i] * g) / 0.9) * fade
      R[i] = 0.9 * tanh((R[i] * g) / 0.9) * fade
    }
    return [L, R]
  }
  return { play, polish, L, R, r }
}

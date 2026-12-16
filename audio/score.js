import { ensemble, hz, SR } from './instruments.js'
import { clamp, S, rand, TAU } from '../src/kit/index.js'
// D minor, 12 beats. The last A is a pickup to the next frame.
export const tune = [
  [0, 62, 0.46],
  [0.5, 65, 0.22],
  [0.75, 69, 0.71],
  [1.5, 67, 0.26],
  [1.75, 65, 0.24],
  [2, 62, 0.65],
  [2.75, 60, 0.21],
  [3, 65, 0.47],
  [3.5, 69, 0.42],
  [4, 72, 0.47],
  [4.5, 69, 0.21],
  [4.75, 67, 0.22],
  [5, 62, 0.64],
  [5.75, 57, 0.23],
]
const parts = [
  'string',
  'choir',
  'harp',
  'chime',
  'pipa',
  'qin',
  'flute',
  'clay',
  'sitar',
  'xiao',
  'gamelan',
  'shamisen',
  'string',
  'string',
  'piano',
  'sine',
  'pulse',
  'ring',
  'jazz',
  'pad',
  'piano',
]
const chords = [
  [38, 45, 53, 60, 64],
  [34, 41, 50, 57, 60],
  [36, 43, 52, 55, 62],
  [33, 40, 48, 55, 60],
  [38, 45, 53, 57, 64],
  [33, 40, 55, 57, 64],
]
function ding(p, t, v) {
  p('bell', t, -1196, 1.54, 0.53 * v, -0.14)
  p('bell', t + 0.053, -1567, 1.45, 0.45 * v, 0.23)
  p('click', t, -2107, 0.09, 0.21 * v)
}
function drumBeat(p, id) {
  for (let j = 0; j < 12; j++) {
    let t = j * 0.5,
      side = j % 2 ? 0.35 : -0.35
    if ([1, 6, 7, 8, 10].includes(id)) {
      let a = id === 8 ? 'tabla' : id === 7 ? 'wood' : 'drum'
      p(a, t, j % 2 ? 52 : 41, 0.43, j % 4 ? 0.23 : 0.46, side)
      if (j % 2) p(a, t + 0.25, 58, 0.24, 0.19, -side)
      if (id === 1 || id === 8) p(a, t + 0.375, j % 3 ? 49 : 65, 0.16, 0.096, -side)
    }
    if (id === 19 || id === 18) {
      if (j % 2 === 0 || j === 3 || j === 9) p('kick', t, -54, 0.38, 0.68)
      if (j % 2) p('snare', t, -191, 0.25, 0.43, 0.09)
      p('hat', t + 0.25, 80, 0.12, 0.11, -side)
      if (id === 19) p('hat', t + 0.375, 76, 0.09, 0.052, side)
    }
    if (id === 17) {
      p('ring', t, 83 + (j % 2) * 5, 0.12, 0.11, 0.4)
      if (j % 2) p('ring', t + 0.08, 88, 0.16, 0.09, 0.4)
    }
    if ([4, 6, 7, 10, 11, 19, 20, 1].includes(id)) {
      p('click', t + 0.238, -2650, 0.06, 0.064, side)
      p('click', t + 0.266, -2980, 0.046, 0.044, -side)
    }
  }
}
function chips(p) {
  // Four monophonic lanes, including the pickup arpeggio on pulse 2.
  for (let [t, n, d] of tune) p('square', t, n + 12, d * 0.87, 0.23, -0.2)
  for (let j = 0; j < 48; j++) {
    let c = chords[Math.floor(j / 8)],
      t = j / 8
    p(
      'pulse',
      t,
      j === 20 ? 88 : j === 21 ? 95 : j === 22 ? 100 : c[1 + (j % 4)] + 12,
      0.104,
      j >= 20 && j < 23 ? 0.29 : 0.108,
      0.32,
    )
    if (j % 2 === 0) p('triangle', t, c[j % 8 === 6 ? 1 : 0] + 12, 0.215, 0.33)
    if (j % 4 === 2) p('hat', t, 88, 0.067, 0.071)
    if (j % 8 === 4) p('snare', t, -200, 0.11, 0.19)
  }
}
export function part(id) {
  if (id === 18) return cassetteSource()
  let E = ensemble(id === 0 ? 5 : id === 21 ? 12 : 6, id),
    p = E.play
  if (!id) {
    for (let [t, n] of [
      [0, 38],
      [0.25, 45],
      [1, 50],
      [1.5, 53],
      [2, 34],
      [2, 41],
      [2, 50],
      [3.5, 48],
      [4, 45],
    ]) {
      p('string', t, n, Math.min(t < 2 ? 2.24 - t : 5 - t, 2.8), n < 42 ? 0.38 : 0.2, n % 2 ? 0.48 : -0.5)
    }
    p('drum', 2, 29, 1.5, 0.53)
    p('piano', 2, 38, 2.6, 0.48)
    p('string', 3, 65, 1, 0.098, 0.21)
    p('string', 4, 64, 0.44, 0.14, 0.3)
    p('string', 4.5, 69, 0.5, 0.16, 0.3)
    return E.polish(0.104, 0.21)
  }
  if (id === 21) {
    for (let i = 1; i <= 20; i++) {
      let name = parts[i]
      for (let [t, n, d] of tune) {
        let q = i % 4 === 0 ? 12 : i % 3 === 0 ? -12 : 0
        p(
          name,
          t + 0.004 * (i % 4),
          n + q,
          Math.min(
            6.6 - t,
            d + (['bell', 'qin', 'piano', 'harp', 'chime'].includes(name) ? 0.57 : 0.022),
          ),
          0.043 * (1 - 0.87 * S(2.7, 5.9, t)),
          0.84 * Math.sin(i * 6.9),
        )
      }
    }
    for (let j = 0; j < 6; j++) p('string', j, chords[j][0], 1.4, 0.28 * (1 - j * 0.14))
    for (let name of ['tabla', 'wood', 'drum', 'kick'])
      for (let j = 0; j < 7; j++) p(name, j * 0.5, 42, 0.34, 0.11 * (1 - j * 0.12))
    for (let t of [4, 5, 5.5, 6.5, 7]) {
      p('shutter', t, -2650, 0.068, 0.53, -0.4)
      p('shutter', t + 0.087, -1830, 0.095, 0.35, 0.2)
      p('click', t + 0.025, -636, 0.056, 0.33)
    }
    ding(p, 10.5, 1.02)
    return E.polish(0.083, 0.11)
  }
  if (id === 16) {
    chips(p)
    return E.polish(0.103, 0)
  }
  let name = parts[id],
    pluck = ['piano', 'pipa', 'shamisen', 'harp', 'chime', 'gamelan', 'sitar', 'qin', 'ring'].includes(
      name,
    )
  let high = [2, 4, 6, 7, 8, 10, 11, 12, 15, 17, 19, 20].includes(id) ? 12 : id === 1 ? -12 : 0
  for (let [t, n, d] of tune) {
    let v = id === 13 ? 1 - 0.9 * S(2, 2.54, t) * S(4.03, 3.5, t) : 1
    let glide = id === 8 || id === 5 || id === 11 ? (s) => 1 - 0.048 * Math.exp(-26 * s) : null
    if (id === 15 && t === 2.75) continue
    p(name, t, n + high, d + (pluck ? 0.37 : 0), 0.33 * v * (t % 1 === 0 ? 1.1 : 0.88), -0.08, glide)
    if (id === 4 && d > 0.4)
      for (let u = 0.085; u < d - 0.04; u += 0.084) p('pipa', t + u, n + 12, 0.165, 0.12, 0.17)
    if (id === 12 || id === 20) p(id === 12 ? 'string' : 'pad', t, n - 12, d + 0.1, 0.14, 0.4)
    if (id === 19) p('ring', t, n + 12, 0.22, 0.21, 0.27)
    if (id === 17) p('sine', t, n, d, 0.17, 0.31)
    if (id === 1) p('choir', t + 0.028, n, d + 0.05, 0.13, 0.46)
  }
  for (let j = 0; j < 6; j++) {
    let [a, b, d, e, f] = chords[j]
    if ([1, 8, 9, 12, 13, 14, 19, 20].includes(id)) {
      for (let [idx, n] of [a, b, d].entries())
        p(
          id === 14
            ? 'organ'
            : id === 1
              ? 'choir'
              : id === 8
                ? 'sitar'
                : id === 9
                  ? 'qin'
                  : id === 19 || id === 20
                    ? 'pad'
                    : 'string',
          j + 0.01 * idx,
          n,
          id === 9 ? 1.61 : 1.12,
          (idx ? 0.12 : 0.21) * (id === 9 ? 0.57 : 1),
          idx * 0.34 - 0.32,
        )
    }
    if ([2, 3, 4, 5, 6, 7, 10, 11, 17, 19, 20].includes(id)) {
      let h = { 6: 'pipa', 7: 'wood', 17: 'ring', 19: 'bass' }[id] || name
      p(h, j, a + (id === 3 || id === 7 ? 12 : 0), 1.6, 0.235, -0.28)
      let ar = [b, d, e, f]
      for (let k = 0; k < 4; k++)
        if (id !== 5 || k === 1)
          p(h, j + k * 0.25, ar[k] + (j % 2 ? 0 : 0), 0.62, id === 3 ? 0.061 : 0.092, 0.33)
    }
    if (id === 14) {
      p('piano', j, a, 0.55, 0.31, -0.22)
      for (let n of [d, e, f]) p('piano', j + 0.5, n, 0.25, 0.17, 0.36)
    }
    if (id === 19) p('bass', j + 0.75, b, 0.23, 0.22)
  }
  drumBeat(p, id)
  if (id === 2)
    for (let [i, n] of [50, 53, 57, 60, 62, 65, 69, 74].entries())
      p('harp', 1.91 + i * 0.065, n, 1.04, 0.125, 0.52)
  if (id === 3 || id === 6 || id === 10) p('gong', 2, 43, 1.63, 0.3, 0.27)
  if (id === 13)
    for (let j = 0; j < 5; j++)
      p(
        'scream',
        2.5 + j * 0.016,
        63 + j * 2,
        1.07,
        0.105,
        j * 0.38 - 0.75,
        (t) => 1 + 0.6 * S(0, 0.32, t) - 0.46 * S(0.52, 1, t) + 0.02 * Math.sin(32 * t),
      )
  if (id === 15) {
    p('sine', 0, -56, 6, 0.105, -0.37)
    p('sine', 0, -112, 6, 0.039, 0.3)
    p('sine', 0, -1200, 0.28, 0.13, 0, (t) => 1 - 0.55 * S(0, 0.27, t))
    p(
      'sine',
      2.5,
      74,
      0.5,
      0.35,
      0.3,
      (t) => 1 + 0.27 * Math.sin(t * 53) + 0.33 * Math.sin(t * 24) - 0.48 * S(0, 0.3, t),
    )
    p('click', 2.5, -734, 0.08, 0.23)
  }
  if (id === 17)
    for (let t of [2.5, 3.5])
      for (let j = 0; j < 4; j++) p('ring', t + j * 0.051, j % 2 ? 85 : 78, 0.092, 0.2, (-1) ** j * 0.4)
  if (id === 20) for (let i = 0; i < 19; i++) p('click', i * 0.207, -1260 - i * 23, 0.049, 0.058, -0.48)
  if (id === 11 || id === 6 || id === 1) ding(p, 4.5, 0.214)
  return E.polish(id === 9 ? 0.078 : 0.11, id === 9 || id === 5 ? 0.21 : id === 15 ? 0.045 : 0.13)
}
function cassetteSource() {
  // Original take at 151.2 BPM, transposed up a major third. Returned as raw stereo.
  let E = ensemble(5.1, 18),
    speed = 120 / 151.2
  let p = (name, t, n, d, v, pan, bend) =>
    E.play(name, t * speed, n < 0 ? n : n + 4, d * speed, v, pan, bend)
  for (let j = 0; j < 6; j++) {
    let [a, b, d, e, f] = chords[j]
    for (let [k, n] of [b, d, e, f].entries()) {
      p('rhodes', j + 0.01 * k, n, 1.25, 0.175, -0.52 + 0.26 * k)
      p('rhodes', j + 0.695 + 0.008 * k, n, 0.32, 0.075, -0.42 + 0.24 * k)
    }
    p('fretless', j, a, 0.72, 0.42, -0.1, (s) => 1 - 0.08 * Math.exp(-20 * s))
    p('fretless', j + 0.75, b, 0.28, 0.28, 0.04)
    for (let k = 0; k < 13; k++)
      p(
        'snare',
        j + 0.514 + 0.011 * k,
        -179,
        0.172 - k * 0.011,
        0.074 * (1 - k / 18),
        0.76 * Math.sin(k * 13),
      )
  }
  for (let [t, n, d] of tune)
    p(
      'jazz',
      t + (t % 1 === 0.75 ? 0.046 : 0.01),
      n + 12,
      d,
      0.33,
      0.18,
      (s) => 1 - 0.065 * Math.exp(-40 * s),
    )
  drumBeat(p, 18)
  return E.polish(0.128, 0.084)
}

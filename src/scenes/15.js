import {
  back,
  layer,
  group,
  alpha,
  rect,
  path,
  grad,
  grain,
  vignette,
  rand,
  S,
  sin,
  cos,
  line,
  oval,
  poly,
  TAU,
  txt,
  mono,
  clamp,
} from '../kit/index.js'
import { electric } from '../rig/light.js'
const I = '#080f10',
  steel = '#a5a390',
  ph = '#55e489'
function dial(c, x, y, r, a) {
  group(c, x, y, r / 60, () => {
    oval(c, 0, 4, 54, 54, '#080d0e', steel, 2)
    for (let i = 0; i < 51; i++) {
      let t = i * 0.1 - 4.08,
        u = i % 5 ? 56 : 52
      line(c, cos(t) * u, sin(t) * u, cos(t) * 61, sin(t) * 61, '#efe8cc', i % 5 ? 0.6 : 2)
    }
    oval(c, 0, 0, 47, 47, grad(c, 0, -42, 0, 47, '#a7b1aa', '#333e3e', '#141b1e'))
    for (let i = 0; i < 38; i++) {
      let t = (TAU * i) / 38 + a
      line(c, 41 * cos(t), 41 * sin(t), 47 * cos(t), 47 * sin(t), '#0a1415', 2.2)
    }
    oval(c, 0, 0, 39, 39, grad(c, -28, -33, 25, 33, '#445154', '#141e21'), '#90948a', 1.3)
    line(c, 24 * sin(a), -24 * cos(a), 41 * sin(a), -41 * cos(a), '#f4e7c7', 4)
  })
}
function panel(c) {
  back(c, grad(c, 0, 220, 0, 780, '#626f6a', '#303c3b', '#1a2929'))
  for (let x of [14, 986])
    for (let y of [234, 764]) {
      oval(c, x, y, 8, 8, '#101717', '#98a295', 1.5)
      line(c, x - 5, y - 5, x + 5, y + 5, steel, 1.6)
    }
  for (let x of [35, 794]) {
    rect(c, x, 328, 171, 410, null, '#a49f86', 1.2, 12)
    for (let j = 0; j < 8; j++) rect(c, x + j * 20 + 11, 260, 9, 42, '#111a1b', '#818c85', 0.7, 4)
    for (let j = 0; j < 3; j++) {
      let X = x + 85,
        Y = 395 + j * 128
      if (x === 35 || j !== 1) dial(c, X, Y, j === 0 ? 38 : 46, 1 - j * 0.62)
      txt(
        c,
        (x === 35 ? ['FOCUS', 'INTENSITY', 'VERTICAL'] : ['FREQ.', 'PHASE', 'HORIZ.'])[j],
        X,
        Y + 54,
        14,
        '#ddd9bf',
        mono,
        'center',
        600,
      )
    }
  }
  for (let r of [276, 267, 260, 243])
    oval(
      c,
      500,
      500,
      r,
      r,
      grad(
        c,
        310,
        271,
        629,
        740,
        ...(r === 276
          ? ['#c7c8ac', '#3e4843']
          : r === 267
            ? ['#0d1513', '#737970']
            : r === 260
              ? ['#101917', '#080d0a']
              : ['#053121', '#04251d', '#01160f']),
      ),
      I,
      2,
    )
  for (let i = -5; i <= 5; i++) {
    let d = i * 43,
      h = Math.sqrt(240 * 240 - d * d)
    line(c, 500 + d, 500 - h, 500 + d, 500 + h, '#4eff8f32', 1)
    line(c, 500 - h, 500 + d, 500 + h, 500 + d, '#54ffad32', 1)
  }
  for (let i = -27; i <= 27; i++) {
    let u = i * 8.6
    line(c, 498, 500 + u, 502, 500 + u, '#5eff9490')
    line(c, 500 + u, 498, 500 + u, 502, '#5eff9490')
  }
  oval(c, 500, 500, 236, 236, null, '#53f79352', 2)
  grain(c, 0.075)
  vignette(c, 0.48)
}
function hand(c, t, a) {
  let h = S(1.46, 2.32, t) * S(4, 3.12, t)
  group(
    c,
    1030 - h * 151,
    694 - h * 171,
    0.85,
    () => {
      path(
        c,
        'M242 298 L109 129 Q90 110 41 91 Q18 71 4 35 Q3 24 18 24 L45 37 Q49 15 38 -16 L26 -39 Q-11 -50 -8 -66 Q-6 -74 17 -71 L55 -58 Q79 -48 95 -21 Q127 17 133 76 L281 178Z',
        grad(c, 0, -59, 135, 50, '#d4a775', '#a57351', '#4d382f'),
        '#201918',
        3,
      )
      path(c, 'M142 78 L93 125 L198 297 H310 V192Z', '#233139', '#151d20', 3)
      path(
        c,
        'M32 -40 Q50 -40 55 -5 M51 -53 Q67 -45 81 -12 M98 31 Q90 60 78 68 M14 32 Q18 26 27 33 L37 47 Q21 51 14 32Z',
        null,
        '#603829',
        2,
      )
    },
    a * 0.12,
  )
}
export function draw(c, { t, x, y, q, k }) {
  layer(c, '15panel', panel)
  let a = S(2.36, 2.51, t) * S(3.18, 2.98, t),
    deflect = S(2.47, 2.54, t) * S(3.08, 2.97, t)
  dial(c, 879, 523, 48, -0.6 + 1.74 * a)
  hand(c, t, a)
  let jitter = 0.62 * sin(t * 169) * S(0, 0.4, t)
  alpha(c, 1 - deflect, () => electric(c, x + jitter, y - 7 * S(0, 0.3, t) + jitter * 0.45, k, q))
  alpha(c, deflect, () => {
    c.shadowColor = '#49ff64'
    c.shadowBlur = 13
    for (let i = 0; i < 3; i++) {
      let pts = []
      for (let j = 0; j < 640; j++) {
        let u = (TAU * j) / 639
        pts.push([
          500 + 171 * sin(3 * u + t * 16 - i * 0.22),
          500 + 139 * sin(4 * u + 0.8 * t) + 0.8 * sin(j * 7),
        ])
      }
      poly(c, pts, null, i ? '#3cff8159' : '#9effbd', i ? 1.6 : 2.7, false)
    }
  })
  for (let j = 0; j < 96; j++) {
    let y = j * 5 - 239,
      h = Math.sqrt(240 * 240 - y * y)
    line(c, 500 - h, 500 + y, 500 + h, 500 + y, '#001a1166', 0.7)
  }
  oval(c, 404, 332, 88, 18, '#bfe6dc0f', null, 0, -0.52)
}

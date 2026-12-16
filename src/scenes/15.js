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
  // The fingertip pads and the index mark share exactly one pivot.
  let h = S(1.42, 2.22, t) * S(4.02, 3.2, t),
    grip = S(2.05, 2.28, t) * S(3.43, 3.17, t)
  if (h <= 0) return
  const ink = '#2e1a16',
    fold = '#754331',
    rim = '#f5d1a0'
  group(
    c,
    879 + (1 - h) * 183,
    523 + (1 - h) * 146,
    1,
    () => {
      c.shadowColor = '#071214af'
      c.shadowBlur = 10
      c.shadowOffsetX = 6
      c.shadowOffsetY = 8
      const palm =
        'M46 -23 Q63 -49 85 -29 Q119 -7 126 36 L161 66 L118 126 L80 92 Q38 83 23 62 Q15 51 31 36 Q43 25 46 4Z'
      path(c, palm, grad(c, 63, -32, 105, 90, '#e1ad7c', '#aa6b4f', '#714239'), ink, 2.4)
      c.shadowColor = 'transparent'
      c.shadowBlur = 0
      c.shadowOffsetX = 0
      c.shadowOffsetY = 0
      // Three curled fingers behind the long index.
      for (let j = 0; j < 3; j++)
        group(c, 27 + j * 14, -31 + j * 7, 1, () => {
          path(
            c,
            'M-3 12 Q-17 -2 -6 -15 Q17 -39 38 -24 C51 -18 63 12 61 21 Q59 29 49 24 Q38 21 34 9 L22 -6 L9 13Z',
            grad(c, -6, -19, 19, 19, '#deaa78', '#b27654', '#613d2e'),
            ink,
            1.7,
          )
          path(c, 'M10 -18 Q28 -30 34 -19 M31 -16 Q24 -14 21 -9', null, fold, 1.4)
        })
      group(c, 0, -13 * (1 - grip), 1, () => {
        path(
          c,
          'M78 15 Q78 -5 65 -33 Q55 -52 26 -53 L-2 -54 Q-18 -52 -15 -41 Q-14 -32 -2 -32 L27 -30 Q42 -23 45 1 Q47 23 56 31',
          grad(c, 20, -55, 11, 5, '#fbd6a3', '#d1956d', '#9a5f47'),
          ink,
          2,
        )
        path(c, 'M-8 -49 Q-14 -45 -8 -39 L5 -38 L9 -48 Q4 -51 -8 -49', rim, fold, 0.8)
        path(
          c,
          'M13 -49 Q11 -41 15 -36 M17 -48 L19 -42 M35 -47 Q30 -44 32 -39 M41 -40 L36 -36',
          null,
          fold,
          1.3,
        )
        line(c, -4, -52, 25, -51, '#ffe6b9', 1.2)
        path(c, 'M-9 -35 Q5 -31 14 -33', null, '#ffe5ba', 0.9)
      })
      group(c, 0, 11 * (1 - grip), 1, () => {
        path(
          c,
          'M86 62 C64 90 37 76 22 66 L-8 51 C-20 44 -14 30 -5 30 Q4 29 20 37 Q38 42 52 31 Q71 22 88 43',
          grad(c, 37, 26, 32, 75, '#fcd8a3', '#bc805d', '#8f533d'),
          ink,
          2.2,
        )
        path(c, 'M-9 38 Q-10 29 0 33 L15 39 Q16 46 9 48 Q-3 45 -9 38Z', '#f2be90', fold, 1)
        path(
          c,
          'M25 44 Q19 48 21 56 M29 46 Q23 51 26 54 M53 40 Q69 44 67 56 M90 31 Q106 36 104 55',
          null,
          fold,
          1.4,
        )
      })
      path(
        c,
        'M96 111 L142 46 L177 68 L120 144Z',
        grad(c, 128, 56, 149, 120, '#cecfc2', '#818e90'),
        ink,
        2,
      )
      path(
        c,
        'M106 136 L163 48 L508 134 L354 576Z',
        grad(c, 149, 62, 184, 158, '#35464d', '#172633', '#0d191d'),
        I,
        3,
      )
      line(c, 169, 58, 120, 132, '#53676c', 2)
      oval(c, 159, 93, 7, 7, I, steel, 1.1)
      line(c, 155, 93, 162, 93, steel, 1)
    },
    -0.29 + 0.79 * a,
  )
}
export function draw(c, { t, x, y, q, k }) {
  layer(c, '15panel', panel)
  let a = S(2.3, 2.5, t) * S(3.04, 2.84, t),
    bend = S(2.35, 2.5, t) * S(3, 2.88, t)
  dial(c, 879, 523, 48, -0.88 + 0.79 * a)
  // Contract the image into the curved faceplate before it reaches the bezel.
  let focus = S(0.16, 1.17, t) * S(5.86, 4.94, t),
    jitter = 0.57 * sin(t * 169) * focus
  let X = 500 + (x - 500) * (1 - 0.45 * focus) + jitter,
    Y = y - 13 * focus + jitter * 0.45
  c.save()
  c.beginPath()
  c.arc(500, 500, 240, 0, TAU)
  c.clip()
  electric(c, X, Y, k, q, 0, bend)
  for (let j = 0; j < 96; j++) {
    let h = j * 5 - 239
    line(c, 255, 500 + h, 745, 500 + h, '#001a1145', 0.74)
  }
  const sheen = c.createRadialGradient(445, 432, 123, 500, 500, 250)
  sheen.addColorStop(0, '#8bfed505')
  sheen.addColorStop(0.82, '#d0ffe302')
  sheen.addColorStop(1, '#0e1c13be')
  rect(c, 255, 255, 490, 490, sheen)
  path(c, 'M294 421 Q341 281 486 283 L459 322 Q341 331 294 421', '#d2f4da12')
  path(c, 'M289 450 Q347 263 516 277', null, '#b9e2c329', 2)
  c.restore()
  for (let i = 0; i < 3; i++) {
    oval(c, 102 + i * 23, 725, 5.8, 5.8, I, steel, 1.2)
    oval(c, 102 + i * 23, 725, 3.9, 3.9, i < 2 ? ph : a > 0.6 ? '#ed9d49' : '#38250e')
  }
  hand(c, t, a)
}

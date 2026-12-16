import {
  S,
  TAU,
  pi,
  mix,
  cos,
  sin,
  alpha,
  group,
  back,
  grad,
  txt,
  rect,
  oval,
  line,
  path,
  poly,
  clamp,
  mono,
  sans,
  vignette,
  rand,
} from '../kit/index.js'
import { rider, pose, neck, pouch, bill, wing, frameD } from '../rig/bird.js'
const C = '#8adbd8',
  G = '#f2c475',
  N = '#101c28',
  SIL = '#f0efe2',
  B = '#6e8897',
  T = '#253746'
const lines = [
  '<svg viewBox="-160 -310 350 330">',
  '  <g id="bicycle">',
  '    <circle cx="-90" cy="-55"',
  '            r="52" />',
  '    <circle cx="96" cy="-55"',
  '            r="52" />',
  '    <path d="' + frameD + '"/>',
  '  </g>',
  '  <g id="pelican">',
  '    <path id="plume"',
  '      d="' + neck + '"/>',
  '    <path id="pouch"',
  '      d="' + pouch + '"/>',
  '    <path id="beak"',
  '      d="' + bill + '"/>',
  '    <path id="wing"',
  '      d="' + wing + '"/>',
  '  </g>',
  '</svg>',
]
const clampLines = lines.map((s) => (s.length > 36 ? s.slice(0, 33) + '…' : s))
const measures = new Map()
function trace(c, d, p, col) {
  if (!measures.has(d)) {
    let node = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    node.setAttribute('d', d)
    measures.set(d, [node, node.getTotalLength()])
  }
  let [node, len] = measures.get(d)
  p = clamp(p)
  c.save()
  path(c, d, null, '#91cdcf27', 0.95)
  if (p > 0) {
    c.setLineDash([len * p, len + 0.01])
    path(c, d, null, col, 1.3)
    c.setLineDash([])
    if (p < 1) {
      let v = node.getPointAtLength(len * p)
      c.shadowBlur = 13
      c.shadowColor = col
      oval(c, v.x, v.y, 2.2, 2.2, '#fff')
      rect(c, v.x - 4.5, v.y - 4.5, 9, 9, null, col, 0.55)
    }
  }
  c.restore()
}
function jewel(c, x, y, t, k) {
  let ivory = grad(c, 0, -282, 12, -145, '#fffef3', '#efecda', '#c8dee0', '#8eacbd')
  let copper = grad(c, 81, -255, 65, -210, '#f9c865', '#e17b39', '#c95739')
  let rim = grad(c, -60, -109, 96, 0, '#c18a4c', '#fff8b8', '#af773e', '#ffe99b')
  rider(c, x, y, k, t, {
    body: ivory,
    ink: '#101c2b',
    shade: '#899faf',
    beak: '#ffd667',
    sac: copper,
    metal: rim,
    bike: '#ef8b47',
    spokes: 24,
    lw: 2.35,
    eye: '#fffab8',
    shadow: '#060c13bb',
    behind(z, m) {
      for (let X of [-90, 96]) {
        oval(z, X, -55, 54.5, 54.5, null, '#9fbdc4', 1)
        for (let i = 0; i < 24; i++) {
          let a = m.wheel + (i * pi) / 12
          line(
            z,
            X + 5 * cos(a),
            -55 + 5 * sin(a),
            X + 49 * cos(a + 0.19),
            -55 + 49 * sin(a + 0.19),
            '#91a7b0',
            0.65,
          )
        }
      }
      path(z, 'M-149 -62Q-128 -136 -57 -105 M57 -102 Q139 -133 155 -48', null, rim, 2.5)
      path(z, 'M-122 -122 H-62 L-87 -59Z', null, '#93aaab', 1.7)
      path(z, 'M53 -148 L72 -175 H87', null, '#cfdfdc', 3)
      oval(z, 87, -175, 4, 4, G)
    },
    wheel(z, m) {
      for (let i = 0; i < 12; i++)
        group(
          z,
          0,
          0,
          1,
          () => {
            path(z, 'M0 0 L44 9 L48 0', null, '#f9d790a0', 0.59)
            oval(z, 48, 0, 1.2, 1.2, '#fff8dd')
          },
          m.wheel + (i * pi) / 6,
        )
      oval(z, 0, 0, 5, 5, rim, '#e8daba', 0.75)
      oval(z, 0, 0, 2, 2, N)
    },
    plumage(z, m) {
      path(z, 'M-5 -253 C-20 -238 3 -211 -11 -201 Q10 -207 4 -235 Q3 -253 15 -271', null, '#607d89', 1.1)
      for (let i = 0; i < 5; i++)
        path(
          z,
          'M' + (i * 4 - 4) + ' -233 q' + (12 + i) + ' 25 ' + i * 1.24 + ' 37',
          null,
          '#748d92',
          0.6,
        )
      path(
        z,
        'M17 -277 Q-6 -293 -28 -267 Q-10 -278 -8 -270 Q-18 -263 -20 -250 Q-7 -267 10 -267Z',
        ivory,
        '#314d5e',
        1,
      )
      for (let i = 0; i < 4; i++)
        path(
          z,
          'M' + (51 + i * 3) + ' -244 Q' + (67 + i * 7) + ' -191 ' + (112 + i * 8) + ' -219',
          null,
          '#fce3a1',
          0.68,
        )
    },
    face(z) {
      path(z, 'M17 -266 Q30 -281 50 -270', null, '#ac6f3c', 1.35)
      oval(z, 58, -264, 4, 1.45, '#724424', null, 0, 0.18)
    },
    detail(z, m) {
      for (let i = 0; i < 12; i++) {
        group(
          z,
          -33 + i * 6,
          -173 + i * 1.8,
          1 - i * 0.036,
          () => {
            path(
              z,
              'M0 0Q-13 1 -37 1 Q-31 9 -8 8 Q4 7 7 3',
              i % 3 ? '#e6ebdd' : '#c7d9d3',
              '#58777f',
              0.55,
            )
            path(z, 'M-31 3Q-22 6 -5 5', null, '#819fa7', 0.46)
          },
          -0.2 + i * 0.038,
        )
      }
      group(
        z,
        -7,
        -205,
        1,
        () => {
          path(
            z,
            'M0 -3Q-14 -19 -45 -14T-94 -24L-85 -13L-97 -10 Q-70 0 -44 -8T-4 3Z',
            '#a8322a',
            '#ff9460',
            0.56,
          )
          path(z, 'M-2 -3Q-19 -16 -53 -19L-40 -10L-56 -9 Q-14 -8 -2 3Z', '#d75533', '#f8945e', 0.54)
        },
        0.09 * sin(7 * t),
      )
      path(z, 'M-11 -207 Q6 -205 19 -214 L22 -206 Q9 -199 -9 -199Z', '#c33c31', '#561e18', 0.6)
      oval(z, -10, -203, 4.5, 5, '#d65638', '#77352b', 0.7)
    },
    front(z, m) {
      path(z, frameD, null, '#ffe789', 0.72)
      for (let i = 0; i < 19; i++) {
        let a = m.a + (i * TAU) / 19
        oval(z, 10.5 * cos(a), -65 + 10.5 * sin(a), 0.85, 0.85, G)
      }
      oval(z, 0, -65, 4, 4, N, G, 1)
      for (let [x, y] of [
        [-90, -55],
        [96, -55],
        [0, -65],
        [76, -166],
      ]) {
        let u = Math.pow(0.5 + 0.5 * sin(t * 5 + x * 0.13), 12)
        alpha(z, u, () => {
          path(z, 'M' + x + ' ' + y + 'm-12 0l11 -1 1 -13 1 13 11 1-11 1-1 13-1-13Z', '#fffbe2')
        })
      }
    },
  })
}
export function draw(c, { t, x, y }) {
  let u = S(-0.06, 1, t),
    p = clamp(t / 3.93) * 19
  back(c, '#0e151e')
  let edge = 352 * u
  rect(c, edge, 216, 1000 - edge, 569, grad(c, 400, 230, 910, 780, '#111e2b', '#192d39', '#0e1926'))
  for (let j = -1; j < 43; j++) line(c, edge + j * 24, 219, edge + j * 24, 782, '#739aab16', 0.65)
  for (let j = 0; j < 24; j++) line(c, edge, 219 + j * 24, 1000, 219 + j * 24, '#739aab16', 0.65)
  let X = mix(x, 662 + sin(t * 1.4) * 12, u),
    Y = mix(660, 709, u),
    k = 0.95 + 0.43 * u
  alpha(c, u, () => {
    rect(c, 0, 219, 352, 562.5, N)
    rect(c, 0, 219, 1000, 39, '#0b121b')
    rect(c, 0, 747, 1000, 35, '#0b121b')
    line(c, 352, 219, 352, 747, T, 1.4)
    for (let j = 0; j < 3; j++) oval(c, 25 + 16 * j, 238, 4, 4, [G, '#e69174', C][j])
    txt(c, 'pelican.svg', 86, 238, 14, SIL, mono)
    txt(c, 'SVG   /   PREVIEW', 373, 238, 13, B, mono)
    txt(c, '1920 × 1080     60p', 974, 238, 13, B, mono, 'right')
    txt(c, '⑇   main      0 errors', 18, 764, 13, C, mono)
    txt(
      c,
      'Ln ' + (1 + Math.min(18, Math.floor(p))) + '    UTF-8     SVG',
      970,
      764,
      13,
      '#afc6cd',
      mono,
      'right',
    )
    for (let j = 0; j < 19; j++) {
      let Y = 291 + 22.9 * j
      txt(c, '' + (j + 1), 35, Y, 13, B, mono, 'right')
      if (j > p) continue
      if (j === Math.floor(p)) rect(c, 45, Y - 11, 300, 22, '#293946')
      let s = clampLines[j],
        n = Math.floor(clamp((p - j) * 1.84) * s.length)
      let x = 52
      for (let token of s.slice(0, n).split(/("[^"]*"?|[<>=/]+|\s+)/g)) {
        if (!token) continue
        txt(
          c,
          token,
          x,
          Y,
          14,
          token.startsWith('"')
            ? G
            : /[<>/=]/.test(token)
              ? '#a0afbe'
              : /^(svg|g|path|circle)$/.test(token)
                ? '#ea9988'
                : C,
          mono,
        )
        x += c.measureText(token).width
      }
      if (Math.floor(p) === j && (t * 5) % 1 < 0.8) rect(c, x, Y - 8, 1.7, 16, '#fff')
    }
    for (let j = 0; j < 12; j++) line(c, 373, 280 + j * 39, 379, 280 + j * 39, B, 0.75)
    for (let j = 0; j < 21; j++) line(c, 395 + j * 28, 732, 395 + j * 28, 736, B, 0.75)
  })
  let r = rand(1414)
  for (let i = 0; i < 60; i++) {
    let a = 360 + r() * 640,
      b = 275 + ((r() * 445 - t * 24 + 445) % 445)
    oval(c, a, b, r() * 0.92, r() * 0.56, '#f5d59470')
  }
  line(c, edge, Y + 2, 1000, Y + 2, '#bba576', 1)
  for (let j = 0; j < 37; j++) {
    let v = 368 + ((j * 23 - t * 108 + 680) % 800)
    line(c, v, Y + 6, v + 8, Y + 6, '#d9c29766', 0.95)
  }
  alpha(c, u * (1 - S(3.72, 4.48, t) * 0.82), () =>
    group(c, X, Y, k, () => {
      for (let [x, y, r] of [
        [-90, -55, 57],
        [96, -55, 57],
        [34, -260, 34],
      ]) {
        oval(c, x, y, r, r, null, '#bce7e553', 0.58)
        line(c, x - r - 5, y, x + r + 5, y, '#bce7e553', 0.52)
        line(c, x, y - r - 6, x, y + r + 6, '#bce7e553', 0.52)
      }
      for (let [a, b] of [
        [-138, -288],
        [170, -288],
        [-138, -2],
        [170, -2],
      ])
        rect(c, a - 2, b - 2, 4, 4, N, C, 0.65)
      rect(c, -138, -288, 308, 286, null, '#9ecbc84a', 0.55)
      let m = pose(t)
      for (let j = 0; j < 2; j++) {
        let x = j ? 96 : -90
        trace(c, 'M' + x + ' -107a52 52 0 1 1 -.01 0', p * 0.65 - j - 0.5, C)
        for (let i = 0; i < clamp(p * 0.45 - j) * 16; i++) {
          let a = (i * TAU) / 16 + m.wheel
          line(c, x, -55, x + 50 * cos(a), -55 + 50 * sin(a), '#96d2d7', 0.6)
        }
        poly(c, m.legs[j], null, '#9de2dc', 1, false)
      }
      trace(c, frameD, (p - 4) * 0.52, G)
      trace(c, neck, (p - 7) * 0.36, SIL)
      trace(c, pouch, (p - 10) * 0.7, G)
      trace(c, bill, (p - 12) * 0.74, G)
      trace(c, wing, (p - 14) * 0.55, SIL)
      oval(c, 34, -260, 7, 7, null, SIL, 1)
    }),
  )
  let complete = S(3.18, 4.14, t)
  alpha(c, 1 - u + u * 0.08, () => jewel(c, X, Y, t, k))
  if (complete > 0) {
    c.save()
    c.beginPath()
    c.rect(X - 225, Y - 427, complete * 500, 467)
    c.clip()
    jewel(c, X, Y, t, k)
    c.restore()
  }
  alpha(c, S(4, 4.34, t), () => {
    txt(c, '✓  20 / 20', 964, 288, 14, C, mono, 'right')
  })
  vignette(c, 0.16)
}

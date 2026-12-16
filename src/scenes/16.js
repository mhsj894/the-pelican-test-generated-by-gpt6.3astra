import { S, clamp, sin, cos, TAU, rand, canvas, ctx, group, TOP } from '../kit/index.js'
import { pose } from '../rig/bird.js'
// Original 320 × 180 seacoast cartridge, with a fixed 16-ink palette.
const pal = [
  '#15183c',
  '#2d3561',
  '#455386',
  '#4176ae',
  '#159bca',
  '#5edbe2',
  '#ffe6b8',
  '#fffbf1',
  '#ffbe77',
  '#fa6a47',
  '#bc3850',
  '#7d3351',
  '#168175',
  '#50bf68',
  '#c0df58',
  '#ffda3e',
]
const art = {
  1: ['00100', '01100', '10100', '00100', '00100', '00100', '11111'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  I: ['111', '010', '010', '010', '010', '010', '111'],
  D: ['11110', '01001', '01001', '01001', '01001', '01001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  0: ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  2: ['11110', '00001', '00001', '01110', '10000', '10000', '11111'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  ' ': ['000'],
}
function tools(c) {
  const round = Math.round
  function r(x, y, w, h, f) {
    c.fillStyle = pal[f]
    c.fillRect(round(x), round(y), round(w), round(h))
  }
  function l(x, y, X, Y, f, s = 1) {
    let n = Math.max(Math.abs(X - x), Math.abs(Y - y), 1)
    for (let j = 0; j <= Math.ceil(n); j++) r(x + ((X - x) * j) / n, y + ((Y - y) * j) / n, s, s, f)
  }
  function dot(x, y, a, b, f) {
    for (let j = -b; j <= b; j++) {
      let k = round(a * Math.sqrt(1 - (j * j) / (b * b)))
      r(x - k, y + j, 2 * k + 1, 1, f)
    }
  }
  function ring(x, y, k, f) {
    for (let j = 0; j < 100; j++) r(x + k * cos((j * TAU) / 100), y + k * sin((j * TAU) / 100), 1, 1, f)
  }
  function shape(points, f, edge = 0) {
    let ys = points.map((p) => p[1]),
      pairs = points.map((a, i) => [a, points[(i + 1) % points.length]])
    for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
      let hits = []
      for (let [[x1, y1], [x2, y2]] of pairs)
        if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y)) hits.push(x1 + ((x2 - x1) * (y - y1)) / (y2 - y1))
      hits.sort((a, b) => a - b)
      for (let j = 0; j + 1 < hits.length; j += 2) r(hits[j], y, hits[j + 1] - hits[j], 1, f)
    }
    if (edge !== null) for (let [a, b] of pairs) l(...a, ...b, edge)
  }
  function label(x, y, s, p, k = 1) {
    for (let ch of s) {
      let a = art[ch]
      for (let j = 0; j < a.length; j++)
        for (let i = 0; i < a[j].length; i++) if (a[j][i] === '1') r(x + k * i, y + k * j, k, k, p)
      x += k * (a[0].length + 1)
    }
  }
  function token(x, y, w = 6) {
    dot(x, y, w, 8, 0)
    dot(x, y, w - 1, 7, 8)
    dot(x, y - 1, w - 1, 6, 15)
    if (w >= 4) {
      dot(x, y, w - 3, 5, 9)
      dot(x, y, w - 4, 4, 15)
      r(x - 2, y - 5, 2, 2, 7)
    } else r(x, y - 4, 1, 6, 7)
  }
  return { r, l, dot, ring, shape, label, token }
}
let backdrop, ground, sprite
function staticArt() {
  if (backdrop) return
  backdrop = canvas(550, 180)
  ground = canvas(1050, 180)
  sprite = canvas(112, 118)
  let b = tools(ctx(backdrop)),
    u = rand(16)
  b.r(0, 0, 550, 180, 4)
  b.r(0, 44, 550, 69, 5)
  b.dot(288, 59, 28, 28, 6)
  b.dot(288, 59, 24, 24, 15)
  for (let i = 0; i < 29; i++) {
    let x = u() * 543,
      y = 23 + u() * 63
    if (Math.abs(x - 274) < 43 && y < 88) continue
    for (let j = 0; j < 3; j++) {
      let h = 6 + (j % 2) * 7
      for (let z = 0; z <= h; z++) {
        let k = Math.round((11 + j) * Math.sqrt(1 - (z * z) / (h * h)))
        b.r(x + j * 10 - k, y - z, 2 * k + 1, 1, 7)
      }
    }
    b.r(x - 15, y - 1, 51, 2, 6)
  }
  for (let j = 0; j < 15; j++) {
    let x = j * 43,
      y = 69 + u() * 30
    b.shape(
      [
        [x - 22, 116],
        [x - 20, Math.floor(y + 15)],
        [x - 8, Math.floor(y)],
        [x + 6, Math.floor(y)],
        [x + 17, Math.floor(y + 17)],
        [x + 32, 116],
      ],
      3,
      null,
    )
    for (let i = 0; i < 9; i++) b.r(x - 9 + u() * 19, y + 6 + u() * 12, 1, 9, 4)
  }
  b.r(0, 111, 550, 69, 3)
  b.r(0, 112, 550, 26, 4)
  b.r(0, 111, 550, 2, 7)
  for (let j = 0; j < 730; j++) b.r(u() * 550, 112 + u() * 69, 2 + u() * 8, 1, j % 5 ? 5 : 7)
  for (let x of [69, 365, 459]) {
    b.shape(
      [
        [x - 38, 114],
        [x - 29, 99],
        [x - 8, 87],
        [x + 15, 90],
        [x + 32, 108],
        [x + 42, 114],
      ],
      2,
      1,
    )
    b.shape(
      [
        [x - 8, 90],
        [x - 5, 52],
        [x + 5, 52],
        [x + 9, 90],
      ],
      7,
      1,
    )
    for (let i = 0; i < 3; i++) {
      b.r(x - i - 5, 58 + i * 12, 11 + i * 2, 5, 9)
      b.r(x + 1, 52 + i * 12, 2, 4, 1)
    }
    b.r(x - 8, 48, 17, 5, 1)
    b.r(x - 5, 41, 11, 8, 1)
    b.r(x - 3, 43, 7, 5, 15)
    b.shape(
      [
        [x - 8, 41],
        [x, 34],
        [x + 8, 41],
      ],
      9,
      1,
    )
    for (let i = 0; i < 11; i++) b.dot(x - 21 + u() * 40, 90 + u() * 9, 4 + Math.floor(4 * u()), 5, 12)
    b.r(x - 17, 89, 33, 2, 13)
  }
  let g = tools(ctx(ground))
  for (let x = 0; x < 1050; x += 16) {
    if (x >= 368 && x < 448) continue
    g.r(x, 141, 16, 39, 0)
    for (let y = 149; y < 180; y += 10) {
      g.r(x + 1, y, 15, 9, 11)
      g.r(x + 1, y, 12, 5, 10)
      for (let j = 0; j < 3; j++) g.r(x + 2 + u() * 9, y + u() * 4, 2, 2, j % 2 ? 9 : 11)
    }
    g.r(x, 142, 16, 7, 12)
    g.r(x, 142, 16, 4, 13)
    g.r(x, 142, 16, 2, 14)
    for (let j = 0; j < 4; j++) g.r(x + 4 * j, 145, 2, 1 + u() * 4, 13)
    if (u() > 0.44) {
      for (let j = 0; j < 6; j++) g.l(x + 8, 140, x + u() * 15, 139 - u() * 6, 12)
      for (let j = 0; j < 3; j++) g.r(x + 2 + u() * 12, 133 + u() * 5, 2, 2, j % 2 ? 7 : 15)
    }
  }
  for (let x of [84, 315, 497, 725]) {
    g.r(x, 116, 3, 25, 0)
    g.r(x + 1, 116, 1, 24, 8)
    g.shape(
      [
        [x - 10, 114],
        [x + 7, 114],
        [x + 13, 120],
        [x + 7, 126],
        [x - 10, 126],
      ],
      9,
    )
    g.r(x - 7, 119, 12, 3, 7)
    g.l(x + 2, 116, x + 6, 120, 7, 2)
    g.l(x + 6, 120, x + 2, 123, 7, 2)
  }
}
function cycle(q) {
  const c = ctx(sprite),
    { r, l, dot, ring, shape } = tools(c),
    m = pose(q),
    a = m.a
  c.clearRect(0, 0, 112, 118)
  c.save()
  c.translate(54, 108)
  for (let x of [-20, 21]) {
    for (let j = 0; j < 8; j++) {
      let t = m.wheel + (j * TAU) / 8
      l(x, -12, x + 11 * cos(t), -12 + 11 * sin(t), 1)
    }
    ring(x, -12, 12, 0)
    ring(x, -12, 11, 0)
    ring(x, -12, 10, 7)
    dot(x, -12, 2, 2, 8)
    r(x, -12, 1, 1, 0)
  }
  let frame = [
    [-20, -12, -10, -30],
    [-10, -30, 0, -14],
    [0, -14, -20, -12],
    [-8, -28, 14, -29],
    [14, -29, 0, -14],
    [14, -33, 21, -12],
  ]
  for (let [x, y, X, Y] of frame) l(x - 1, y - 1, X - 1, Y - 1, 0, 3)
  for (let p of frame) l(...p, 15)
  l(14, -34, 18, -36, 0, 2)
  r(-15, -33, 12, 3, 0)
  for (let [a, b, d] of m.legs) {
    for (let p of [a, b, d]) {
      p[0] = Math.round(p[0] * 0.215)
      p[1] = Math.round(p[1] * 0.215)
    }
    l(a[0] - 1, a[1] - 1, b[0] - 1, b[1] - 1, 0, 4)
    l(b[0] - 1, b[1] - 1, d[0] - 1, d[1] - 1, 0, 4)
    l(...a, ...b, 8, 2)
    l(...b, ...d, 8, 2)
    r(d[0] - 1, d[1] - 1, 7, 4, 0)
    r(d[0], d[1], 5, 2, 9)
  }
  c.translate(0, Math.round(cos(a * 2) * 0.8))
  shape(
    [
      [-32, -43],
      [-15, -42],
      [-9, -46],
      [0, -45],
      [-1, -58],
      [4, -63],
      [10, -62],
      [13, -58],
      [11, -50],
      [7, -49],
      [9, -42],
      [3, -34],
      [-10, -31],
      [-20, -34],
    ],
    7,
  )
  shape(
    [
      [7, -58],
      [15, -58],
      [36, -53],
      [38, -51],
      [29, -46],
      [19, -45],
      [13, -47],
      [8, -52],
    ],
    9,
  )
  shape(
    [
      [9, -58],
      [17, -58],
      [37, -53],
      [38, -51],
      [11, -53],
    ],
    15,
  )
  l(13, -57, 21, -56, 7)
  l(15, -47, 26, -46, 8)
  shape(
    [
      [-3, -59],
      [-4, -62],
      [2, -66],
      [9, -66],
      [13, -61],
      [18, -61],
      [18, -59],
    ],
    10,
  )
  r(1, -64, 8, 3, 9)
  r(4, -64, 3, 3, 7)
  r(4, -57, 4, 4, 0)
  r(5, -57, 1, 2, 7)
  let dy = Math.round(sin(a) * 2)
  shape(
    [
      [3, -50],
      [-11, -50],
      [-23, -54 + dy],
      [-37, -52 + dy],
      [-32, -49 + dy],
      [-36, -46 + dy],
      [-21, -48 + dy],
      [-7, -45],
      [6, -46],
    ],
    9,
  )
  l(-21, -52 + dy, -30, -51 + dy, 15)
  shape(
    [
      [-25, -37],
      [-11, -44],
      [0, -40],
      [9, -37],
      [17, -37],
      [17, -34],
      [2, -33],
      [-10, -34],
    ],
    7,
  )
  l(-19, -37, -10, -38, 3)
  l(-8, -36, 4, -35, 5)
  c.restore()
}
export function draw(c, { t, q, x, y }) {
  staticArt()
  cycle(q)
  let u = S(-0.03, 0.45, t) * S(6.05, 5.55, t)
  let jump = Math.max(0, 1 - ((q - 2.5) / 0.82) ** 2),
    px = x * 0.32,
    py = 141 - 39 * jump
  group(c, 0, TOP, 3.125, () => {
    c.imageSmoothingEnabled = false
    c.drawImage(backdrop, -24 - 16 * t, 0)
    for (let j = 0; j < 11; j++) {
      let p = (j * 37 - 30 * t + 370) % 370,
        v = 121 + 9 * sin(q * TAU + j)
      group(c, p, v, 1, () => {
        let g = tools(c)
        g.r(-3, 0, 7, 1, 7)
        g.r(-1, -1, 3, 1, 7)
      })
    }
    c.drawImage(ground, -(408 - 146 + 100 * (t - 2.5)), 0)
    let g = tools(c)
    if (q < 2.5) g.token(178 + 100 * (2.5 - t), 50, 2 + Math.round(4 * Math.abs(cos(q * TAU))))
    let k = 1.27 - 0.27 * u
    c.drawImage(sprite, px - 54 * k, py - 108 * k, 112 * k, 118 * k)
    if (q >= 2.5 && q < 3.55) {
      let d = q - 2.5,
        xx = Math.round(px),
        v = Math.round(18 + 12 * d)
      for (let j = 0; j < 9; j++) {
        let a = j * 0.7,
          r = 10 + d * 54,
          X = 178 + r * cos(a),
          Y = 50 + r * sin(a)
        g.r(X - 2, Y, 5, 1, j % 2 ? 15 : 7)
        g.r(X, Y - 2, 1, 5, j % 2 ? 15 : 7)
      }
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) g.label(xx - 17 + i, v + j, '1UP', 0, 2)
      g.label(xx - 17, v, '1UP', 15, 2)
    }
    g.r(202, 8, 108, 17, 0)
    g.r(203, 9, 106, 15, 1)
    g.label(209, 13, 'TIDE 03', 7)
    g.token(263, 16, 5)
    g.label(277, 13, q < 2.5 ? 'X 01' : 'X 02', 15)
  })
}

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
let backdrop, ground, sprite, shore, orchard
// Darker faces are inset into the cliffs. Their repeating strata break at the pit.
function cliff(g, x, u) {
  let seam = 5 + Math.floor(u() * 10)
  g.r(x, 141, 16, 39, 0)
  g.r(x, 147, 16, 33, 11)
  g.r(x + 2, 147, 12, 33, 10)
  g.r(x + 2, 147, 2, 33, 9)
  g.r(x + seam, 149, 2, 23, 11)
  for (let j = 0; j < 4; j++) {
    let y = 149 + j * 9
    g.r(x + 1, y, 15, 1, 11)
    g.r(x + seam - 3, y + 6, 7, 2, 11)
    g.r(x + 4, y + 1, 4, 2, 8)
    g.r(x + 5, y + 5, 1, 2, 8)
  }
  g.shape(
    [
      [x, 153],
      [x + 5, 156],
      [x + 8, 162],
      [x + 15, 161],
      [x + 15, 180],
      [x, 180],
    ],
    1,
    null,
  )
  for (let j = 0; j < 3; j++) {
    let a = x + 2 + j * 5,
      v = 155 + Math.floor(u() * 11)
    g.r(a, v, 3, 23, 11)
    g.r(a + 1, v + 4, 2, 9, 10)
  }
  g.r(x, 142, 16, 7, 12)
  g.r(x, 142, 16, 4, 13)
  g.r(x, 142, 16, 2, 14)
  for (let i = 0; i < 5; i++) {
    let w = Math.floor(2 + u() * 6)
    g.r(x + i * 3, 145, 2, w, 12)
    g.r(x + i * 3, 145, 1, w - 1, 13)
  }
  if (u() > 0.55) {
    let w = 6 + Math.floor(12 * u())
    g.r(x + 7, 147, 1, w, 12)
    for (let j = 0; j < w - 2; j += 4) {
      g.r(x + 4, 147 + j, 3, 2, 13)
      g.r(x + 8, 149 + j, 3, 2, 13)
      g.r(x + 9, 149 + j, 1, 1, 14)
    }
  }
}
function pine(g, x, y, h) {
  g.r(x - 1, y - h, 2, h, 1)
  for (let j = 0; j < 3; j++) {
    let Y = y - h + j * 4,
      d = 3 + j * 2
    g.shape(
      [
        [x, Y - 4],
        [x - d, Y + 6],
        [x + d, Y + 6],
      ],
      12,
      null,
    )
    g.l(x, Y - 4, x - d, Y + 5, 13)
    g.r(x - d, Y + 5, 3, 1, 14)
  }
}
function sail(g, x, y, k) {
  g.r(x, y - 18 * k, k, 17 * k, 1)
  g.shape(
    [
      [x - 1, y - 18 * k],
      [x - 9 * k, y - 5 * k],
      [x - 1, y - 5 * k],
    ],
    7,
    null,
  )
  g.shape(
    [
      [x + 2, y - 14 * k],
      [x + 7 * k, y - 5 * k],
      [x + 2, y - 5 * k],
    ],
    8,
    null,
  )
  g.shape(
    [
      [x - 11 * k, y - 4 * k],
      [x + 9 * k, y - 4 * k],
      [x + 5 * k, y],
      [x - 7 * k, y],
    ],
    1,
    null,
  )
  g.r(x - 10 * k, y - 4 * k, 19 * k, 1, 9)
}
function steamer(g, x, y, q) {
  for (let j = 0; j < 5; j++) {
    let u = (q * 1.22 + j * 0.2) % 1
    if (u < 0) continue
    g.dot(x + 6 + 17 * u, y - 21 - 5 * u, Math.round(2 + u * 2), 1, j % 3 ? 7 : 6)
  }
  g.r(x + 3, y - 20, 5, 11, 10)
  g.r(x + 2, y - 21, 7, 3, 1)
  g.r(x - 9, y - 15, 10, 8, 7)
  g.r(x - 11, y - 16, 14, 2, 9)
  g.r(x - 8, y - 13, 3, 3, 3)
  g.r(x - 4, y - 13, 3, 3, 3)
  g.r(x - 17, y - 9, 31, 5, 6)
  g.r(x - 12, y - 26, 1, 18, 1)
  g.r(x - 11, y - 26, 7, 3, 9)
  g.shape(
    [
      [x - 23, y - 7],
      [x + 17, y - 7],
      [x + 16, y - 2],
      [x + 10, y],
      [x - 16, y],
    ],
    1,
    0,
  )
  g.r(x - 18, y - 5, 34, 2, 9)
  g.r(x + 10, y - 11, 5, 2, 8)
  for (let j = 0; j < 5; j++) g.r(x - 11 + j * 5, y - 9, 2, 2, 1)
  for (let j = 0; j < 8; j++) g.r(x + 9 + j * 4, y + Math.round(2 * sin(j + q * 8)), 5, 1, 7)
  g.r(x - 23, y + 1, 34, 1, 7)
}
function landscape(g) {
  let u = rand(968)
  for (let i = 0; i < 49; i++) {
    let x = i * 11,
      y = Math.round(91 + 7 * sin(i * 0.52) + 2 * cos(0.2 * i))
    g.r(x, y, 13, 111 - y, 2)
    for (let j = 0; j < 3; j++) {
      let X = x + 3 * j,
        h = Math.floor(u() * 11 + 5)
      g.r(X, y + 2, 2, h, 3)
      g.r(X, y + 1, 2, 2, 5)
      g.r(X, y + h, 1, 4, 1)
    }
    g.dot(x + 2, y, 8, 4, 12)
    g.dot(x + 5, y - 2, 5, 2, 13)
    if (i % 3 === 0) pine(g, x, y, 14)
    if (i % 5 === 1 && i !== 21) {
      g.r(x - 2, y - 8, 8, 8, 6)
      g.r(x + 1, y - 5, 2, 5, 2)
      g.shape(
        [
          [x - 5, y - 8],
          [x + 1, y - 15],
          [x + 8, y - 8],
        ],
        10,
        1,
      )
      g.r(x + 5, y - 15, 1, 5, 1)
    }
  }
  for (let j = 0; j < 140; j++) g.r(u() * 550, 105 + u() * 7, 2 + u() * 4, 1, j % 2 ? 4 : 3)
}
function distantBirds(g, t, q) {
  for (let i = 0; i < 5; i++) {
    let x = ((i * 17 + 196 - t * 22 + 380) % 380) - 28
    let y = 29 + Math.abs(i - 2) * 6 + Math.round(3 * sin(q * 4 + i))
    let angle = Math.round(3 * cos(8 * q - i * 0.48))
    g.l(x - 4, y + angle, x, y, 1)
    g.l(x, y, x + 4, y + angle, 1)
    g.r(x - 1, y, 3, 1, 7)
  }
}
function staticArt() {
  if (backdrop) return
  backdrop = canvas(550, 180)
  ground = canvas(1050, 180)
  sprite = canvas(112, 118)
  shore = canvas(550, 180)
  orchard = canvas(650, 180)
  landscape(tools(ctx(shore)))
  let b = tools(ctx(backdrop)),
    u = rand(16)
  b.r(0, 0, 550, 180, 4)
  b.r(0, 0, 550, 17, 3)
  b.r(0, 49, 550, 64, 5)
  for (let j = 0; j < 6; j++) {
    for (let i = 0; i < 550; i += 2 + (j % 3)) b.r(i + (j % 2), 16 + j * 2, 1, 1, 3)
    for (let i = 0; i < 550; i += 2 + (j % 3)) b.r(i + (j % 2), 48 - j * 2, 1, 1, 5)
  }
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
    b.r(x - 7, y + 2, 19, 1, 7)
    b.r(x + 17, y + 3, 11, 1, 7)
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
  b = tools(ctx(orchard))
  for (let x of [111, 420, 637]) {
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
    b.r(x - 1, 25, 1, 11, 1)
    b.r(x, 25, 8, 4, 9)
    b.r(x - 2, 43, 3, 4, 7)
    for (let i = -1; i <= 1; i++) {
      b.r(x + i * 4, 48, 1, 5, 1)
      b.r(x + i * 4, 54, 1, 2, 1)
    }
    b.r(x - 10, 50, 20, 1, 7)
    pine(b, x - 21, 102, 19)
    pine(b, x + 19, 102, 16)
    for (let i = 0; i < 13; i++) b.r(x - 29 + i * 4, 102 + Math.floor(3 * sin(i * 12)), 2, 7, 1)
    for (let i = 0; i < 8; i++) b.r(x - 35 + i * 9, 115 + Math.floor(2 * cos(i * 11)), 6, 1, 5)
  }
  let g = tools(ctx(ground))
  for (let x = 0; x < 1050; x += 16) {
    if (x >= 368 && x < 448) continue
    cliff(g, x, u)
    if (u() > 0.44) {
      for (let j = 0; j < 6; j++) g.l(x + 8, 140, x + u() * 15, 139 - u() * 6, 12)
      for (let j = 0; j < 3; j++) g.r(x + 2 + u() * 12, 133 + u() * 5, 2, 2, j % 2 ? 7 : 15)
    }
  }
  for (let x of [66, 245, 534, 762, 905]) {
    g.r(x - 3, 102, 6, 40, 11)
    g.r(x - 1, 105, 2, 32, 9)
    for (let i = -2; i <= 2; i++) {
      let X = x + 7 * i,
        Y = 99 + 3 * Math.abs(i)
      g.dot(X, Y, 11, 9, 12)
      g.dot(X + 2, Y - 4, 9, 6, 13)
      g.dot(X + 2, Y - 6, 5, 3, 14)
      g.r(X + 1, Y + 3, 2, 3, 9)
    }
    g.r(x - 12, 131, 24, 6, 12)
    g.dot(x - 8, 133, 8, 6, 13)
    g.dot(x + 8, 137, 10, 4, 13)
  }
  for (let x of [84, 304, 488, 725]) {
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
let spriteTime
function cycle(q) {
  if (q === spriteTime) return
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
    r(x + 9 * cos(m.wheel) - 1, -13 + 9 * sin(m.wheel), 3, 2, 9)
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
  drawLeg(0)
  for (let [x, y, X, Y] of frame) l(x - 1, y - 1, X - 1, Y - 1, 0, 3)
  for (let p of frame) l(...p, 15)
  l(14, -34, 18, -36, 0, 2)
  r(-15, -33, 12, 3, 0)
  drawLeg(1)
  function drawLeg(i) {
    let [a, b, d] = m.legs[i].map((p) => p.map((v) => Math.round(v * 0.215)))
    l(0, -14, ...d, 0, 2)
    r(d[0] - 3, d[1], 7, 2, 0)
    l(a[0] - 1, a[1] - 1, b[0] - 1, b[1] - 1, 0, 4)
    l(b[0] - 1, b[1] - 1, d[0] - 1, d[1] - 2, 0, 4)
    l(...a, ...b, i ? 8 : 9, 2)
    l(...b, d[0], d[1] - 1, i ? 8 : 9, 2)
    r(d[0] - 1, d[1] - 2, 7, 3, 0)
    r(d[0], d[1] - 1, 5, 1, i ? 9 : 10)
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
  l(1, -50, 3, -44, 5)
  r(12, -55, 2, 1, 9)
  r(14, -51, 5, 1, 8)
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
  if (q >= 2.5 && q < 2.82) {
    r(4, -57, 4, 4, 7)
    r(4, -56, 5, 1, 0)
    r(5, -57, 3, 1, 0)
  }
  r(10, -61, 2, 1, 9)
  r(-14, -41, 3, 1, 5)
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
  l(-13, -39, -8, -40, 5)
  r(-4, -38, 5, 1, 6)
  r(6, -35, 4, 1, 6)
  c.restore()
  spriteTime = q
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
    c.drawImage(backdrop, -24 - 12 * t, 0)
    c.drawImage(shore, -20 - 19 * t, 0)
    const sea = tools(c)
    for (let j = 0; j < 3; j++) sail(sea, Math.round(122 + j * 146 - 28 * t), 118 + (j % 2) * 4, 1)
    c.drawImage(orchard, -29 - 37 * t, 0)
    steamer(sea, Math.round(286 - 56 * t), 134 + Math.round(sin(q * 4)), q)
    distantBirds(sea, t, q)
    for (let i = 0; i < 2; i++) {
      let x = [111, 420, 637][i] - 29 - 37 * t
      if (sin(q * TAU + i) > 0.2) {
        sea.r(x - 6, 45, 13, 1, 7)
        sea.r(x, 40, 1, 11, 7)
      }
    }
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
    if (q < 2.5) {
      let X = 187 + 100 * (2.5 - t),
        Y = 50 + 2 * Math.round(sin(q * TAU))
      g.token(X, Y, 2 + Math.round(4 * Math.abs(cos(q * TAU))))
      for (let i = 0; i < 3; i++) {
        let a = q * 6 + (i * TAU) / 3
        g.r(X + 10 * cos(a), Y + 12 * sin(a), 2, 2, 7)
      }
    }
    if (jump === 0) {
      for (let j = 0; j < 4; j++) {
        let w = (q * 4 + j * 0.25) % 1
        g.r(px - 34 - 16 * w, 138 - 3 * w, Math.max(1, 4 - 3 * w), 1, 7)
      }
    }
    let k = 1.27 - 0.27 * u
    c.drawImage(sprite, px - 54 * k, py - 108 * k, 112 * k, 118 * k)
    if (q >= 2.5 && q < 3.55) {
      let d = q - 2.5,
        xx = Math.round(px),
        v = Math.round(11 + 5 * cos(6 * d))
      for (let j = 0; j < 9; j++) {
        let a = j * 0.7,
          r = 10 + d * 54,
          X = 187 + r * cos(a),
          Y = 50 + r * sin(a)
        g.r(X - 2, Y, 5, 1, j % 2 ? 15 : 7)
        g.r(X, Y - 2, 1, 5, j % 2 ? 15 : 7)
      }
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) g.label(xx - 17 + i, v + j, '1UP', 0, 2)
      g.label(xx - 17, v, '1UP', q % 0.25 < 0.12 ? 15 : 7, 2)
      // A tiny awarded coin arcs into the score panel.
      let prog = clamp(d / 0.58)
      if (prog < 1 && prog > 0)
        g.token(187 + 76 * prog, 50 * (1 - prog) + 16 * prog - 11 * sin(prog * Math.PI), 4)
    }
    if (q >= 3.333 && q < 3.77) {
      let age = q - 3.333
      for (let j = 0; j < 11; j++) {
        let x = px + (j % 2 ? 1 : -1) * (20 + 32 * age) + (j % 4)
        g.r(x, 137 - 9 * (j % 3) * sin(age * 7), 2, 2, j % 3 ? 14 : 7)
      }
    }
    g.r(202, 8, 108, 17, 0)
    g.r(203, 9, 106, 15, 1)
    g.label(209, 13, 'TIDE 03', 7)
    g.token(263, 16, 5)
    if (q >= 2.5 && q < 3.25) {
      g.r(203, 8, 106, 1, 15)
      g.r(203, 24, 106, 1, 15)
    }
    g.label(277, 13, q < 2.5 ? 'X 01' : 'X 02', 15)
  })
}

import {
  TAU,
  S,
  rand,
  sin,
  cos,
  group,
  alpha,
  rect,
  poly,
  path,
  line,
  oval,
  grad,
  grain,
  vignette,
  layer,
  bake,
  clamp,
  txt,
  kai,
} from '../kit/index.js'
import { paper, ink, wash } from '../kit/ink.js'
import { rider } from '../rig/bird.js'
const black = '#222b26',
  paperwhite = '#e7e0ca'

// A deep ravine, with the light breaking through from the right. All brush marks
// are fixed in the painted landscape. The camera travels across the paper.
const mist = '#eae3ce',
  mid = '#4e574b',
  dark = '#1d241f'
function pine(c, x, y, k, r, col = black, dir = 1) {
  group(
    c,
    x,
    y,
    k * dir,
    () => {
      const tip = r() * 7 - 3.5
      const trunk = [
        [0, 2],
        [-4, -7],
        [-3, -13],
        [5, -21],
        [2, -28],
        [6, -33],
        [tip, -46],
        [tip + 5, -55],
      ]
      const crown = (x, y, v) => {
        for (let a = 0; a < 4; a++) {
          let X = x + (r() - 0.5) * 9 * v,
            Y = y - r() * 3 * v
          line(c, x, y + 0.1, X, Y, col, 0.65 * v)
          oval(c, X, Y, 3.4 * v, 1.3 * v, col)
          for (let j = 0; j < 12; j++) {
            let theta = 3.05 + j * 0.272,
              spread = (1 + r()) * v
            line(
              c,
              X,
              Y + 0.4,
              X + 3.9 * spread * cos(theta),
              Y + 2.4 * spread * sin(theta),
              col,
              0.24 + r() * 0.23,
            )
          }
        }
      }
      ink(c, broken(trunk, r, 0.23, 2), 3.4, col, 45, 0.49)
      poly(
        c,
        [
          [-9, 1],
          [-3, -5],
          [-7, -12],
          [1, -22],
          [-2, -27],
          [6, -35],
          [3, -29],
          [6, -21],
          [-3, -11],
          [3, -3],
          [10, 2],
          [0, 0.3],
        ],
        col,
      )
      for (let j = 0; j < 8; j++) {
        let u = trunk[(j % 6) + 1],
          v = trunk[(j % 6) + 2]
        if (j < 6) line(c, u[0] - 1, u[1], v[0] - 1, v[1], '#c0ae814c', 0.67)
      }
      for (let j = 1; j <= 8; j++) {
        let [X, Y] = trunk[Math.min(7, 1 + Math.ceil(j * 0.71))],
          f = j % 2 ? -1 : 1
        let w = (9.7 - j) * f * (1.9 + r() * 1.8),
          a = Y - 6 * r(),
          b = X + w * 0.44,
          d = X + w
        ink(
          c,
          broken(
            [
              [X, Y + 1],
              [b, a],
              [X + w * 0.59, a + 1],
              [d, a - 4],
            ],
            r,
            0.24,
            2,
          ),
          1.64,
          col,
          13 + j,
          0.64,
        )
        ink(
          c,
          [
            [b, a],
            [b + 2 * f, a - 2],
            [b + 2 * f, a - 6],
          ],
          0.86,
          col,
          21 + j,
          0.44,
        )
        crown(d, a - 4, 0.52 + r() * 0.64)
        crown(b + 2 * f, a - 6, 0.4 + 0.5 * r())
      }
      crown(tip + 5, -55, 1)
      for (let j = 0; j < 4; j++)
        ink(
          c,
          [
            [0, -4],
            [r() * 6 - 2, -1],
            [r() * 14 - 7, 0],
            [r() * 23 - 11, 2],
          ],
          1,
          col,
          j,
          0.4,
        )
    },
    0,
    k,
  )
}
// Displaced midpoint lines for a genuinely broken, craggy silhouette.
function broken(pts, r, noise = 1, steps = 3) {
  let out = pts
  for (let n = 0; n < steps; n++) {
    let dst = [out[0]]
    for (let i = 1; i < out.length; i++) {
      let [x, y] = out[i - 1],
        [X, Y] = out[i],
        d = Math.hypot(X - x, Y - y) * noise
      dst.push([0.5 * (x + X) + (r() - 0.5) * d, 0.5 * (y + Y) + (r() - 0.5) * d], out[i])
    }
    out = dst
  }
  return out
}
function mountain(c, x, y, w, h, s, seed) {
  let r = rand(seed),
    tone = (a) => 'rgba(32,40,34,' + a * s + ')'
  let pts = [
    [-1, 0.79],
    [-0.93, 0.41],
    [-0.87, 0.45],
    [-0.73, 0.24],
    [-0.63, 0.22],
    [-0.55, 0.04],
    [-0.29, 0.06],
    [-0.19, 0.02],
    [-0.07, 0.055],
    [0.08, -0.01],
    [0.13, 0.05],
    [0.31, 0.06],
    [0.44, 0.19],
    [0.56, 0.13],
    [0.67, 0.22],
    [0.72, 0.37],
    [0.81, 0.41],
    [0.92, 0.36],
    [1, 0.74],
  ]
  let top = broken(
    pts.map(([u, v]) => [x + u * w, y + (v + r() * 0.092) * h]),
    r,
    0.32,
    4,
  )
  c.save()
  poly(c, [...top, [x + w, y + h], [x - w, y + h]], paperwhite)
  c.clip()
  rect(
    c,
    x - w * 1.3,
    y - 44,
    2.6 * w,
    h + 66,
    grad(c, x - w, y, x + w, y + h * 0.25, tone(0.62), tone(0.33), tone(0.18)),
  )
  // Vertical gullies, alternately dry strokes and pooled ink.
  for (let a = 0; a < 93; a++) {
    let [X, Y] = top[Math.floor(r() * top.length)],
      H = h * (0.31 + r() * 0.54)
    let angle = (r() - 0.48) * w * 0.14
    let edge = broken(
      [
        [X, Y - 3],
        [X - 4, Y + H * 0.17],
        [X + angle, Y + H * 0.32],
        [X + angle + 3, Y + H * 0.56],
        [X + 2 * angle, Y + H],
      ],
      r,
      0.16,
      4,
    )
    let u = 5 + r() * w * 0.15
    poly(
      c,
      [...edge, ...edge.map(([A, B]) => [A + u, B + 4]).reverse()],
      grad(c, X, Y, X + u, Y, tone(0.12 + r() * 0.59), tone(0)),
    )
    ink(c, edge, 0.28 + r() * 1.52, tone(0.64), a, 0.86)
    for (let i = 0; i < 66; i++) {
      let [A, B] = edge[Math.floor(r() * edge.length)],
        j = r() ** 2 * u,
        dx = 0.1 + r() * 5,
        dy = r() * 13 + 1
      poly(
        c,
        [
          [A + j, B],
          [A + j - 0.7, B + dy * 0.28],
          [A + j - dx, B + dy],
        ],
        null,
        tone(0.17 + r() * 0.52),
        0.18 + r() * 0.99,
        false,
      )
    }
  }
  rect(
    c,
    x - w * 1.4,
    y,
    w * 2.8,
    h,
    grad(c, 0, y + 0.39 * h, 0, y + h, '#e7e0ca00', '#e7e0cabb', paperwhite),
  )
  c.restore()
  ink(c, top, 1.73, tone(0.86), seed, 0.8)
  for (let j = 0; j < 108; j++) {
    let [a, b] = top[Math.floor(r() * top.length)]
    if (j % 12 === 0) pine(c, a, b + 3, 0.073 + r() * 0.175, r, tone(0.63))
    for (let i = 0; i < 19; i++) oval(c, a + r() * 9, b - 6 + r() * 9, 1.95 * r(), 2 * r(), tone(0.5))
  }
}
function world(c) {
  paper(c, paperwhite)
  mountain(c, 868, 311, 268, 283, 0.45, 77)
  mountain(c, 171, 352, 236, 233, 0.56, 2)
  mountain(c, 498, 241, 214, 337, 0.98, 19)
  mountain(c, 362, 340, 115, 233, 0.69, 31)
  mountain(c, 717, 402, 114, 177, 0.57, 11)
  // The thin cascade breaks over a ledge and dissolves in distant spray.
  const r = rand(988)
  const fall = broken(
    [
      [588, 344],
      [597, 355],
      [602, 371],
      [602, 402],
      [601, 418],
      [597, 423],
      [601, 430],
      [603, 474],
      [601, 508],
    ],
    r,
    0.09,
    3,
  )
  poly(c, fall, null, '#141d15ae', 4.1, false)
  for (let j = 0; j < 11; j++) {
    let u = r() * 3 - 1.5
    let source = fall.map(([x, y]) => [x + u * (1 + (y - 344) * 0.007) + r() * 0.83, y])
    poly(c, source.slice(j, 63 - Math.floor(13 * r())), null, '#fff7dfcd', 0.5 + 0.7 * r(), false)
  }
  for (let i = 0; i < 72; i++) {
    let y = 419 + r() * 15,
      x = 598 + (r() - 0.5) * 15
    oval(c, x, y, r() * 1.62, 0.67 * r(), '#fff7df9a')
  }
  for (let i = 0; i < 24; i++)
    wash(c, 603 + 30 * r() - 15, 498 + 25 * r(), r() * 26, 4 + r() * 14, '#f9f5dc', i, 0.047)
  grain(c, 0.07)
}
function cloud(c, r, x, y, w, h, a) {
  group(
    c,
    x,
    y,
    1,
    () => {
      let g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
      g.addColorStop(0, 'rgba(248,243,220,' + a + ')')
      g.addColorStop(0.46, 'rgba(248,243,220,' + a * 0.65 + ')')
      g.addColorStop(1, 'rgba(248,243,220,0)')
      c.scale(w, h)
      rect(c, -1, -1, 2, 2, g)
    },
    (r() - 0.5) * 0.06,
  )
}
function vapor(c) {
  let r = rand(84)
  for (let j = 0; j < 72; j++) {
    let x = 1550 * r(),
      y = 470 + 38 * sin(0.012 * x) + 98 * r()
    cloud(c, r, x, y, 80 + 100 * r(), 2 + 34 * r(), 0.12 + 0.5 * r())
  }
}
function chamber(c, x, y, k, r) {
  group(c, x, y, k, () => {
    rect(c, -18, -3, 36, 4, '#8c8471', dark, 0.55)
    for (let j = 0; j < 3; j++)
      group(c, 0, -11 * j - 2, 1 - j * 0.135, () => {
        rect(c, -13, -13, 26, 13, '#bda884', dark, 0.7)
        for (let i = -12; i <= 12; i += 4) {
          rect(c, i - 1, -11, 2, 9, i % 3 ? '#ddd1a5' : '#6b523a', dark, 0.48)
        }
        rect(c, -14, -3, 28, 2, dark)
        path(
          c,
          'M-24 -15 Q-13 -11 -5 -22 L6 -22 Q13 -11 24 -15 Q20 -11 13 -10 L-13 -10 Q-19 -11 -24 -15Z',
          dark,
        )
        for (let i = -8; i < 9; i++) line(c, i * 0.75, -20, i * 2.25, -12, '#eee2bf68', 0.47)
        for (let i of [-20, 20]) line(c, i, -13, i, -9, dark, 0.61)
      })
    path(c, 'M-5 -40 L0 -51 L4 -40Z', dark)
    oval(c, 0, -48, 1.9, 1, dark)
  })
}
function shore(c) {
  let r = rand(776)
  let bank = broken(
    Array.from({ length: 34 }, (_, j) => [32 * j, 590 + 10 * sin(j * 1.7) + 7 * cos(j * 0.72)]),
    r,
    0.18,
    3,
  )
  poly(c, [...bank, [1070, 629], [0, 629]], grad(c, 0, 578, 0, 622, '#6b6e57', '#8e9381', '#dfd6be'))
  ink(c, bank, 1.1, mid, 11)
  for (let j = 0; j < 480; j++) {
    let [x, y] = bank[Math.floor(r() * bank.length)]
    oval(c, x, y - 4 + r() * 9, 3 * r(), 3 * r(), '#26312850')
  }
  for (let j = 0; j < 35; j++) {
    let [x, y] = bank[Math.floor(r() * bank.length)]
    pine(c, x, y + 3, 0.19 + 0.53 * r(), r, '#505647')
  }
  for (let h of [6, 15, 18]) {
    let [x, y] = bank[h * 8]
    chamber(c, x, y + 7, 0.79, r)
    chamber(c, x + 21, y + 10, 0.44, r)
    // Stone footings and foreground scrub join both terraces to a single shore.
    let rock = rand(764 + h)
    group(c, x, y, 1, () => {
      let bank = broken(
        [
          [-48, 17],
          [-35, 10],
          [-31, 9],
          [-20, 6],
          [-14, 5],
          [-5, 8],
          [4, 7],
          [14, 6],
          [17, 10],
          [28, 9],
          [37, 5],
          [44, 8],
          [51, 11],
          [60, 17],
        ],
        rock,
        0.47,
        3,
      )
      poly(c, [...bank, [60, 19], [-48, 19]], grad(c, 0, 6, 0, 19, '#414339', '#656b52a9', '#776f5800'))
      ink(c, bank.slice(5, -8), 0.43, '#414b3a9c', h)
      for (let i = 0; i < 82; i++) {
        let X = rock() * 67 - 27,
          Y = 6 + rock() * 3 + sin(X * 0.46)
        if (X > 13 && X < 29) Y += 2.4
        oval(c, X, Y, rock() * 1.24, rock() * 0.85, '#2d3328aa')
        line(c, X, Y + 1, X - 1.5 * rock(), Y + 1 + rock() * 6, '#46453368', 0.22)
      }
      for (let i = 0; i < 5; i++)
        pine(c, i % 2 ? -18 - i : 32 + i, 8 + rock() * 4, 0.13 + 0.11 * rock(), rock, mid, i % 2 ? -1 : 1)
    })
  }
  for (let i = 0; i < 260; i++) {
    let x = r() * 1050,
      y = 613 + r() * 54
    line(c, x, y, x + 5 + r() * 40, y, '#484e3959', r() * 0.52)
  }
}
function crag(c, x, y, w, h, seed, depth = 0) {
  let r = rand(seed),
    pts = [
      [-1, 0.91],
      [-0.92, 0.68],
      [-0.66, 0.37],
      [-0.57, 0.17],
      [-0.27, 0.22],
      [-0.09, 0.05],
      [0.21, 0.03],
      [0.37, 0.23],
      [0.71, 0.22],
      [0.77, 0.55],
      [1, 0.93],
    ]
  let top = broken(
    pts.map(([u, v]) => [x + u * w, y + h * (v + r() * 0.11)]),
    r,
    0.31,
    3,
  )
  const color = depth ? ['#c0b798', '#686c57', '#393f31'] : ['#888873', '#535846', '#272f28']
  c.save()
  poly(
    c,
    [...top, [x + w, y + h * 1.2], [x - w, y + h * 1.2]],
    grad(c, x + w * 0.44, y, x - w * 0.18, y + h * 0.85, ...color),
  )
  c.clip()
  for (let j = 0; j < 24; j++) {
    let [A, B] = top[Math.floor(top.length * r())],
      D = w * 0.33 * (r() - 0.63),
      d = h * (0.29 + r() * 0.58)
    let p = broken(
      [
        [A, B],
        [A + D * 0.8, B + d * 0.49],
        [A + D, B + d * 0.56],
        [A + D * 1.2, B + d],
      ],
      r,
      0.32,
      2,
    )
    poly(
      c,
      [...p, ...p.map(([x, y]) => [x + r() * w * 0.25, y]).reverse()],
      j % 4 ? '#1c231959' : '#cec9a953',
    )
    poly(c, p, null, j % 4 ? '#1a221caa' : '#efdfb889', w * (0.002 + r() * 0.013), false)
    for (let m = 0; m < 8; m++) {
      let [a, b] = p[Math.floor(r() * p.length)]
      line(
        c,
        a + w * r() * 0.13,
        b,
        a + w * r() * 0.05,
        b + r() * h * 0.105,
        '#262d23ad',
        0.22 + 0.49 * r(),
      )
    }
  }
  c.restore()
  poly(c, top, null, dark, Math.max(0.24, w * 0.014), false)
  for (let j = 0; j < 70; j++) {
    let [A, B] = top[Math.floor(top.length * r())]
    oval(
      c,
      A + 3 * r(),
      B - 1 + 1.6 * r(),
      r() * 0.039 * w,
      r() * 0.021 * w,
      j % 5 ? '#151e15ad' : '#e3d4ab77',
    )
  }
}
function valley(c) {
  let r = rand(727)
  for (let x = 18; x < 1050; x += 38) {
    if (Math.abs(x - 510) <= 149) continue
    let y = 631 - 128 * Math.abs(sin(x * 0.005)) ** 8
    crag(c, x, y, 24 + r() * 39, 680 - y, 147 + x, 1)
  }
  for (let x of [90, 117, 214, 275, 317, 334, 348, 662, 675, 684, 753, 787, 890, 940]) {
    pine(c, x, 658, 0.81 + 1.89 * r(), r, dark, x > 480 ? -1 : 1)
  }
  for (let x = 5; x < 1050; x += 24) {
    let d = Math.min(1, Math.abs(x - 500) / 224)
    if (d < 0.57) continue
    crag(c, x, 644 - Math.pow(d, 4) * 53, 24 + r() * 31, 86, 873 - x)
  }
}
function ground(c) {
  let r = rand(6868)
  let pts = Array.from({ length: 350 }, (_, i) => [i * 3.2, 655 + sin(i * 0.31) * 1.1 + r() * 0.76])
  poly(c, [...pts, [1090, 731], [-10, 731]], grad(c, 0, 650, 0, 692, '#d7c8aa', '#c1b597', '#373c31'))
  poly(c, pts, null, '#322d1e', 0.43, false)
  for (let j = 0; j < 1300; j++) {
    let x = r() * 1040,
      y = 655 + r() * 25
    line(c, x, y, x + r() * 8, y + r() * 0.8, '#675b436e', 0.04 + 0.37 * r())
  }
  for (let i = 0; i < 665; i++) {
    let X = r() * 1050,
      Y = 655 + r() * 3
    for (let j = 0; j < 4; j++) line(c, X, Y, X + 2 * r() - 1, Y - 2 * r() ** 2, dark, 0.1 + r() * 0.19)
  }
}
function bluff(c) {
  let r = rand(861)
  rect(c, -10, 697, 1080, 112, '#333d33')
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 27; i++) {
      let x = i * 42 + r() * 18 - 20,
        y = 667 + r() * 16 + j * 38
      crag(c, x, y, 25 + r() * 45, 39 + r() * 39, j * 180 + i + 31, j === 0)
    }
  for (let x of [31, 113, 171, 839, 941]) pine(c, x, 732, 1.25 + 1.85 * r(), r, dark, x > 500 ? -1 : 1)
}
function angler(c, x, y, t) {
  group(c, x, y, 0.32, () => {
    for (let i = 0; i < 7; i++)
      path(c, 'M' + (-55 + i * 8) + ' ' + i * 1.16 + ' q9 -1 34 0', null, '#525847', 0.44)
    path(c, 'M-44 -10Q3 -4 42 -10L34 0H-31Z', '#473d30')
    path(c, 'M-39 -7Q0 -2 40 -8', null, '#caad7d', 0.84)
    for (let j = -5; j < 6; j++) line(c, j * 6, -4, j * 6 - 1, -0.6, '#92754a', 0.68)
    path(c, 'M-23 -7L-22 -19Q-13 -27 5 -17L9 -6Z', '#a49879', dark, 1.25)
    for (let j = -19; j < 8; j += 5) line(c, j, -8, j - 2, -18, dark, 0.64)
    path(c, 'M16 -8L18 -24L24 -29L31 -8Z', dark)
    path(c, 'M16 -19Q23 -16 28 -20 M19 -16L24 -10', null, '#d7c5a7', 0.65)
    oval(c, 22, -31, 4, 4, dark)
    path(c, 'M11 -32L20 -38L32 -33Z', mid, dark, 0.56)
    let a = S(2.6, 3.58, t) * S(5.7, 4.7, t)
    path(c, 'M25 -26 L30 -24 L33 -21', null, dark, 2.7)
    group(
      c,
      24,
      -20,
      1,
      () => {
        line(c, -10, 4, 46, -7, dark, 1.19)
      },
      -0.59 * a,
    )
    let fx = 24 + 46 * cos(0.59 * a) - 7 * sin(0.59 * a),
      fy = -20 - 46 * sin(0.59 * a) - 7 * cos(0.59 * a)
    line(c, fx, fy, fx + 1, 0, mid, 0.65)
    oval(c, fx + 1, 0, 2.15 + 1.72 * sin(4 * t), 0.9, null, mid, 0.44)
  })
}
// High-resolution local islands keep needles and hatching crisp on the tight shot.
function closeBanks(c) {
  let r = rand(357)
  for (let j = 0; j < 18; j++) {
    let x = 340 + 21 * j
    let y = 654 - 13 * r() - 7 * cos(j * 0.79)
    if (x > 383 && x < 598) {
      crag(c, x, 652 + 3 * r(), 14, 7, 203 + j, 1)
      continue
    }
    if (j % 2 === 0) pine(c, x, y + 8, 0.42 + 0.22 * r(), r, mid, j % 4 ? 1 : -1)
    crag(c, x, y, 18 + r() * 16, 26, 88 + j, 1)
  }
  for (let x of [338, 369, 636, 701]) pine(c, x, 657, 0.82 + 0.76 * r(), r, black, x > 500 ? -1 : 1)
  for (let x of [338, 369, 636, 701]) crag(c, x, 651, 18, 8, x, 1)
}
function iso(c, key, fn, left, top, w, h, z) {
  const b = bake(
    '05-' + key,
    (g) => {
      g.translate(-left, 0)
      fn(g)
    },
    w,
    h,
    z,
    top,
  )
  c.drawImage(b, left, top, w, h)
}
export function draw(c, { t, x, q, k }) {
  const far = S(0.13, 1.18, t),
    push = S(1.69, 3.76, t),
    leave = S(4.66, 5.87, t)
  // Interpolate lens magnification in log space. At maximum distance
  // the camera drifts across the river until the follow shot takes over.
  let zoom = 8.1 ** (1 - far) * 1.04 ** (far - push) * 5.22 ** (push - leave) * 8.1 ** leave
  let X = 386 + 38 * t,
    screenX = 500 + (x - 500) * Math.min(1, (zoom - 1) * 0.17)
  const baseY = 660 - 50 * push * (1 - leave)
  let ox = X + (500 - screenX) / zoom
  const follow = S(1.04, 1.68, zoom)
  ox = 500 + (ox - 500) * follow + (1 - follow) * (t - 1.43) * 19
  const oy = 660 - (baseY - 500) / zoom
  group(c, 500, 500, zoom, () => {
    c.translate(-ox, -oy)
    layer(c, '05-summits', world)
    layer(c, '05-mist', vapor, -93 - t * 20, 1380, 410, 640)
    for (let j = 0; j < 17; j++) {
      let u = (t * 1.46 + j * 0.31 + 1) % 1
      let Y = 367 + u * 47
      line(c, 601 + sin(j * 13), Y, 601 + sin(j * 13), Y + 3 + sin(j * 7), '#fffbe3aa', 0.81)
    }
    for (let i = 0; i < 6; i++) {
      let a = 3.2 * sin(t * TAU + i)
      path(
        c,
        'M' +
          (786 + i * 15 - t * 17) +
          ' ' +
          (321 + i * 4 + sin(i) * 7) +
          ' q4 ' +
          a +
          ' 6 2 q4 ' +
          (a - 1) +
          ' 9 -2',
        null,
        dark,
        0.82,
      )
    }
    iso(c, 'far-temples', shore, 0, 441, 1000, 234, 4.1)
    alpha(c, 0.62, () => group(c, -200 + t * 12, 79, 1, () => layer(c, '05-mist', vapor, 0, 1380, 410, 640)))
    angler(c, 499 - 5 * t, 619.9 + sin(t * 3) * 0.36, t)
    alpha(c, 0.69, () => layer(c, '05-cliffs', valley, 0, 1000, 445, 755))
    iso(c, 'close', closeBanks, 277, 521, 497, 161, 6.1)
    iso(c, 'ground', ground, 0, 640, 1000, 96, 4.1)
    rider(c, X, 660, k / 8.1, q, {
      ink: '#141b14',
      shade: '#8d856e',
      body: '#f6edd3',
      beak: '#c3ad82',
      sac: '#977b46',
      bike: '#573a27',
      metal: '#ded4b6',
      spokes: 10,
      lw: 2.97,
      shadow: '#392c1e66',
      eyeStyle: false,
      headShift: 0,
      face(z) {
        path(z, 'M19 -261Q34 -271 44 -261Q34 -251 19 -261Z', mist, dark, 1.9)
        oval(z, 36, -261, 4.1, 4.1, dark)
        path(z, 'M4 -265Q19 -279 38 -273 M6 -259Q7 -248 13 -243', null, mid, 1.4)
      },
      bodyHatch(z) {
        for (let i = 0; i < 8; i++)
          path(
            z,
            'M' + (i * 2 - 7) + ' ' + (-234 + sin(i * 0.4) * 3) + 'q5 6 5 15',
            null,
            '#29271988',
            0.58,
          )
      },
      wingHatch(z) {
        for (let i = 0; i < 18; i++) line(z, -54 + i * 4, -184, -51 + i * 4, -173, '#292719ac', 0.68)
      },
    })
    layer(c, '05-boulders', bluff, 0, 1000, 525)
    iso(
      c,
      'ledge',
      (z) => {
        let r = rand(56)
        for (let j = 0; j < 19; j++)
          crag(z, 296 + 24 * j, 670 + r() * 7, 23 + r() * 14, 24 + r() * 8, j + 67, j % 3 === 0)
        z.globalCompositeOperation = 'destination-in'
        rect(z, 230, 660, 590, 72, grad(z, 0, 680, 0, 699, '#ffffffff', '#ffffff00'))
      },
      237,
      660,
      576,
      68,
      5.5,
    )
  })
  grain(c, 0.11)
  vignette(c, 0.18)
}

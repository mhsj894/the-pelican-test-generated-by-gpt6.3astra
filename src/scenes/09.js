import {
  S,
  TAU,
  sin,
  cos,
  pi,
  grad,
  group,
  oval,
  rect,
  line,
  poly,
  path,
  alpha,
  rand,
  layer,
  grain,
  vignette,
  txt,
  kai,
  mix,
  bake,
  previewLayer,
} from '../kit/index.js'
import { paper, ink, wash } from '../kit/ink.js'
import { pose } from '../rig/bird.js'
const black = '#171913',
  grey = '#404139',
  cream = '#f2eddd',
  bone = '#faf6e8'
// Weighted strokes with broken edges. Resampling the splines keeps the burrs stable as the sheet moves.
function stroke(c, pts, w, col, seed, dry = 0.15) {
  let r = rand(seed),
    left = [],
    right = [],
    samples = []
  for (let j = 1; j < pts.length; j++) {
    let a = pts[j - 2] || pts[0],
      b = pts[j - 1],
      d = pts[j],
      e = pts[j + 1] || d
    const count = Math.ceil(Math.hypot(b[0] - d[0], b[1] - d[1]) * 0.59) + 5
    for (let i = 0; i < count; i++) {
      let u = i / count,
        u2 = u * u,
        u3 = u * u2
      samples.push(
        [0, 1, 2].map(
          (k) =>
            0.5 *
            (2 * b[k] +
              (d[k] - a[k]) * u +
              (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * u2 +
              (3 * (b[k] - d[k]) + e[k] - a[k]) * u3),
        ),
      )
    }
  }
  for (let i = 0; i < samples.length; i++) {
    let [x, y, g] = samples[i],
      a = samples[i - 1] || samples[i],
      b = samples[i + 1] || samples[i],
      t = Math.atan2(b[1] - a[1], b[0] - a[0]),
      h = g * w * 0.5
    let D = (r() - 0.47) * (1.05 + w * 0.035),
      E = (r() - 0.45) * (1.15 + w * 0.025)
    left.push([x + (h + D) * sin(t), y - (h + D) * cos(t)])
    right.push([x - (h + E) * sin(t), y + (h + E) * cos(t)])
  }
  let p = [...left, ...right.slice().reverse()]
  alpha(c, 0.1, () => poly(c, p, col, col, 2.8))
  alpha(c, 1 - dry, () => poly(c, p, col))
  for (let j = 0; j < 8 + w * 0.7; j++) {
    let u = r() * 1.15 - 0.075,
      s = Math.floor(r() * p.length * 0.15),
      e = s + samples.length * (0.3 + 0.55 * r())
    let hair = left
      .slice(s, e)
      .map(([x, y], i) => [
        mix(x, right[i + s][0], u) + 0.35 * r(),
        mix(y, right[i + s][1], u) + 0.55 * r(),
      ])
    alpha(c, 0.16 + r() * 0.55, () => poly(c, hair, null, col, 0.35 + r() * 1.2, false))
  }
}
function lotus(c, x, y, k, seed) {
  let r = rand(seed)
  group(
    c,
    x,
    y,
    k,
    () => {
      stroke(
        c,
        [
          [9, 233, 0.15],
          [-4, 158, 0.91],
          [-11, 48, 0.82],
          [0, 0, 1],
        ],
        6,
        black,
        seed,
      )
      let pts = []
      for (let i = 0; i < 200; i++) {
        let a = (TAU * i) / 200,
          n = 1 + sin(a * 4.2) * 0.17 + cos(a * 13) * 0.063 + sin(a * 21) * 0.028 + 0.05 * r()
        pts.push([cos(a) * 128 * n, sin(a) * 47 * n + cos(a) * 22 + 11 * sin(5 * a)])
      }
      poly(c, pts, '#3e4139')
      for (let j = 0; j < 19; j++) {
        let a = r() * TAU
        wash(
          c,
          cos(a) * 78,
          sin(a) * 29 + cos(a) * 16,
          42 + r() * 24,
          12 + r() * 16,
          j % 3 ? black : '#80806c',
          j,
          0.06,
        )
      }
      for (let i = 0; i < 25; i++) {
        let [a, b] = pts[i * 8]
        stroke(
          c,
          [
            [2, 4, 0.2],
            [a * 0.42, b * 0.38, 0.85],
            [a * 0.88, b * 0.86, 0.28],
            [a, b, 0.08],
          ],
          2.1,
          i % 4 ? '#131510' : '#88846d',
          seed + i,
          0.55,
        )
      }
      for (let j = 0; j < 6; j++) {
        let a = sin(j * 7.2)
        stroke(
          c,
          [
            [75 * a + 31, 8, 0.2],
            [78 * a, 24, 0.75],
            [80 * a, 32 + 11 * r(), 0.07],
          ],
          18,
          black,
          seed + j,
          0.55,
        )
      }
      for (let i = 0; i < 48; i++) {
        let a = i % 2 ? 1 : -1
        oval(c, 6 * a - 8 + 4 * sin(i * 0.3), r() * 205, 1.35 * r(), 2.6 * r(), black)
      }
    },
    -0.12,
  )
}
function damselfly(c, t, x, y) {
  let u = S(0.51, 1.88, t),
    v = S(2.75, 4.17, t)
  let X = x - 297 * (1 - u) - 204 * v
  let Y = y + (-130 + 21 * sin(t * 8)) * (1 - u) - v * (126 + 17 * sin(t * 6))
  let a = 0.65 + 0.2 * sin(t * 40) + 0.23 * u * (1 - v)
  group(
    c,
    X,
    Y,
    0.84,
    () => {
      for (let j = 0; j < 2; j++)
        group(
          c,
          -2,
          -4,
          1,
          () => {
            previewLayer(c, '09-fly-wing', -44, -28, 48, 32, (c) => {
              path(
                c,
                'M0 0Q-35 -9 -38 -22Q-23 -25 0 0Z M0 0Q-39 -2 -41 -11Q-36 -22 0 0Z',
                '#d7d5c495',
                grey,
                0.77,
              )
              line(c, 0, 0, -33, -21, '#23231ea0', 0.52)
              line(c, 0, 0, -35, -13, '#23231e86', 0.74)
            }, 3)
          },
          j ? 0.41 : -0.33,
          a,
        )
      previewLayer(c, '09-fly-body', -54, -16, 68, 20, (c) => {
        ink(
          c,
          [
            [-49, -4],
            [-24, -4],
            [-1, -8],
            [6, -7],
          ],
          2.4,
          black,
          67,
        )
        oval(c, 7, -7, 3.6, 3.1, black)
        oval(c, 8, -8, 0.8, 0.6, bone)
        path(c, 'M0 -7 L4 0 M-5 -6L-10 0', null, black, 1.2)
      }, 3)
    },
    0.02 + sin(t * 7) * 0.08,
  )
}
function margin(c) {
  lotus(c, 967, 514, 1.13, 78)
  lotus(c, -46, 596, 0.93, 16)
  stroke(
    c,
    [
      [791, 696, 0.2],
      [803, 625, 0.9],
      [837, 553, 1.1],
      [862, 460, 0.4],
    ],
    4,
    black,
    9,
    0.32,
  )
  group(c, 861, 462, 0.91, () => {
    stroke(
      c,
      [
        [-4, 0, 0.2],
        [-21, -32, 1],
        [-45, -76, 0.7],
        [-49, -112, 0],
      ],
      29,
      grey,
      45,
      0.53,
    )
    stroke(
      c,
      [
        [-3, -1, 0.3],
        [-2, -53, 0.8],
        [-11, -85, 0.06],
      ],
      19,
      black,
      5,
      0.58,
    )
    stroke(
      c,
      [
        [1, 0, 0.4],
        [11, -22, 1],
        [13, -59, 0.03],
      ],
      14,
      black,
      16,
      0.38,
    )
    stroke(
      c,
      [
        [5, 0, 0.3],
        [25, -13, 1],
        [44, -41, 0.03],
      ],
      18,
      black,
      9,
      0.5,
    )
  })
  // One broken lotus cup, with an irregular wash and a few dry contours.
  stroke(
    c,
    [
      [44, 663, 0.2],
      [76, 577, 0.72],
      [112, 525, 1],
      [146, 462, 0.34],
    ],
    3.5,
    black,
    36,
    0.39,
  )
  group(
    c,
    146,
    462,
    0.91,
    () => {
      stroke(
        c,
        [
          [0, 0, 0.23],
          [-8, -13, 0.88],
          [-1, -33, 0.33],
        ],
        25,
        grey,
        7,
        0.52,
      )
      stroke(
        c,
        [
          [-26, -29, 0.12],
          [-2, -36, 1],
          [19, -33, 0.02],
        ],
        20,
        black,
        18,
        0.36,
      )
      for (let j = 0; j < 8; j++) oval(c, -18 + j * 4.6, -34 + 4 * sin(j * 4), 1.84, 1.6, '#c1b9a6')
    },
    0.42,
  )
  let r = rand(712)
  for (let i = 0; i < 74; i++)
    oval(c, 818 + r() * 169, 546 + r() * 146, 4 * r() ** 2, 2 * r(), i % 2 ? black : grey)
  const face = '"STXingkai","STKaiti","KaiTi",serif'
  Array.from('行亦無言').forEach((ch, i) =>
    group(
      c,
      933 + 4 * sin(i * 7),
      270 + i * 32,
      1,
      () => txt(c, ch, 0, 0, i === 1 ? 31 : 35, black, face, 'center'),
      0.09 * sin(4 * i),
    ),
  )
  group(
    c,
    894,
    334,
    1,
    () => {
      txt(c, '墨', 2, -28, 21, black, face, 'center')
      txt(c, '戲', 1, -5, 22, black, face, 'center')
      rect(c, -10, 12, 24, 24, '#a03527', null, 1, 3)
      rect(c, -8, 14, 20, 20, null, cream, 1, 2)
      txt(c, '行', 2, 24, 18, cream, kai, 'center')
    },
    0.04,
  )
}
function body(c) {
  wash(c, -47, -177, 72, 38, grey, 13, 0.08)
  stroke(
    c,
    [
      [47, -240, 0.1],
      [15, -220, 0.73],
      [5, -188, 0.87],
      [-37, -168, 1],
      [-104, -188, 0.66],
      [-149, -209, 0.08],
    ],
    58,
    grey,
    212,
    0.32,
  )
  stroke(
    c,
    [
      [38, -254, 0.43],
      [7, -231, 1],
      [22, -183, 0.92],
      [-19, -161, 0.84],
      [-88, -180, 0.09],
    ],
    37,
    black,
    33,
    0.22,
  )
  stroke(
    c,
    [
      [-28, -193, 0.13],
      [-75, -205, 0.84],
      [-118, -195, 0.54],
      [-146, -194, 0],
    ],
    23,
    black,
    227,
    0.33,
  )
  stroke(
    c,
    [
      [-128, -177, 0.16],
      [-49, -167, 0.9],
      [7, -159, 0.6],
      [35, -140, 0.04],
    ],
    28,
    black,
    88,
    0.28,
  )
  stroke(
    c,
    [
      [-94, -173, 0.04],
      [-31, -161, 0.97],
      [38, -145, 0.77],
      [78, -163, 0.08],
    ],
    13,
    '#65675b',
    471,
    0.28,
  )
  stroke(
    c,
    [
      [-34, -144, 0.1],
      [29, -141, 1.1],
      [68, -151, 1],
      [78, -166, 0.2],
    ],
    7,
    black,
    44,
    0.12,
  )
  stroke(
    c,
    [
      [-114, -177, 0.03],
      [-62, -166, 0.8],
      [0, -162, 0.6],
      [42, -149, 0.01],
    ],
    2,
    '#aea990',
    119,
    0.73,
  )
}
function head(c) {
  stroke(
    c,
    [
      [-29, 9, 0.3],
      [-31, -11, 1],
      [-5, -21, 0.91],
      [22, -8, 0.8],
      [35, -1, 0.1],
    ],
    39,
    black,
    19,
    0.12,
  )
  stroke(
    c,
    [
      [-8, 25, 0.6],
      [16, 25, 1],
      [22, 31, 0.01],
    ],
    19,
    black,
    22,
    0.42,
  )
  stroke(
    c,
    [
      [-8, 29, 0.3],
      [-26, 17, 0.9],
      [-29, -10, 0.11],
    ],
    32,
    grey,
    26,
    0.48,
  )
  // A light wash in the throat pouch
  path(c, 'M19 2 Q81 13 147 28 C102 81 26 87 19 2', '#a7a38c84')
  stroke(
    c,
    [
      [21, 3, 0.2],
      [35, 49, 0.77],
      [81, 63, 0.97],
      [136, 37, 0.64],
      [149, 26, 0.01],
    ],
    4,
    black,
    25,
    0.38,
  )
  stroke(
    c,
    [
      [22, -5, 0.73],
      [78, 7, 0.96],
      [139, 25, 0.7],
      [149, 27, 0.84],
      [144, 38, 0.02],
    ],
    9,
    black,
    45,
    0.18,
  )
  stroke(
    c,
    [
      [19, 7, 0.16],
      [59, 13, 0.86],
      [109, 22, 0.97],
      [140, 28, 0.04],
    ],
    3,
    black,
    18,
    0.39,
  )
  stroke(
    c,
    [
      [26, 18, 0.03],
      [52, 54, 1],
      [93, 56, 0.02],
    ],
    12,
    grey,
    39,
    0.69,
  )
  stroke(
    c,
    [
      [-10, -25, 0.01],
      [13, -25, 1],
      [37, -14, 0.33],
    ],
    4,
    black,
    39,
    0.24,
  )
}
function wheel(c) {
  let p = Array.from({ length: 32 }, (_, i) => [
    52 * cos((i * TAU) / 31),
    52 * sin((i * TAU) / 31),
    0.94 + 0.48 * sin(i * 0.36),
  ])
  stroke(c, p, 6.4, black, 73, 0.54)
  for (let j = 0; j < 7; j++) {
    let a = (j * TAU) / 7
    stroke(
      c,
      [
        [0, -1, 0.55],
        [27 * cos(a), 27 * sin(a), 0.74],
        [49 * cos(a), 49 * sin(a), 0.21],
      ],
      2.2,
      black,
      j,
      0.7,
    )
  }
  oval(c, 0, 0, 7, 6, grey)
  oval(c, 0, 0, 3, 3, black)
}
function patch(c, key, fn, x, y, w, h) {
  let b = bake(
    '09-' + key,
    (z) => {
      z.translate(-x, -y)
      fn(z)
    },
    w,
    h,
    2,
    0,
  )
  c.drawImage(b, x, y, w, h)
}
function bicycle(c, m) {
  for (let X of [-90, 96])
    group(c, X, -55, 1, () => patch(c, 'wheel', wheel, -64, -64, 128, 128), m.wheel)
  function leg(i) {
    let [a, b, [x, y]] = m.legs[i]
    ink(c, [a, b, [x - 4, y - 4], [x + 15, y - 4]], 5.3, black, 12, 0.48)
    line(c, 0, -65, x, y, black, 2.7)
    ink(
      c,
      [
        [x - 4, y - 4],
        [x + 3, y - 3],
        [x + 17, y - 7],
      ],
      5,
      black,
      22,
    )
  }
  leg(0)
  previewLayer(c, '09-frame', -104, -173, 214, 133, (c) => {
    ink(
      c,
      [
        [-61, -146],
        [-44, -142],
        [-41, -136],
        [-26, -143],
      ],
      7.4,
      black,
      9,
      0.34,
    )
    ink(
      c,
      [
        [-90, -55],
        [-69, -90],
        [-41, -139],
        [-22, -104],
        [0, -65],
        [29, -98],
        [64, -133],
        [32, -130],
        [-38, -132],
      ],
      5.2,
      black,
      8,
      0.57,
    )
    ink(
      c,
      [
        [-89, -55],
        [-48, -57],
        [0, -64],
      ],
      3.3,
      black,
      47,
      0.29,
    )
    ink(
      c,
      [
        [96, -55],
        [83, -95],
        [63, -150],
        [69, -161],
        [83, -158],
        [79, -150],
      ],
      5.3,
      black,
      55,
      0.49,
    )
    oval(c, 0, -65, 10, 9, null, black, 3)
  })
  leg(1)
}
export function draw(c, { t, x, y, q, k }) {
  paper(c, cream, 'bada')
  layer(c, '09-lotus', margin)
  let r = rand(191)
  layer(
    c,
    '09-shore',
    (z) => {
      stroke(
        z,
        [
          [0, 666, 0.1],
          [333, 659, 0.54],
          [466, 660, 0.7],
          [702, 660, 0.4],
          [1021, 660, 0.5],
          [1460, 660, 0.02],
        ],
        4.8,
        grey,
        5,
        0.61,
      )
      for (let i = 0; i < 55; i++) {
        let x = r() * 1460,
          y = r() * 95 + 666
        ink(
          z,
          [
            [x - 24, y],
            [x, y - 1],
            [x + 20 + r() * 77, y + 1],
          ],
          r() * 1.2,
          '#55574877',
          i,
          0.56,
        )
      }
    },
    -(t + 0.55) * 52,
    1430,
    640,
  )
  let u = S(1.8, 2.12, t) * S(5.04, 4.53, t),
    m = pose(q),
    a = S(2.26, 2.47, t) * S(4.92, 4.69, t)
  let z = k + 0.105 * u
  // The bottom of both wheels meets the same wavering shoreline wash.
  for (let d of [-90, 96]) {
    let X = x + d * z
    let R = rand(92)
    for (let j = 0; j < 11; j++) {
      let Y = y + 4 + j * 3.5
      line(c, X - 23 - R() * 7, Y, X + 23 + R() * 7, Y, '#3a392912', 0.7)
    }
    for (let h of [0, 1, 2]) {
      let age = ((t + 10) * 2 + 0.32 * h) % 1
      alpha(c, 0.32 * (1 - age), () =>
        oval(c, X - age * 39, y + 2 + age * 7, 43 * age + 4, age * 2.67, null, grey, 0.88),
      )
    }
    ink(
      c,
      [
        [X - 24, y + 2],
        [X, y + 1],
        [X + 19, y + 1],
      ],
      1.41,
      '#19191082',
      12,
    )
  }
  group(c, x, y, z, () => {
    bicycle(c, m)
    group(c, 0, m.bob, 1, () => patch(c, 'body', body, -162, -281, 262, 164))
    group(
      c,
      m.head[0],
      m.head[1],
      1,
      () => {
        patch(c, 'head', head, -66, -62, 236, 151)
        let h = 14 - 12 * (S(1.91, 2.02, t) * S(2.15, 2.02, t) + S(4.52, 4.62, t) * S(4.8, 4.62, t))
        oval(c, 4, -1, 17, h, bone, black, 2.5, 0.16)
        let blink = S(2.04, 2.21, t) * S(4.66, 4.53, t)
        c.save()
        c.beginPath()
        c.ellipse(4, -1, 16.72, h, 0.16, 0, TAU)
        c.clip()
        oval(c, 8 - 10 * blink, -1 - (h - 3.9) * blink, 5.9, Math.min(5.62, h - 0.91), black)
        c.restore()
        path(c, 'M-18 -19 Q10 -12 24 -14', null, black, 3)
      },
      u * -0.128,
    )
  })
  damselfly(c, t, x + z * (m.head[0] - 4 * u), y + z * (m.head[1] - 38))
  // The tiny witness adopts precisely the same stare, half a beat late.
  let leap = S(3.14, 3.48, t) * S(3.95, 3.48, t)
  let fishX = 628 - 32 * t + 26 * leap
  let fishY = 713 + 4 * sin(t * 3) - 22 * leap
  for (let h = 0; h < 3; h++) {
    let age = (t * 1.13 + h * 0.34 + 1) % 1
    alpha(c, 0.42 * (1 - age), () =>
      oval(c, fishX + 3 - 24 * age, 704 + 6 * h, 63 * age + 5, 5 * age, null, grey, 0.85),
    )
  }
  group(
    c,
    fishX,
    fishY,
    1 + 0.12 * a,
    () => {
      path(c, 'M17 0 Q2 -18 -14 -14 L-6 -3 M-4 0 Q-22 8 -12 11 L1 9', grey)
      let tail = 7 * sin(14 * t)
      stroke(
        c,
        [
          [40, 0, 0.08],
          [7, 2, 1],
          [-24, 2, 0.23],
          [-52, -10 + tail, 0.01],
        ],
        22,
        grey,
        40,
        0.22,
      )
      ink(
        c,
        [
          [-49, 13 + tail],
          [-35, 5],
          [-25, 3],
        ],
        6,
        black,
        38,
        0.29,
      )
      oval(c, 19, 1, 6.7, 6, bone, black, 1.3)
      oval(c, 22 - 4 * a, 1 - 3.4 * a, 2.7, 2.7, black)
      for (let j = 0; j < 4; j++) {
        let age = (t + j * 0.25 + 1) % 1
        alpha(c, (1 - age) * 0.86, () =>
          oval(c, 41 + age * 24, -3 - 29 * age, 1 + 2 * age, 1 + 2 * age, null, grey, 0.91),
        )
      }
    },
    0.04 * sin(6 * t) - 0.18 * leap,
  )
  grain(c, 0.053)
  vignette(c, 0.065)
}

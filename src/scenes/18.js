import {
  TAU,
  pi,
  S,
  rand,
  sin,
  cos,
  rect,
  oval,
  poly,
  path,
  line,
  alpha,
  grad,
  grain,
  group,
  layer,
  vignette,
} from '../kit/index.js'
import { rider, wing } from '../rig/bird.js'
const aqua = '#79fff7',
  pink = '#ff62cb',
  purple = '#291351',
  white = '#fff3ef'
function stars(c) {
  let r = rand(487)
  rect(
    c,
    0,
    210,
    1200,
    590,
    grad(c, 0, 215, 0, 518, '#261265', '#8540bf', '#f465ca', '#ffb0ad', '#ffefd2'),
  )
  for (let i = 0; i < 261; i++) {
    let x = r() * 1190,
      y = 217 + r() * 227,
      k = 0.28 + r() ** 4
    oval(c, x, y, k, k, '#fff6f7be')
    if (k > 1.12) path(c, 'M' + x + ' ' + y + ' m0 -9 l1 8 5 1 -5 1 -1 9 -1 -9 -5 -1 5 -1Z', white)
  }
  let halo = c.createRadialGradient(525, 389, 62, 525, 389, 205)
  halo.addColorStop(0, '#fff5b5dd')
  halo.addColorStop(1, '#ff31d500')
  rect(c, 300, 219, 450, 310, halo)
  let sun = grad(c, 0, 270, 0, 493, '#fff8bb', '#ffd298', '#ff7184', '#fe47aa')
  c.save()
  c.beginPath()
  c.arc(525, 392, 121, 0, TAU)
  c.clip()
  for (let i = 0; i < 15; i++) rect(c, 400, 270 + 16 * i, 250, 16.5 - Math.max(0, i - 4), sun)
  c.restore()
  for (let j = 0; j < 3; j++) {
    let p = [],
      q = []
    for (let i = 0; i <= 30; i++) {
      let x = i * 40,
        y = 435 + 36 * j - 83 * r() * (0.47 + Math.abs(x - 530) * 0.002)
      p.push([x, y])
      q.push([x - 17 * r(), y + 32 + r() * 35])
    }
    poly(c, [...p, [1200, 534], [0, 534]], ['#d392d9', '#9861c5', '#562988'][j])
    for (let i = 1; i < 31; i++) {
      poly(c, [p[i - 1], p[i], q[i - 1]], i % 2 ? '#f5b6f377' : '#a963d7a6')
      poly(c, [q[i - 1], p[i], q[i]], i % 2 ? '#9d52caa6' : '#ff97f073')
    }
  }
  rect(c, 0, 503, 1200, 34, grad(c, 0, 503, 0, 541, '#ff99cb', '#ad3dbe', '#7633aa'))
  for (let i = 0; i < 85; i++)
    line(c, 397 + r() * 150, 508 + r() * 25, 559 + r() * 91, 515 + r() * 17, '#fff1ce67', 0.65)
}
function palm(c, x, y, k, side, r) {
  group(
    c,
    x,
    y,
    k * side,
    () => {
      let n = 19,
        base = (j) => [0.17 * j * j, -13 * j]
      for (let j = 0; j < n; j++) {
        let [a, b] = base(j),
          [X, Y] = base(j + 1),
          w = 9 - j * 0.32
        poly(
          c,
          [
            [a - w, b],
            [X - w, Y],
            [X + w, Y],
            [a + w, b],
          ],
          j % 2 ? '#622379' : '#782778',
        )
        poly(
          c,
          [
            [a - w, b],
            [X - w, Y],
            [X + w, Y],
          ],
          j % 2 ? '#de65ba' : '#fa77ca',
        )
      }
      let [X, Y] = base(n)
      group(c, X, Y, 1, () => {
        for (let j = 0; j < 11; j++) {
          let L = 61 + r() * 89,
            d = j % 2 ? 1 : -1
          group(
            c,
            0,
            0,
            d,
            () => {
              let a = (j / 10) * 2.1 - 1.55
              let curve = (u) => [u * L, -24 * sin(pi * u) + u * u * 26]
              group(
                c,
                0,
                0,
                1,
                () => {
                  for (let i = 0; i < 15; i++) {
                    let u = i / 15,
                      [x, y] = curve(u),
                      [X, Y] = curve(u + 0.07)
                    for (let s of [-1, 1]) {
                      let H = (24 + r() * 14) * (1 - u * 0.92)
                      let end = [x + H * 0.69, y + s * H * 0.85 + H * 0.42]
                      let color =
                        s > 0 ? ['#19748e', '#2dc8ce', '#05587e'] : ['#47e1ce', '#52ffe3', '#86ffff']
                      poly(c, [[x, y], [X, Y], end], color[(i + j) % 3])
                      poly(
                        c,
                        [[x, y], [(X + x) * 0.5, (Y + y) * 0.5], end],
                        s > 0 ? '#262d7390' : '#fff4e372',
                      )
                    }
                    line(c, x, y, X, Y, '#55e6ea', 1.4)
                  }
                },
                a,
              )
            },
            0,
            1,
          )
        }
      })
    },
    0,
    k,
  )
}
const A = '#ffd4e0',
  B = '#c4b2f4',
  C = '#876fca',
  D = '#5a478e',
  E = '#fff4eb',
  F = '#75e7ef'
function marble(c) {
  let r = rand(337)
  rect(c, -57, 123, 114, 86, grad(c, -57, 0, 57, 0, A, E, B, C))
  for (let i = 0; i < 9; i++)
    rect(c, i * 12 - 49, 126, 6, 77, grad(c, i * 12 - 49, 0, i * 12 - 43, 0, '#9384cc', '#dbcff7'))
  for (let y of [116, 122, 199, 204]) rect(c, -65, y, 130, 7, grad(c, -60, 0, 60, 0, E, B, D))
  path(
    c,
    'M-35 -28 L22 -41 C6 8 28 16 68 35 L82 66 L53 101 L27 118 H-43 L-84 73 L-75 42 L-42 16Z',
    grad(c, -81, 0, 68, 0, E, A, B, C, F),
  )
  poly(
    c,
    [
      [-45, -32],
      [20, -35],
      [-32, 59],
      [-48, 20],
    ],
    C,
  )
  poly(
    c,
    [
      [-36, 26],
      [11, -15],
      [31, 38],
      [-42, 68],
    ],
    B,
  )
  path(c, 'M-74 42 L-49 27 Q-6 83 54 20 L72 35 Q31 116 -74 42Z', E)
  for (let i = 0; i < 6; i++) {
    let x = -77 + 4 * i,
      y = 42 + i * 8
    path(
      c,
      'M' + x + ' ' + y + ' Q5 ' + (103 + 5 * i) + ' ' + (56 + i * 4) + ' ' + (25 + 7 * i),
      null,
      i % 2 ? C : A,
      4,
    )
  }
  path(
    c,
    'M-60 2 L-67 -16 L-64 -26 L-72 -29 L-64 -35 L-69 -42 L-63 -49 L-80 -53 L-63 -84 Q-74 -129 -29 -138 Q33 -152 38 -104 L30 -58 L6 -26 L-15 -15 L-47 2Z',
    grad(c, -66, 0, 34, 0, E, A, B, C),
  )
  poly(
    c,
    [
      [-59, -94],
      [-11, -117],
      [-4, -74],
      [-45, -57],
    ],
    A,
  )
  poly(
    c,
    [
      [-8, -61],
      [-41, -19],
      [-54, -9],
      [-28, -11],
      [0, -27],
      [18, -61],
    ],
    B,
  )
  poly(
    c,
    [
      [-64, -86],
      [-40, -99],
      [-26, -94],
      [-54, -85],
    ],
    E,
  )
  poly(
    c,
    [
      [-62, -85],
      [-28, -91],
      [-41, -73],
      [-60, -69],
    ],
    C,
  )
  path(c, 'M-61 -84 Q-48 -99 -24 -92 L-32 -87 Q-45 -95 -61 -79Z', D)
  path(c, 'M-59 -77 Q-51 -85 -34 -78 Q-46 -68 -59 -77Z', E, C, 1.35)
  path(c, 'M-62 -73 L-57 -48 L-80 -53Z', B)
  poly(
    c,
    [
      [-64, -53],
      [-69, -49],
      [-63, -49],
    ],
    D,
  )
  path(c, 'M-69 -42 L-55 -44 L-42 -39 L-58 -38 L-66 -36Z', C)
  path(c, 'M-69 -35 L-43 -39 L-61 -29 L-72 -29Z', A)
  path(c, 'M-71 -36 L-54 -37 L-42 -39', null, D, 1.5)
  path(c, 'M-63 -27 L-47 -30 L-62 -23Z', C)
  path(c, 'M-47 2 L-17 -18 L6 -42 L29 -55 Q3 -14 -47 2', C)
  oval(c, 9, -69, 12, 17, B, D, 1.6, 0.3)
  path(c, 'M3 -77 Q19 -85 9 -67 Q2 -69 6 -60', null, D, 2.3)
  for (let i = 0; i < 45; i++) {
    let a = 2.99 + i * 0.115,
      x = -16 + 57 * cos(a) + r() * 17,
      y = -108 + 42 * sin(a) + r() * 10
    if (x < 2 && y > -107) continue
    let d = 10 + r() * 11
    oval(c, x, y, d, d * 0.88, grad(c, x - d, y - d, x + d, y + d, E, A, B, C), C, 0.65, 0.65)
    group(
      c,
      x,
      y,
      d / 17,
      () => {
        path(c, 'M-10 6 Q-14 -10 2 -10 Q14 -11 12 0 Q11 11 0 9 Q-9 5 1 0 Q4 -2 3 2', null, C, 2.2)
        path(c, 'M-8 2 Q-14 -8 3 -12', null, E, 2.5)
      },
      a * 3,
    )
  }
  for (let j = 0; j < 10; j++) {
    let x = 30 + r() * 11,
      y = -103 + j * 6
    oval(c, x, y, 13, 9, grad(c, x - 14, y, x + 13, y, C, B, F), C)
  }
}
function grid(c, t) {
  rect(c, 0, 526, 1000, 260, grad(c, 0, 526, 0, 781, '#ff80d1', '#861aa4', '#3c197d', '#160e42'))
  for (let i = -19; i <= 19; i++) {
    let u = (i - ((t * 0.73) % 1)) * 148
    line(c, 500 + u * 0.056, 526, 500 + u, 786, '#d455ef', 1.68)
  }
  for (let j = 0; j <= 25; j++) {
    let v = (j + ((t * 0.8) % 1)) / 26,
      y = 526 + 262 * v ** 3.7
    line(c, 0, y, 1000, y, '#70f5ff', 0.9 + v * v)
  }
  let g = c.createRadialGradient(490, 593, 4, 490, 593, 199)
  g.addColorStop(0, '#ff87ee7c')
  g.addColorStop(1, '#ff9aff00')
  rect(c, 280, 526, 420, 261, g)
}
function gleam(c, x, y, k) {
  group(c, x, y, k, () => path(c, 'M0 -23 L3 -3 L15 0 L3 3 L0 23 L-3 3 L-15 0 L-3 -3Z', white))
}
export function draw(c, { x, y, t, k, q }) {
  let skip = t >= 2 && t < 3,
    g = skip ? 2 + ((t - 2) % 0.25) : q
  let beat = skip ? sin((t - 2) * TAU * 4) : 0
  let look = S(1.77, 2.08, t) * S(4.39, 4, t)
  layer(c, '18isles', stars, -8 * (t + 0.5), 1200)
  grid(c, t)
  layer(
    c,
    '18fronds',
    (z) => {
      let r = rand(256)
      for (let [x, y, k, d] of [
        [333, 528, 0.49, -1],
        [976, 531, 0.59, 1],
        [172, 574, 1.05, -1],
        [282, 559, 0.89, -1],
        [1178, 566, 1.04, -1],
      ])
        palm(z, x, y, k, d, r)
    },
    -41 * (t + 0.5),
    1380,
  )
  let sx = 908 - 18 * t,
    sy = 417
  oval(c, sx, 621, 92, 9, '#25084270')
  group(c, sx, sy, 1, () => {
    group(
      c,
      0,
      202,
      1,
      () => {
        c.translate(0, -202)
        marble(c)
        alpha(c, look, () => {
          oval(c, -54 + beat * 0.9, -77, 4.2, 4.2, D)
          oval(c, -55 + beat * 0.9, -78, 1.35, 1.35, E)
          gleam(c, -54, -77, 0.27 + 0.12 * beat)
        })
      },
      0.019 * beat,
    )
  })
  let u = 500 - 85 * sin((g * pi) / 3)
  rider(c, u, y, k, g, {
    body: grad(c, 0, -285, 0, -146, '#88ffff', white, '#ffbef4', '#9a81eb', aqua),
    shade: '#bd73e6',
    ink: '#270952',
    beak: '#fff8af',
    sac: grad(c, 0, -265, 0, -200, '#ffbfb4', '#fb4e9d', '#ba54fb'),
    bike: '#ff5bce',
    metal: '#59fff5',
    lw: 3.9,
    spokes: 11,
    shadow: '#36124fb9',
    wheel(z, m) {
      oval(z, 0, 0, 55, 55, null, aqua, 2.8)
      oval(z, 0, 0, 41, 41, null, pink, 1.2)
      gleam(z, 53 * cos(m.wheel), 53 * sin(m.wheel), 0.42)
    },
    face(z) {
      path(
        z,
        'M-3 -270 L59 -264 L51 -242 Q30 -233 22 -259 L-4 -264Z',
        grad(z, 0, -269, 0, -240, '#3c2485', '#19113c', '#419bdd'),
        aqua,
        1.8,
      )
      line(z, 39, -264, 30, -251, white, 2)
      line(z, 47, -264, 34, -246, white, 1.4)
    },
    detail(z) {
      z.save()
      z.clip(new Path2D(wing))
      for (let j = 0; j < 11; j++)
        path(z, 'M-115 ' + (-202 + j * 5) + ' l58 13 36 -2 43 21 49 5', null, j % 2 ? aqua : pink, 2.2)
      z.restore()
      gleam(z, 47, -154, 0.64)
    },
  })
  for (let j = 0; j < 12; j++) {
    let px = 80 + j * 79,
      py = 250 + 123 * (1 + sin(127 * j))
    gleam(c, px, py, 0.25 + 0.23 * sin(j + 2 * t))
  }
  if (skip)
    alpha(c, 0.14, () => {
      rect(c, 0, 313 + 205 * beat, 1000, 10, '#ff17cc')
      rect(c, 0, 481 + 65 * beat, 1000, 5, aqua)
    })
  for (let j = 219; j < 782; j += 3) line(c, 0, j, 1000, j, '#2d137224', 0.65)
  grain(c, 0.057)
  vignette(c, 0.12)
}

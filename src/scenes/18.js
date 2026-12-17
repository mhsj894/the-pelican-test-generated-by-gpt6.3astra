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
  bake,
  vignette,
} from '../kit/index.js'
import { rider, wing } from '../rig/bird.js'
import { stencil } from '../rig/light.js'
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
const A = '#ffc2db',
  B = '#c4b2f4',
  C = '#876fca',
  D = '#4f4388',
  E = '#fff4eb',
  F = '#75e7ef'
function veins(c) {
  c.save()
  c.globalCompositeOperation = 'source-atop'
  // Fine broken mineral seams confined to the silhouette of the stone.
  const r = rand(1811)
  for (let j = 0; j < 34; j++) {
    let x = -110,
      y = -230 + 540 * r(),
      dy = 0,
      pts = []
    for (let i = 0; i < 80; i++) {
      x += 2 + 2 * r()
      dy = dy * 0.72 + (r() - 0.5) * 4.2
      y += dy - 1.15
      pts.push([x, y])
      if (r() < 0.085) {
        const fork = [[x, y]]
        for (let n = 0; n < 9; n++) fork.push([x + n * 1.4 + 2 * r(), y + n * 1.6 + 3 * r()])
        poly(c, fork, null, '#62529742', 0.47, false)
      }
    }
    poly(c, pts, null, j % 3 ? '#754a9327' : '#5b508b3d', 0.35 + 0.87 * r(), false)
    poly(
      c,
      pts.map(([a, b]) => [a + 0.7, b]),
      null,
      '#fff9fc63',
      0.42,
      false,
    )
  }
  for (let i = 0; i < 8500; i++)
    oval(c, r() * 190 - 95, r() * 415 - 183, r() * 0.6, r() * 0.45, i % 3 ? '#624b7928' : '#fff9ed73')
  const glow = c.createRadialGradient(-83, -78, 4, -83, -78, 139)
  glow.addColorStop(0, '#ffffd991')
  glow.addColorStop(1, '#ffa9c200')
  rect(c, -105, -200, 220, 410, glow)
  rect(
    c,
    -105,
    -200,
    220,
    415,
    grad(c, -138, -68, 83, -45, '#ffe79969', '#ff6da200', '#435dcd20', '#48f7ff8c'),
  )
  c.restore()
}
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
  path(
    c,
    'M-75 39 L-51 21 Q-22 59 47 13 Q69 18 79 51 Q24 139 -75 39Z',
    grad(c, -60, 23, 84, 98, E, A, B, C, D),
  )
  path(c, 'M-72 38 Q-10 95 60 24 Q40 58 -4 69 Q-37 70 -72 38Z', C)
  path(c, 'M-72 33 Q-10 92 57 17 Q0 87 -72 33Z', E)
  for (let i = 0; i < 6; i++) {
    let x = -77 + 4 * i,
      y = 42 + i * 8
    path(
      c,
      'M' + x + ' ' + y + ' Q5 ' + (103 + 5 * i) + ' ' + (56 + i * 4) + ' ' + (25 + 7 * i),
      null,
      i % 2 ? grad(c, -66, y, 68, y, A, E, B, F) : grad(c, -66, y, 66, y, B, C, D, C),
      i % 2 ? 6 : 8,
    )
  }
  group(c, 46, 39, 1, () => {
    oval(c, 1, 2, 18, 18, C)
    oval(c, 0, 0, 16, 16, grad(c, -16, -16, 15, 16, '#fff1af', '#ce7ca1', '#563f82'), E, 1)
    for (let j = 0; j < 18; j++) {
      let a = (TAU * j) / 18
      line(c, 10 * cos(a), 10 * sin(a), 14 * cos(a), 14 * sin(a), j % 2 ? A : E, 1.25)
    }
    oval(c, 0, 0, 9, 9, grad(c, -8, -6, 3, 6, F, '#35a6bc', '#3158ad'), D, 1.7)
    oval(c, -3, -4, 3, 1.4, white)
  })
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
  path(c, 'M-66 -104 Q-64 -119 -41 -119 Q-47 -109 -28 -97 Q-56 -107 -66 -92Z', E)
  path(
    c,
    'M-60 -69 C-47 -65 -28 -74 -15 -80 Q-12 -61 -30 -52 Q-54 -46 -58 -33Z',
    grad(c, -57, -62, -12, -52, E, A, B),
  )
  path(c, 'M-62 -57 Q-33 -56 -37 -34 Q-40 -48 -56 -49Z', B)
  path(c, 'M-59 -11 Q-47 -16 -38 -14 Q-46 -8 -53 -4 L-60 -6Z', A)
  path(c, 'M-61 -84 Q-48 -99 -24 -92 L-32 -87 Q-45 -95 -61 -79Z', D)
  path(c, 'M-60 -78 Q-54 -89 -32 -79 Q-46 -75 -60 -78Z', D)
  path(c, 'M-59 -77 Q-51 -85 -34 -78 Q-46 -68 -59 -77Z', grad(c, -55, -82, -55, -72, C, E), D, 1.08)
  path(c, 'M-59 -74 Q-50 -65 -32 -76', null, '#fffaf7', 1.55)
  path(c, 'M-60 -70 Q-51 -63 -37 -69', null, '#915fa0', 0.9)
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
function sculpt(c) {
  c.translate(108, 185)
  marble(c)
  path(
    c,
    'M-62 -86 Q-68 -97 -63 -105 M-64 -81 L-79 -54 L-69 -53 M-66 -18 L-59 0 L-48 0 M-72 40 L-81 69',
    null,
    '#fff9ca',
    2.25,
  )
  path(
    c,
    'M8 -89 C26 -118 58 -98 37 -71 Q24 -57 28 -88 Q17 -94 8 -78Z',
    grad(c, 10, -84, 36, -103, D, C, E),
  )
  for (let j = 0; j < 5; j++) {
    group(
      c,
      32 + j * 0.74,
      -96 + j * 9,
      0.87,
      () => {
        path(c, 'M-5 -11 Q16 -19 17 0 C17 10 4 11 2 4 Q1 -3 10 1', null, D, 2.2)
        path(c, 'M-5 -11 Q16 -19 17 0 Q17 4 12 5', null, j % 3 ? B : E, 2)
      },
      -0.3 + j * 0.12,
    )
  }
  veins(c)
}
function grid(c, t) {
  rect(c, 0, 526, 1000, 260, grad(c, 0, 526, 0, 781, '#ff80d1', '#861aa4', '#3c197d', '#160e42'))
  for (let i = -64; i <= 64; i++) {
    let u = (i - ((t * 0.73) % 1)) * 148
    line(c, 500 + u * 0.056, 526, 500 + u, 786, '#d455ef', 1.68)
  }
  for (let j = 0; j <= 25; j++) {
    let v = (j + ((t * 0.8 + 10) % 1)) / 26,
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
        [1204, 531, 0.43, 1],
        [172, 574, 1.05, -1],
        [282, 559, 0.89, -1],
        [1178, 566, 1.04, -1],
      ]) {
        oval(z, x, y, 28 * k, 3 * k, '#3c105579')
        palm(z, x, y, k, d, r)
      }
    },
    -41 * (t + 0.5),
    1380,
    218.75,
    595,
  )
  let sx = 908 - 18 * t,
    sy = 417
  const bust = bake('18marble', sculpt, 216, 404, 1.92, 0)
  group(c, sx, 628, 1, () => {
    c.transform(1, 0, -0.24, -0.29, 0, 0)
    alpha(c, 0.39, () => c.drawImage(bust, -108, -396, 216, 404))
  })
  oval(c, sx, 628, 94, 8, '#25084270')
  poly(
    c,
    [
      [sx + 58, 626],
      [sx - 57, 626],
      [sx + 48, 744],
      [sx + 216, 756],
    ],
    '#28135963',
  )
  group(c, sx, sy, 1, () => {
    group(
      c,
      0,
      202,
      1,
      () => {
        c.translate(0, -202)
        c.drawImage(bust, -108, -185, 216, 404)
        alpha(c, look, () => {
          const ex = -52 + beat * 2.3 + S(3, 4.3, t) * 3.4
          oval(c, ex, -76, 3.65, 3.65, D)
          oval(c, ex - 0.9, -77, 1.25, 1.25, E)
          gleam(c, ex, -77, 0.21 + 0.15 * beat)
          if (skip) gleam(c, 45, 38, 0.38 + 0.29 * beat)
        })
      },
      0.019 * beat,
    )
  })
  // The camera continues travelling while the recorded motion repeats.
  let u = x + (skip ? 7 * beat : 0)
  group(c, u, y, 1, () => {
    c.transform(1, 0, -0.09, -0.5, 0, 0)
    alpha(c, 0.36, () => stencil(c, 0, 0, k, g, '#cca8ff'))
  })
  for (let d of [-90, 96]) {
    let glint = c.createRadialGradient(u + k * d, y, 0, u + k * d, y, 47)
    glint.addColorStop(0, '#79ffffa8')
    glint.addColorStop(1, '#31dadd00')
    oval(c, u + k * d, y, 44, 19, glint)
  }
  if (skip) {
    alpha(c, 0.31, () => stencil(c, u - 13 - 6 * beat, y, k, g - 0.045, '#9afefa', true))
    alpha(c, 0.37, () => stencil(c, u - 27 - 10 * beat, y, k, g - 0.062, '#f648db', true))
  }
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
    eyeStyle: false,
    headShift: 0,
    face(z) {
      path(
        z,
        'M-3 -270 L59 -264 L51 -242 Q30 -233 22 -259 L-4 -264Z',
        grad(z, 0, -269, 0, -240, '#3c2485', '#19113c', '#419bdd'),
        aqua,
        1.8,
      )
      line(z, 39, -264, 30, -251, white, 2)
      path(z, 'M55 -267 Q113 -255 165 -237', null, '#fff', 1.88)
      line(z, 47, -264, 34, -246, white, 1.4)
    },
    wingHatch(z) {
      z.save()
      z.clip(new Path2D(wing))
      for (let j = 0; j < 11; j++)
        path(z, 'M-115 ' + (-202 + j * 5) + ' l58 13 36 -2 43 21 49 5', null, j % 2 ? aqua : pink, 2.2)
      z.restore()
    },
    detail(z) {
      gleam(z, 47, -154, 0.5 + 0.13 * sin(g * TAU))
    },
  })
  for (let j = 0; j < 12; j++) {
    let px = 80 + j * 79,
      py = 250 + 123 * (1 + sin(127 * j))
    gleam(c, px, py, 0.25 + 0.23 * sin(j + 2 * t))
  }
  if (skip) {
    const y = 490 + 204 * beat
    alpha(c, 0.37, () => {
      // Copy a narrow strip of this frame only, never a previous frame.
      const m = c.getTransform(),
        a = m.a,
        b = m.d,
        px = m.e,
        py = m.f
      c.drawImage(c.canvas, px, y * b + py, 1000 * a, 9 * b, 8 * beat, y, 1000, 9)
      rect(c, 0, y + 8, 1000, 1.5, aqua)
      rect(c, 0, y + 14, 1000, 2, pink)
    })
  }
  for (let j = 219; j < 782; j += 3) line(c, 0, j, 1000, j, '#2d137224', 0.65)
  grain(c, 0.057)
  vignette(c, 0.12)
}

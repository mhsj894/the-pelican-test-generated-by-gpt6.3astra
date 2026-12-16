import {
  TAU,
  S,
  sin,
  cos,
  group,
  alpha,
  rect,
  oval,
  poly,
  path,
  line,
  rand,
  grad,
  grain,
  vignette,
  bake,
  layer,
  ctx,
  canvas,
} from '../kit/index.js'
import { rider } from '../rig/bird.js'
const rust = '#863519',
  red = '#a33e1d',
  coal = '#4b271e',
  sand = '#f3d79e'
function rock(c) {
  let r = rand(141)
  rect(
    c,
    0,
    215,
    1300,
    575,
    grad(c, 0, 200, 160, 774, '#92512f', '#cd8247', '#edb775', '#d99859', '#a45d36'),
  )
  for (let n of [9, 18, 41, 104, 216, 460, 1250]) {
    let tile = canvas(2 * n, n),
      z = ctx(tile)
    for (let i = 0; i < 2 * n; i++)
      for (let j = 0; j < n; j++) {
        let v = r()
        rect(z, i, j, 1, 1, v < 0.45 ? '#5a2713' : '#ffe4a2')
      }
    alpha(c, n < 20 ? 0.22 : 0.13, () => c.drawImage(tile, 0, 215, 1300, 575))
  }
  for (let i = 0; i < 480; i++) {
    let x = r() * 1300,
      y = r() * 570 + 216,
      a = r() * TAU,
      w = 10 + 85 * r()
    let pts = Array.from({ length: 10 }, (_, j) => [
      x + w * (0.6 + r() * 0.5) * sin(j * 0.63 + a),
      y + w * (0.3 + r() * 0.45) * cos(j * 0.63 + a),
    ])
    poly(c, pts, i % 3 ? '#fff2c50d' : '#581e0d12')
  }
  function crack(x, y, a, n, w) {
    let p = [[x, y]]
    for (let j = 0; j < n; j++) {
      let t = a + 1.4 * (r() - 0.5)
      x += cos(t) * 15 * r()
      y += sin(t) * 19 * r()
      p.push([x, y])
      if (w > 1 && r() < 0.12) crack(x, y, a - 1, 7 + r() * 13, w * 0.45)
    }
    poly(
      c,
      p.map(([x, y]) => [x - 2, y + 1]),
      null,
      '#ffe4a560',
      w * 1.6,
      false,
    )
    poly(c, p, null, '#4d1d1059', w, false)
  }
  for (let i = 0; i < 24; i++)
    crack(r() * 1400, r() * 520 + 221, 1.9 + r() * 0.6, 7 + r() * 44, 0.4 + 2 * r())
  for (let i = 0; i < 15000; i++)
    oval(
      c,
      r() * 1300,
      220 + r() * 562,
      r() ** 4 * 3 + 0.12,
      r() * 1.25,
      i % 3 ? '#ffefbe3b' : '#56221347',
    )
  grain(c, 0.21)
}
function cow(c, x, y, k, dir, u, col = rust) {
  group(
    c,
    x,
    y,
    k * dir,
    () => {
      path(c, 'M-76 -99 Q-67 -121 -29 -116 Q12 -109 45 -124 L67 -89 Q43 -46 -30 -64 L-60 -79Z', col)
      path(
        c,
        'M-74 -101 Q-96 -88 -94 -34 L-99 -18 M-71 -82 L-66 -48 -84 -7 -75 -5 M-48 -73 L-38 -53 -45 -5 -37 -6 M30 -76 L37 -34 33 -6 41 -6 M48 -83 L58 -40 64 -6 71 -5',
        null,
        col,
        5,
      )
      path(c, 'M-59 -106 Q-33 -93 -35 -66 L0 -66 Q-9 -89 20 -109 L-22 -105Z', sand)
      for (let i = 0; i < 6; i++) line(c, -39 + i * 8, -97, -32 + i * 6, -74, col, 1.4)
      group(
        c,
        42,
        -105,
        1,
        () => {
          path(c, 'M-13 -9 Q8 -31 36 -29 L57 -18 73 3 Q69 10 62 10 L36 0 3 22Z', col)
          path(
            c,
            'M39 -20 Q-10 -69 27 -97 Q11 -53 47 -24 M47 -23 Q93 -39 79 -84 Q110 -42 49 -18',
            col,
            col,
            2,
          )
          oval(c, 44, -16, 3.5, 2.9, sand)
          oval(c, 46, -16, 1.3, 1.6, coal)
          path(c, 'M30 -18 Q-1 -29 8 -36 Q26 -36 36 -23', col)
        },
        0.72 - u * 1.17,
      )
    },
    0,
    k,
  )
}
function herder(c, x, y, k, u) {
  group(c, x, y, k, () => {
    oval(c, 0, -143, 10, 16, coal, null, 1, 0.25)
    path(c, 'M-7 -131 Q4 -135 11 -119 L4 -84 L20 -64 L-20 -63 L-6 -100Z', rust)
    path(
      c,
      'M-8 -71 L-27 -29 -36 0 -28 -1 M3 -66 L23 -43 36 -5 46 -6 M5 -120 L32 -99 48 -111 M-5 -120 L-27 -99 -15 -82',
      null,
      coal,
      4.2,
    )
    path(c, 'M-21 -154 Q-7 -177 10 -152 L17 -141 L-8 -145Z', rust)
    line(c, 44, -3, 49, -174, coal, 2.4)
    group(
      c,
      0,
      -130,
      1,
      () => path(c, 'M-4 0L-22 -27 5 -35 M-1 0 L-30 -18 -8 -28', null, rust, 4),
      u * 0.75,
    )
    oval(c, 5, -148, 1.6, 1.4, sand)
  })
}
export function draw(c, { x, t, q, y, k }) {
  let p = 34 * (t + 0.5),
    u = S(1.55, 2.15, t),
    v = S(2.1, 2.55, t)
  layer(c, 'tassili', rock, -p, 1300)
  alpha(c, 0.53, () => {
    for (let i = 0; i < 9; i++) {
      let h = 116 + i * 158 - p
      cow(c, h, 365 + 23 * sin(i * 2.8), 0.42 + s(i), 1, u, i % 3 ? red : coal)
      herder(c, h + 73, 367, 0.43, v)
    }
  })
  function s(i) {
    return 0.07 * sin(i)
  }
  alpha(c, 0.92, () => {
    cow(c, 127 - p, 552, 1.28, 1, u)
    cow(c, 303 - p, 571, 0.93, 1, v, coal)
    cow(c, 895 - p, 555, 1.28, -1, u)
    cow(c, 1090 - p, 587, 1.1, -1, v, coal)
    herder(c, 374 - p, 625, 1.4, u)
    herder(c, 206 - p, 655, 1, v)
    herder(c, 807 - p, 618, 1.31, v)
    herder(c, 1206 - p, 622, 1.6, v)
    let r = rand(66)
    for (let j = 0; j < 3; j++) {
      let pts = []
      for (let i = 0; i < 160; i++) pts.push([i * 10 - p, 661 + j * 5 + sin(i * 0.57) * 3 + r() * 2])
      poly(c, pts, null, j === 1 ? sand : rust, 2 + j, false)
    }
    for (let i = 0; i < 15; i++) {
      let x = i * 99 - p
      path(c, 'M' + x + ' 710 l36 -22 36 22 -36 24Z', i % 3 ? red : coal)
      oval(c, x + 36, 711, 9, 7, sand)
      oval(c, x + 36, 711, 4, 3, rust)
    }
  })
  alpha(c, 0.92, () =>
    rider(c, x, y, k, q, {
      ink: coal,
      beak: sand,
      sac: red,
      bike: rust,
      metal: sand,
      body: '#98331a',
      shade: '#642517',
      eye: sand,
      lw: 4,
      spokes: 7,
      simple: true,
      detail(z) {
        path(z, 'M-76 -173 Q-44 -188 -6 -165 Q-28 -139 -76 -173', sand)
        for (let i = 0; i < 8; i++) line(z, -66 + i * 6, -176, -57 + i * 6, -164, red, 1.9)
        for (let i = 0; i < 7; i++) oval(z, 65 + i * 11, -231 + sin(i / 2) * 7, 2.3, 2.3, sand)
      },
      wheel(z, m) {
        group(
          z,
          0,
          0,
          1,
          () => {
            for (let i = 0; i < 7; i++)
              oval(z, 35 * cos((i * TAU) / 7), 35 * sin((i * TAU) / 7), 4, 4, red)
          },
          m.wheel + 0.42,
        )
      },
    }),
  )
  alpha(c, 0.24, () => layer(c, 'tassili', rock, -p, 1300))
  grain(c, 0.16, 15)
  vignette(c, 0.31)
}

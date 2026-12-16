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
  // Layered dune sandstone. Build a height field then light its fracture lips.
  const W = 1560,
    H = 680,
    tile = canvas(W, H),
    z = ctx(tile),
    im = z.createImageData(W, H),
    out = im.data
  const h = new Float32Array(W * H),
    tone = new Float32Array(W * H)
  for (let scale of [216, 108, 54, 27, 13, 7, 3, 1]) {
    const row = Math.ceil(W / scale) + 3
    const a = Float32Array.from({ length: row * (Math.ceil((H * 1.6) / scale) + 3) }, () => r() - 0.5)
    const rough = Math.pow(scale, 0.55)
    for (let j = 0; j < H; j++) {
      let v = (j * 1.6) / scale,
        y = Math.floor(v)
      v -= y
      v = v * v * (3 - 2 * v)
      for (let i = 0; i < W; i++) {
        let u = i / scale,
          x = Math.floor(u),
          n = x + row * y
        u -= x
        u = u * u * (3 - 2 * u)
        let f =
            (a[n] * (1 - u) + a[n + 1] * u) * (1 - v) + (a[n + row] * (1 - u) + a[n + row + 1] * u) * v,
          k = i + j * W
        h[k] += rough * (0.5 - Math.abs(f))
        tone[k] += f * (scale > 54 ? 1 : 0.27)
      }
    }
  }
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      let k = i + j * W,
        g = h[k],
        light = (g - (h[k - W - 1] ?? g)) * 12 + (g - (h[k - 2 * W - 4] ?? g)) * 6,
        edge = sin(0.039 * j + 0.009 * i + g * 0.51 + tone[k] * 0.6),
        v =
          tone[k] * 26 + light + r() * 9 + edge * 7 + 9 * edge ** 11 - (Math.abs(j - 350) / 350) ** 3 * 33
      out[4 * k] = 211 + v
      out[4 * k + 1] = 136 + v * 1.06
      out[4 * k + 2] = 68 + v * 0.83
      out[4 * k + 3] = 255
    }
  c.drawImage(tile, 0, 215, 1300, 575)
  for (let i = 0; i < 330; i++) {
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
  grain(c, 0.09)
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
        0.47 - u * 0.77,
      )
    },
    0,
    k,
  )
}
function herder(c, x, y, k, u, d = 1) {
  group(
    c,
    x,
    y,
    d * k,
    () => {
      path(
        c,
        'M-7 -85Q-14 -64 -18 -45 L-34 -5L-24 -3L-37 0L-32 -16L-25 -45L-16 -86 M7 -82L22 -43L34 -8L45 -5L31 -5 L15 -38 L-6 -77',
        coal,
      )
      path(c, 'M-9 -132 Q0 -137 11 -120 L4 -94 L18 -71 L-24 -70 Q-14 -90 -9 -101Z', rust)
      path(c, 'M-21 -75L14 -78M-14 -88 L6 -89', null, sand, 1.9)
      for (let i = 0; i < 4; i++) line(c, -10 + i * 5, -88, -15 + i * 8, -78, sand, 1)
      group(
        c,
        1,
        -131,
        1,
        () => {
          path(c, 'M-6 4 Q-13 -12 -8 -21 Q-1 -31 8 -17 L14 -10 L10 -9 L8 0 L1 -1 L0 4', coal)
          path(
            c,
            'M-12 -11 Q-20 -31 0 -29L10 -20Q-4 -22 -12 -11 M-8 -18Q-32 -23 -33 -38Q-16 -35 -8 -18',
            rust,
          )
          line(c, -11, -14, 8, -20, sand, 1.6)
          oval(c, 5, -14, 1.5, 1.5, sand)
        },
        -0.29 * u,
      )
      line(c, -39, -1, -49, -168, coal, 2.15)
      path(c, 'M-5 -122L-27 -107L-46 -115', null, coal, 4.8)
      group(
        c,
        6,
        -120,
        1,
        () => {
          path(c, 'M0 0Q9 -1 24 8L43 -11', null, coal, 4.2)
          path(c, 'M41 -10Q37 -16 40 -17L43 -14L51 -21L49 -15L43 -9', coal)
        },
        0.97 - 1.6 * u,
      )
    },
    0,
    k,
  )
}
function hand(c, x, y, k, angle) {
  group(
    c,
    x,
    y,
    k,
    () => {
      oval(c, 0, 0, 12, 15, '#74251389')
      for (let i = -2; i <= 2; i++) line(c, i * 4, -5, i * 7, -31 + Math.abs(i) * 5, '#74251389', 3.8)
      path(c, 'M-6 9L-9 32L10 33L6 7', '#7425137a')
    },
    angle,
  )
}
export function draw(c, { x, t, q, y, k }) {
  let p = 17 * (t + 0.5),
    u = S(1.64, 2.08, t),
    v = S(2.08, 2.53, t)
  layer(c, 'tassili', rock, -p, 1300)
  alpha(c, 0.46, () => {
    for (let i = 0; i < 12; i++) {
      let h = 21 + i * 105 - p
      if (i === 5 || i === 6) continue
      let y = 335 + sin(i * 0.6) * 19
      cow(
        c,
        h,
        y,
        0.32 + 0.07 * sin(i * 4),
        i < 5 ? 1 : -1,
        S(2 + i * 0.055, 2.36 + i * 0.055, t),
        i % 3 ? rust : coal,
      )
      herder(c, h + 54, y + 7, 0.38, v, i < 5 ? 1 : -1)
    }
    hand(c, 516 - p, 315, 1.22, -0.37)
    hand(c, 594 - p, 311, 0.91, 0.41)
  })
  alpha(c, 0.96, () => {
    // Herd and shepherds face the central clearing. Even the little calf looks up last.
    cow(c, 71 - p, 533, 1.09, 1, u)
    cow(c, 1017 - p, 530, 1.0, -1, u)
    cow(c, 1186 - p, 577, 1.09, -1, v, coal)
    cow(c, 114 - p, 646, 0.45, 1, S(2.64, 3.01, t), coal)
    cow(c, 1042 - p, 637, 0.51, -1, S(2.61, 3, t))
    herder(c, 241 - p, 634, 1.2, v)
    herder(c, 38 - p, 643, 1.01, u)
    herder(c, 886 - p, 651, 1.06, v, -1)
    herder(c, 1163 - p, 642, 1.4, u, -1)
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
  alpha(c, 0.97, () =>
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
  alpha(c, 0.12, () => layer(c, 'tassili', rock, -p, 1300))
  let a = 620 - 66 * t
  rect(
    c,
    0,
    218,
    1000,
    564,
    grad(c, a - 440, 410, a + 390, 690, '#4d171333', '#ffc56200', '#ffda7950', '#ffc56205', '#36100d3d'),
  )
  grain(c, 0.082, 15)
  vignette(c, 0.31)
}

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
} from '../kit/index.js'
import { paper, ink, wash } from '../kit/ink.js'
import { rider } from '../rig/bird.js'
const black = '#30261e',
  grey = '#7c6b56',
  silk = '#efe8d7',
  P = '#f3eddf'
function cloud(c, x, y, k, sgn) {
  group(
    c,
    x,
    y,
    k * sgn,
    () => {
      path(
        c,
        'M-170 2 Q-98 16 -74 -8 C-63 -35 -25 -44 -19 -22 C-28 -88 66 -83 60 -39 C84 -67 135 -23 104 -10 Q161 19 214 -7 Q179 25 127 20 Q74 15 27 33 C-6 48 -53 18 -21 8 Q-8 3 2 15 Q-70 -5 -96 5 Q-136 11 -170 2Z',
        null,
        grey,
        1.45,
      )
      path(
        c,
        'M-89 1 C-61 -16 -64 -32 -34 -30 C-10 -23 -35 -8 -43 -19 Q-43 -22 -37 -20 M-28 -8 C-8 -14 -6 -57 20 -57 C59 -59 70 -33 41 -21 C15 -4 1 -35 23 -38 Q37 -40 34 -28 Q28 -23 23 -27 M44 1 C71 -11 58 -39 90 -37 C113 -34 99 -13 84 -22 Q79 -26 87 -28 M86 -7 C127 -5 127 14 184 3 Q128 21 93 7 Q74 -2 34 16 C23 18 27 34 -2 27 Q-13 23 -10 18 M-10 1 Q20 -10 32 -3 Q12 14 1 7',
        null,
        grey,
        0.9,
      )
      path(
        c,
        'M-142 -8 Q-91 -11 -77 -28 C-57 -51 -26 -45 -21 -36 Q-8 -81 35 -75 Q56 -73 62 -58 M74 -48 Q105 -56 115 -24 Q115 -2 152 -2 M-64 10 Q-39 3 -35 25 Q-25 47 10 44 Q-29 54 -41 28 Q-44 15 -64 10',
        null,
        grey,
        0.65,
      )
    },
    0,
    k,
  )
}
function peony(c, x, y, k, seed) {
  let r = rand(seed)
  group(c, x, y, k, () => {
    for (let j = 0; j < 12; j++)
      group(
        c,
        0,
        0,
        1,
        () => {
          path(
            c,
            'M0 -12 Q-15 -42 -40 -64 Q-27 -59 -32 -94 Q-16 -94 -4 -123 Q18 -112 19 -91 Q44 -77 37 -70 Q5 -58 0 -12Z',
            silk,
            grey,
            1,
          )
          path(
            c,
            'M0 -34 L-3 -111 M-1 -75 Q-17 -83 -24 -91 M-2 -80 Q11 -89 12 -103 M0 -60 Q11 -73 27 -75 M-1 -60 L-23 -73',
            null,
            grey,
            0.8,
          )
        },
        (j * pi) / 6 + 0.15 * r(),
        0.7 + 0.3 * r(),
      )
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 12 - j; i++)
        group(
          c,
          0,
          0,
          1 - j * 0.175,
          () => {
            path(
              c,
              'M-2 -6 Q-44 -42 -24 -63 C-36 -83 -11 -85 -9 -74 Q-2 -90 11 -80 Q35 -86 31 -62 Q42 -44 -2 -6Z',
              P,
              black,
              1.25,
            )
            path(c, 'M-23 -73 C-34 -58 -10 -59 -7 -63 Q-3 -53 13 -60 Q23 -53 28 -65', null, black, 0.85)
            for (let a = -2; a < 3; a++)
              path(c, 'M0 -20 Q' + a * 9 + ' -42 ' + a * 10 + ' -56', null, grey, 0.67)
          },
          (i * TAU) / (12 - j) + j * 0.54 + r() * 0.13,
          1 - j * 0.17,
        )
    for (let j = 0; j < 22; j++) oval(c, r() * 15 - 7, r() * 15 - 7, 1.2, 0.9, null, black, 0.9)
  })
}
function backdrop(c) {
  for (let i = 0; i < 6; i++)
    cloud(c, i * 285 + 14, i % 2 ? 337 : 261, 0.68 + 0.15 * sin(i), i % 3 ? 1 : -1)
  cloud(c, 898, 482, 0.67, -1)
  cloud(c, 1460, 497, 0.64, -1)
  for (let j = 0; j < 15; j++)
    cloud(c, 153 * j, 630 + sin(j) * 25, 0.41 + 0.15 * sin(j * 3), j % 2 ? -1 : 1)
  for (let i = 0; i < 6; i++) {
    let p = Array.from({ length: 300 }, (_, j) => [j * 6, 662 + i * 2.9 + sin(j * 0.13) * 2])
    ink(c, p, i === 0 ? 1.6 : 0.7, grey, i, 0.6)
  }
  for (let j = 0; j < 10; j++)
    peony(c, 15 + j * 172, 751 + 36 * sin(j * 1.2), 0.66 + 0.21 * cos(j * 3.1), j + 71)
}
function ribbon(c, t, length, flow, drop, seed, depth) {
  let a = [],
    b = [],
    fold = [],
    C = []
  for (let j = 0; j <= 87; j++) {
    let u = j / 87,
      p = u * 8 + t * 3.4 + seed,
      X = -8 - u * length + u * 10 * sin(p),
      Y = -221 + sin(u * 6) * 22 + u * (drop + (58 + 63 * flow) * cos(p)),
      w = (6 + 11 * sin(u * pi)) * (0.87 + flow * 0.45) * cos(p * 0.6)
    a.push([X, Y - w])
    b.push([X, Y + w])
    fold.push([X, Y - w * 0.65])
    C.push([X, Y + w * 0.65])
  }
  poly(c, [...a, ...b.slice().reverse()], P, black, depth)
  poly(c, fold, null, grey, 0.8, false)
  poly(c, C, null, grey, 0.77, false)
}
function crane(c, x, y, k, q) {
  group(
    c,
    x,
    y,
    k,
    () => {
      path(
        c,
        'M-138 -7 L-25 -3 Q-2 -19 27 -8 Q68 -5 87 -27 Q101 -35 112 -19 L146 -8 L107 -16 Q94 -21 75 -9 Q26 21 -25 3Z',
        P,
        black,
        1.7,
      )
      oval(c, 102, -23, 2, 2, black)
      path(c, 'M-73 -2Q-22 -4 -29 0 M-62 0 L-130 -2 M104 -16 Q69 -15 65 0', null, black, 1.4)
      path(c, 'M-46 -3 Q-36 -21 -18 -20 Q10 -16 20 -10 Q-24 -4 -46 -3', P, black, 1.1)
      for (let i = 0; i < 10; i++)
        group(
          c,
          -5,
          -5,
          0.8,
          () =>
            path(c, 'M-3 6 Q-81 -22 -52 -112 Q-48 -80 5 -67 Q35 -33 35 -9 Q15 -2 -3 6Z', P, black, 1.15),
          i * 0.122 - 0.8,
          0.72 + 0.32 * sin(q) + i * 0.028,
        )
      for (let i = 0; i < 4; i++)
        path(c, 'M-26 0 Q-86 11 -109 ' + (35 + i * 5) + ' Q-42 8 -6 6', P, black, 1.2)
    },
    -0.12,
  )
}
export function draw(c, { x, y, t, q, k }) {
  paper(c, silk, 'tang')
  let flow = S(1.32, 2.45, t) * S(5.3, 4.4, t)
  layer(c, '04-flowers', backdrop, -(t + 0.52) * 91, 1650)
  alpha(c, 0.84, () => {
    crane(c, 128 + t * 36, 363 - 0.6 * t + 11 * sin(t * 2), 0.68, t * 4)
    crane(c, 642 + t * 46, 376 - 6 * t + 10 * sin(t * 2 + 0.7), 0.76, t * 3.8 + 1)
  })
  rider(c, x, y, k, q, {
    ink: black,
    body: P,
    shade: silk,
    beak: silk,
    metal: silk,
    bike: P,
    sac: P,
    spokes: 22,
    lw: 1.87,
    behind(z, m) {
      ribbon(z, t, 326 + 128 * flow, flow, -41, 2, 1.87)
      ribbon(z, t + 0.77, 204 + 168 * flow, 0.5 + flow * 0.6, 88, 5, 1.45)
      for (let j = 0; j < 8; j++)
        group(
          z,
          -77,
          -188,
          1 + j * 0.075,
          () => {
            path(z, 'M0 -3 Q-112 -65 -145 -19 C-74 -38 -91 23 0 7Z', P, black, 1.04)
            path(z, 'M-133 -21 Q-83 -37 -5 1 M-83 -24 L-48 -12 M-79 -22 L-53 -9', null, grey, 0.65)
          },
          -0.45 + j * 0.132 + 0.13 * sin(t * 5 + j * 0.4),
        )
    },
    face(z) {
      for (let j = 0; j < 5; j++)
        group(
          z,
          15,
          -280,
          1,
          () => {
            path(z, 'M2 0 C-43 -35 -98 -1 -128 -44 Q-116 -19 -84 -16 Q-9 -19 -3 11Z', P, black, 1.3)
          },
          0.17 * sin(t * 4 + j * 0.3) + j * 0.09,
        )
      path(
        z,
        'M-3 -268 Q20 -269 22 -252 Q17 -243 3 -247 M4 -263 Q15 -252 7 -250 M-2 -261 Q0 -240 13 -238',
        null,
        black,
        1.05,
      )
    },
    plumage(z) {
      for (let j = 0; j < 5; j++)
        group(z, 10, -211 - j * 4, 1, () =>
          path(z, 'M-17 -7 Q4 5 19 -9 Q24 -6 23 -2 Q1 9 -17 -2Z', P, black, 1),
        )
      for (let j = 0; j < 9; j++) oval(z, -6 + 4.6 * j, -210 - 3 * sin(j * 0.7), 2, 2, P, black, 0.7)
      oval(z, -4, -222, 6, 6, P, black, 1.3)
    },
    detail(z) {
      for (let j = 0; j < 5; j++)
        group(z, -48 + j * 15, -180 + 6 * j, 0.8, () =>
          path(z, 'M-2 2 q7 -14 17 -3 q-16 0 -13 4 q10 -6 19 -2 q-12 4 -18 3', null, black, 1),
        )
    },
    wheel(z, m) {
      group(
        z,
        0,
        0,
        1,
        () => {
          for (let j = 0; j < 8; j++)
            group(
              z,
              0,
              0,
              1,
              () => path(z, 'M0 -4 Q-13 -13 0 -34 Q15 -19 0 -4Z', P, black, 0.87),
              (j * pi) / 4,
            )
        },
        m.wheel,
      )
    },
  })
  let r = rand(407)
  for (let i = 0; i < 42; i++) {
    let X = ((2100 + r() * 1450 - 130 * t - 270 * flow) % 1400) - 200,
      Y = 280 + r() * 485 + 47 * sin(t * 2 + i)
    let size = 0.48 + 0.71 * r(),
      a = S(30, 65, Math.hypot(X - x - 31, Y - y + 249))
    alpha(c, a, () =>
      group(
        c,
        X,
        Y,
        size,
        () => {
          path(c, 'M0 0Q-2 -12 9 -12L10 -8L14 -9Q12 2 0 0Z', silk, black, 1)
          line(c, 0, 0, 7, -7, grey, 0.6)
        },
        i + t * ((i % 3) + 1) * 1.65,
      ),
    )
  }
  vignette(c, 0.1)
}

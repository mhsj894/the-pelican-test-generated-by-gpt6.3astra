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
  for (let j = 0; j < 13; j++) {
    let x = j * 142 + 33,
      y = 767 + 26 * sin(j * 7)
    group(c, x, y, 1, () => {
      path(
        c,
        'M-133 -4Q-34 -93 63 -35Q111 -13 131 -65Q154 -95 186 -82Q135 -83 140 -34Q137 11 49 -26Q-57 -77 -133 -4Z',
        P,
        grey,
        1,
      )
      for (let i = 0; i < 8; i++)
        group(
          c,
          -64 + i * 19,
          -40 + 13 * cos(i),
          0.6 + 0.34 * cos(i * 5),
          () => {
            path(c, 'M0 0 Q6 -28 38 -32 Q27 -29 20 -8 Q10 -1 0 0', silk, black, 1.46)
            path(c, 'M1 -1 Q17 -25 33 -30 M11 -11L12 -20 M13 -14L23 -19', null, black, 0.77)
          },
          -0.93 + 0.3 * i + 0.22 * sin(5 * j + i),
        )
    })
    peony(c, x, y, 0.63 + 0.18 * cos(j * 3.1), j + 71)
  }
}

// The two hems follow the twisted section of a silk strip. Vary the profile
// along its normal, so the ribbon keeps its width even in the steep folds.
function ribbon(c, t, length, flow, drop, seed, depth) {
  let pts = []
  for (let i = 0; i <= 141; i++) {
    let u = i / 141,
      p = u * 7.3 - 4.1 * t + seed
    pts.push([
      -3 - u * length + u * 10 * sin(p),
      -221 + 12 * sin(5 * u) + u * (drop + (32 + 46 * flow) * cos(p)),
    ])
  }
  let strands = [[], [], [], [], []]
  for (let j = 0; j < pts.length; j++) {
    let u = j / 141,
      d = pts[j - 1] || pts[j],
      e = pts[j + 1] || pts[j],
      a = Math.atan2(e[1] - d[1], e[0] - d[0])
    let w = (4.8 + 10.8 * sin(pi * u)) * (0.95 + 0.32 * flow) * cos(u * 11.7 - 3.2 * t + seed)
    for (let i = 0; i < 5; i++) {
      let k = [-1, -0.76, -0.53, 0.7, 1][i]
      strands[i].push([pts[j][0] + w * k * sin(a), pts[j][1] - w * k * cos(a)])
    }
  }
  poly(c, [...strands[0], ...strands[4].slice().reverse()], P, black, depth)
  for (let j of [1, 2, 3]) poly(c, strands[j], null, grey, j === 2 ? 0.36 : 0.79, false)
}
function crane(c, x, y, k, q, turn) {
  group(
    c,
    x,
    y,
    k,
    () => {
      path(
        c,
        'M-130 -7Q-95 -7 -34 -2L-16 -8Q-2 -20 22 -10 Q45 -2 62 -11 Q69 -17 78 -26L85 -23 Q68 6 12 9 Q-6 9 -23 1 L-130 -3 Z',
        P,
        black,
        1.42,
      )
      path(
        c,
        'M-77 -4L-115 -5 M-23 -2 Q-36 -20 -61 -17Q-50 -11 -47 0 M-33 -3Q-84 6 -117 -18Q-102 9 -28 6 M-20 5Q-90 20 -108 8Q-71 29 -16 7',
        P,
        black,
        1.07,
      )
      group(
        c,
        80,
        -22,
        1,
        () => {
          path(c, 'M-7 3 Q9 -13 21 -9 Q32 -6 36 1 L69 10 L33 6 Q18 12 8 3 L-4 5', P, black, 1.66)
          path(c, 'M0 -3 Q22 -17 30 0 Q7 -10 3 5', black)
          oval(c, 22, 1, 2.4, 2.4, black)
          line(c, 30, 2, 66, 9, black, 1)
        },
        turn * 0.52,
      )
      group(
        c,
        -4,
        0,
        1,
        () => {
          for (let j = 0; j < 11; j++) {
            let X = -54 - j * 6,
              Y = -93 + j * 6.8
            path(
              c,
              'M11 -3 Q-36 -23 ' + X + ' ' + Y + ' Q' + (X - 7) + ' ' + (Y + 22) + ' -22 -4 L-3 5Z',
              P,
              black,
              1.38,
            )
            path(c, 'M-14 -10 Q-38 -23 ' + (X + 5) + ' ' + (Y + 9), null, grey, 0.72)
          }
          path(c, 'M15 4Q36 -21 11 -50Q-31 -53 -53 -91Q-58 -43 -14 -6L0 3', P, black, 1.31)
          for (let i = 0; i < 12; i++)
            path(
              c,
              'M' +
                (-25 + i * 2) +
                ' ' +
                (-56 + i * 3) +
                ' q-3 8 11 13 q-5 -3 -2 -9 Q' +
                (3 + i) +
                ' ' +
                (-39 + i * 3) +
                ' ' +
                (8 + i) +
                ' ' +
                (-43 + i * 3),
              null,
              black,
              0.7,
            )
        },
        0.05 * sin(q),
        0.67 + 0.32 * sin(q),
      )
    },
    -0.085,
  )
}
function butterfly(c, t, x, y) {
  let arrive = S(0.88, 2.54, t),
    away = S(3.6, 5.19, t),
    u = 1 - arrive
  let dx = x + 0.95 * 152 + u * 473 - away * 231
  let dy =
    y +
    0.95 * (-247 - 2.3 * cos(t * 2 * TAU)) +
    u * (-110 + 27 * sin(t * 8)) -
    away * (231 + 21 * cos(t * 6))
  group(
    c,
    dx,
    dy,
    0.92,
    () => {
      const flap = 0.56 + 0.36 * cos(t * 23) + 0.14 * (1 - arrive + away)
      for (let d of [-1, 1])
        group(
          c,
          0,
          -5,
          d * (flap + 0.15),
          () => {
            path(c, 'M0 1 Q-2 -26 16 -24Q22 -13 8 -7Q25 3 12 5Q6 4 0 1', P, black, 1.24)
            oval(c, 11, -15, 2.6, 3.7, null, black, 1.14, 0.3)
            path(c, 'M1 0L16 -23 M0 0L14 2', null, grey, 0.76)
          },
          0.28 * d,
          0.89,
        )
      oval(c, 0, -5, 1.62, 5.8, black)
      path(c, 'M0 -8Q-6 -16 -3 -17 M0 -8Q3 -16 4 -16', null, black, 0.8)
    },
    -0.03,
  )
}
export function draw(c, { x, y, t, q, k }) {
  paper(c, silk, 'tang')
  let flow = S(1.32, 2.45, t) * S(5.3, 4.4, t)
  layer(c, '04-flowers', backdrop, -(t + 0.52) * 91, 1650)
  alpha(c, 0.84, () => {
    crane(c, 113 + t * 31, 334 + 13 * sin(t * 2), 0.56, t * 4, flow)
    crane(c, 692 + t * 43, 342 - 5 * t + 11 * sin(t * 1.8 + 0.7), 0.68, t * 3.8 + 1, flow)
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
    lw: 1.86,
    headShift: 0,
    eyeStyle: false,
    bodyHatch(z) {
      for (let j = 0; j < 9; j++) path(z, 'M' + (-7 + j * 3) + ' -245q4 9 3 19', null, grey, 0.54)
      for (let j = 0; j < 13; j++) path(z, 'M' + (-104 + j * 6) + ' -193q19 8 27 2', null, grey, 0.67)
    },
    wingHatch(z) {
      for (let j = 0; j < 4; j++)
        group(z, -48 + j * 15, -180 + 6 * j, 0.8, () =>
          path(z, 'M-2 2 q7 -14 17 -3 q-16 0 -13 4 q10 -6 19 -2 q-12 4 -18 3', null, black, 1),
        )
    },
    behind(z, m) {
      ribbon(z, t, 296 + 161 * flow, flow, -51, 2, 1.67)
      ribbon(z, t + 0.77, 204 + 168 * flow, 0.5 + flow * 0.6, 73, 5, 1.45)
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
      let look = S(1.96, 2.46, t) * S(4.35, 3.65, t)
      group(
        z,
        33,
        -260,
        1,
        () => {
          path(z, 'M-15 -5Q3 -18 16 -4 M-13 1Q-4 -10 14 -3Q1 10 -13 1Z', P, black, 1.57)
          oval(z, 2 + 2.5 * look, -1 - 0.6 * look, 3.7, 3.95, black)
          oval(z, 3 + 2.5 * look, -3 - 0.6 * look, 1.2, 1.2, P)
        },
        -0.09 * look,
        1 - 0.78 * S(3.27, 3.36, t) * S(3.47, 3.36, t),
      )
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
        'M5 -265 Q16 -262 16 -252 Q13 -246 4 -249 M7 -261 Q13 -254 9 -252 M1 -257 Q3 -244 13 -242',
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
    let X = ((2100 + r() * 1450 - 130 * t - 228 * S(1.44, 3.84, t)) % 1400) - 200,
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
  butterfly(c, t, x, y)
  vignette(c, 0.1)
}

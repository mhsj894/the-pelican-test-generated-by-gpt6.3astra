import {
  TAU,
  pi,
  cos,
  sin,
  S,
  group,
  rect,
  oval,
  path,
  line,
  poly,
  layer,
  alpha,
  grad,
  rand,
  grain,
  vignette,
} from '../kit/index.js'
import { rider } from '../rig/bird.js'
const I = '#342220',
  P = '#eddaa9',
  R = '#a4311c',
  T = '#488d80',
  G = '#d79d47',
  C = '#29596a'
function curl(c, x, y, s = 1, a = 0) {
  group(
    c,
    x,
    y,
    s,
    () =>
      path(c, 'M-13 9 C-13 -10 -7 -14 3 -14 C19 -14 19 10 6 10 C-5 10 -7 0 1 -3 Q6 -5 6 1', null, I, 3.3),
    a,
  )
}
function bead(c, x, y, k, f) {
  oval(c, x, y, k * 1.1, k, f, I, 1.8)
  oval(c, x, y, k * 0.41, k * 0.49, I)
}
function glyph(c, x, y, k, j) {
  group(
    c,
    x,
    y,
    k,
    () => {
      let p = [R, T, G, C][j % 4]
      path(
        c,
        'M-31 -8 Q-33 -25 -17 -26 L14 -27 Q32 -28 32 -8L32 10 Q31 24 17 25 L-12 26 Q-32 28 -31 10Z',
        P,
        I,
        3.3,
      )
      switch (j % 9) {
        case 0:
          curl(c, 7, -1, 1.4)
          for (let i = -1; i <= 1; i++) bead(c, -22, i * 12, 4, p)
          break
        case 1:
          path(c, 'M-28 -6Q-8 -14 29 -8L28 5Q13 0 10 15 Q-14 29 -25 6Z', p, I, 2)
          for (let i = 0; i < 4; i++) line(c, -18 + i * 12, -22, -20 + i * 12, -13, I, 4)
          bead(c, -8, 2, 9, P)
          break
        case 2:
          oval(c, 0, -8, 21, 13, p, I, 2)
          line(c, -14, -8, 14, -8, I, 2)
          for (let i = -1; i <= 1; i++) bead(c, i * 14, 12, 5, P)
          break
        case 3:
          for (let j = -1; j <= 1; j++)
            group(c, j * 17, -2, 0.7, () => path(c, 'M-10 -14 Q-3 -22 5 -17 V17 Q-1 25 -9 19Z', G, I, 3))
          line(c, -25, 19, 24, 19, I, 3)
          break
        case 4:
          for (let j = -1; j < 2; j++)
            path(
              c,
              'M-21 ' + (j * 12 - 4) + ' Q-2 ' + (j * 12 + 11) + ' 21 ' + (j * 12 - 4),
              null,
              j ? I : R,
              5,
            )
          break
        case 5:
          path(c, 'M-23 13 L-24 -2Q-12 -25 10 -19L23 -13L4 -9L20 4L17 17L-7 18Z', p, I, 2)
          bead(c, -8, -5, 7, P)
          path(c, 'M-1 13L4 7L23 12', null, I, 3)
          break
        case 6:
          path(c, 'M-22 -8Q0 -26 21 -9Q18 0 6 5L14 16H-16L-6 5Q-20 2 -22 -8Z', T, I, 2)
          bead(c, 0, -6, 7, P)
          for (let i = -1; i <= 1; i++) oval(c, i * 6, 12, 1.5, 2, I)
          break
        case 7:
          for (let i = -1; i <= 1; i++) {
            let h = 17 - Math.abs(i) * 6
            rect(c, i * 14 - 6, -h, 11, h * 2, G, I, 2.6, 5)
            line(c, i * 14, -h + 6, i * 14, h - 7, I, 2)
          }
          break
        case 8:
          path(c, 'M-22 8Q-15 -19 0 -20Q22 -13 23 7V13H-22Z', R, I, 2)
          for (let i = -1; i <= 1; i++) bead(c, 12 * i, 2 + i * i * 3, 4.3, P)
          line(c, -17, 19, 15, 19, I, 2.4)
      }
    },
    sin(j * 0.8) * 0.055,
  )
}
function folio(c) {
  let r = rand(691)
  rect(c, 0, 218, 1160, 567, grad(c, 80, 245, 110, 780, '#a57645', '#f2dcb3', '#dbc39d', '#b58950'))
  for (let i = 0; i < 2500; i++) {
    let x = r() * 1150,
      y = 210 + r() * 600
    oval(c, x, y, r() * 25, r() * 15, i % 2 ? '#5f2b0910' : '#fff6c91a', null, 1, r() * 6)
  }
  for (let y of [252, 672, 749]) line(c, -10, y, 1200, y, R, 6)
  for (let j = 0; j < 11; j++) {
    const x = 177 + j * 72
    glyph(c, x, 292, 0.91, j + 2)
    glyph(c, x, 711, 0.96, 13 - j)
  }
  for (let x of [79, 998]) {
    glyph(c, x, 292, 1.03, x)
    glyph(c, x, 711, 1.06, x + 1)
  }
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 2; i++) {
      let x = [77, 998][i],
        y = 385 + j * 77
      glyph(c, x, y, 1.28, 9 + j - i)
    }
  rect(c, 158, 331, 763, 333, '#ffebbc66', I, 2)
  rect(c, 162, 335, 755, 325, null, R, 2)
  for (let x of [205, 881])
    for (let j = 0; j < 5; j++) glyph(c, x, 367 + j * 63, 0.96, j + (x === 205 ? 2 : 5))
  for (let j = 0; j < 7; j++) {
    let yy = j * 43 + 358
    path(c, 'M246 ' + yy + ' q-14 -17 4 -18 q18 2 7 19 q-15 20 -6 28 q14 12 13 -8', T, I, 2.7)
    bead(c, 249, yy - 9, 4, P)
  }
  for (let x of [240, 842]) line(c, x, 334, x, 653, R, 2.5)
  // Four bent corners around a tally of crank revolutions.
  rect(c, 729, 394, 102, 190, R, I, 3.2, 20)
  rect(c, 736, 401, 88, 176, P, I, 2, 15)
  path(c, 'M738 487Q779 480 822 487', null, I, 3.5)
  for (let j = 0; j < 3; j++) {
    bead(c, 752 + j * 28, 382, 8, P)
    bead(c, 752 + j * 28, 596, 8, T)
  }
  for (let j = 0; j < 2; j++)
    group(
      c,
      780,
      352 + j * 270,
      0.77,
      () =>
        path(
          c,
          'M-48 20Q-40 -17 -11 -6L0 8L8 -6Q29 -18 48 20Q24 3 8 26L0 22L-8 26Q-23 4 -48 20Z',
          T,
          I,
          3,
        ),
      j * pi,
    )
  for (let i = 0; i < 80; i++) {
    let x = i * 14
    path(c, 'M' + x + ' 665 q7 4 14 0', null, I, 3)
  }
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 280; i++) {
      let x = r() * 1130,
        y = [225, 247, 765, 743, 667][j] + r() * 15
      oval(c, x, y, r() * 8, r() * 4, j % 2 ? '#d7ba94a0' : '#51291286')
    }
  // Cloth fibres, clay worn through at the mountain and valley folds.
  for (let j = 0; j < 4800; j++) {
    let x = r() * 1130,
      y = 217 + r() * 567
    line(c, x, y, x + 2 + r() * 17, y + r() * 6 - 3, j % 3 ? '#37191114' : '#ffedbc31', 0.35 + r() * 0.6)
  }
  for (let x of [24, 136, 942, 1055]) {
    rect(
      c,
      x - 38,
      218,
      72,
      566,
      grad(c, x - 38, 0, x + 34, 0, '#59270300', '#38120528', '#280d014f', '#f6dc994e', '#ffdf9100'),
    )
    let edge = []
    for (let i = 0; i <= 145; i++) {
      let Y = 218 + 4 * i,
        X = x + r() * 2 - 1.5
      edge.push([X, Y])
      line(c, X, Y, X - 2 - r() ** 4 * 11, Y + 2 - r() * 4, '#63301870', 0.4 + 1.4 * r())
      line(c, X + 2, Y, X + 3 + r() ** 4 * 9, Y + r() * 3, '#fff1ccac', 0.4 + r())
    }
    poly(c, edge, null, '#592811', 1.4, false)
  }
  // A reserved water glyph brackets the rider without stealing its silhouette.
  for (let i = 0; i < 2; i++)
    group(
      c,
      i ? 713 : 271,
      345,
      i ? -1 : 1,
      () => {
        path(
          c,
          'M0 76V8Q0 0 8 0H102L73 17H56Q40 12 52 6Q56 4 62 9H68Q60 -2 48 3Q31 13 45 21Q22 17 17 45Z',
          T,
          I,
          1.9,
        )
        curl(c, 21, 19, 0.64, pi)
        for (let j = 0; j < 4; j++) oval(c, 4, 14 * j + 9, 1.65, 2.6, P)
      },
      0,
      1,
    )
  grain(c, 0.14)
}
function count(c, n, t) {
  const age = t - Math.floor(t),
    impact = 1 - S(0.02, 0.25, age)
  // Every revolution sends a single drop of red pigment into the counter.
  let pulse = 1 + impact * 0.14
  group(c, 780, 530, pulse, () => {
    if (!n) {
      path(c, 'M-26 -1Q-21 -17 0 -15 Q25 -15 29 -2 L18 8Q3 20 -13 9Z', G, I, 3)
      path(c, 'M-23 -2Q-4 4 23 -4 M-6 -14L-13 -3 M6 -14L-2 -1 M19 -10L10 -1 M-2 4L-6 10', null, I, 2.5)
    }
    let flatten = n === 4 ? S(0.83, 1, age) : 0
    if (n >= 5) {
      rect(c, -31, -5, 62, 14, R, I, 2.6, 5)
      line(c, -26, -2, 19, -2, '#eea456', 1.1)
    }
    for (let j = 0; j < n % 5; j++) {
      let X = (j - ((n % 5) - 1) / 2) * 16,
        Y = n >= 5 ? -14 : 0,
        newDot = j === (n % 5) - 1
      oval(c, X, Y, 6.35 + flatten * 0.4, 6.8 - (newDot ? impact * 1.5 : 0), R, I, 2.2)
      oval(c, X - 2, Y - 2, 1.5, 1.5, G)
    }
    if (n > 0 && impact > 0.01)
      alpha(c, impact, () => {
        for (let j = 0; j < 9; j++) {
          let a = (TAU * j) / 9
          oval(c, 32 * cos(a), 19 * sin(a), 3, 1.2, R, null, 0, a)
        }
      })
  })
  group(
    c,
    780,
    444,
    0.86,
    () => {
      oval(c, 0, 0, 33, 33, null, I, 3.4)
      for (let j = 0; j < 8; j++) group(c, 0, 0, 1, () => line(c, 0, 0, 0, 32, I, 2), (j * pi) / 4)
      line(c, -28, 0, 28, 0, R, 8)
      for (let j of [-1, 1]) rect(c, j * 28 - 6, -10, 12, 20, G, I, 3, 3)
      oval(c, 0, 0, 6, 6, P, I, 3)
    },
    TAU * t,
  )
}
function plume(c, x, y, k, a, p) {
  group(
    c,
    x,
    y,
    k,
    () => {
      path(c, 'M0 0Q-17 -40 -9 -71Q-3 -89 11 -114 Q4 -91 11 -62 Q18 -22 0 0Z', p, I, 2.6)
      path(c, 'M0 0Q-1 -71 8 -105 M1 -47L-8 -60M2 -63L9 -75', null, I, 2)
      oval(c, 0, -43, 5, 8, G, I, 2)
    },
    a,
  )
}
export function draw(c, { x, y, t, k }) {
  let slide = 40 + (t - 3) * 6
  layer(c, '07-codex', folio, -slide, 1130)
  group(c, -slide, 0, 1, () => count(c, Math.max(0, Math.floor(t + 1e-6)), t))
  let middle = S(-0.06, 0.5, t) * S(6.1, 5.4, t)
  let age = t - Math.floor(t),
    hit = (1 - S(0.02, 0.37, age)) * middle
  for (let edge of [136, 942]) {
    let X = edge - slide
    rect(
      c,
      X - 85,
      218.75,
      135,
      562.5,
      grad(
        c,
        X - 85,
        0,
        X + 50,
        0,
        '#44220e00',
        '#54220c0a',
        'rgba(60,25,16,' + (0.15 + 0.09 * sin(t + edge)) + ')',
        '#fff7cd20',
        '#67330800',
      ),
    )
  }
  rider(c, x + (461 + (x - 500) * 0.38 - x) * middle, y, k, t, {
    eyeStyle: false,
    headShift: 0,
    nod: 0.055 * hit - 0.025 * sin(t * TAU),
    body: P,
    shade: G,
    ink: I,
    bike: T,
    beak: R,
    sac: G,
    metal: P,
    spokes: 0,
    lw: 3.5,
    simple: true,
    behind(z, m) {
      for (let j = 0; j < 4; j++)
        plume(
          z,
          -68,
          -184 + m.bob,
          0.79 - 0.035 * j,
          -1.6 + j * 0.24 + 0.08 * sin(t * TAU - j * 0.49),
          [T, R, T, G][j],
        )
    },
    face(z) {
      for (let i = 0; i < 5; i++)
        plume(
          z,
          21,
          -272,
          0.46,
          -1.31 + i * 0.4 + 0.05 * sin(t * TAU - i * 0.3) - hit * 0.11,
          [T, R, T, G, C][i],
        )
      path(z, 'M-14 -278Q-4 -302 23 -285L34 -278L57 -282Q62 -266 40 -268L6 -268L-3 -253Z', R, I, 3.1)
      for (let j = 0; j < 4; j++) bead(z, 2 + j * 13, -277, 5.5, T)
      oval(z, 33, -258, 14, 13, P, I, 2.6)
      curl(z, 35, -257, 0.67, 2.5 + hit * 0.6)
      path(z, 'M45 -246Q16 -222 -4 -244L-11 -238L-10 -264L-4 -266Q13 -232 45 -246Z', C, I, 3)
    },
    pouchHatch(z) {
      path(z, 'M62 -229C95 -229 120 -217 158 -232 Q116 -189 86 -207Z', R, I, 2.1)
      for (let j = 0; j < 5; j++) oval(z, 73 + 15 * j, -241 + j * 1.4, 3.3, 3.3, I)
      curl(z, 79, -229, 0.82, -1.5)
      for (let j = 0; j < 7; j++) line(z, 93 + 6 * j, -219 - j * 1.1, 99 + j * 6, -209 - j * 0.9, I, 1.1)
    },
    plumage(z) {
      for (let i = 0; i < 4; i++) bead(z, -5 + i * 11, -216, 6, R)
    },
    wingHatch(z) {
      path(z, 'M-112 -163Q-89 -202 -53 -189L-18 -180 L-22 -168Q-60 -163 -76 -159Z', T, I, 3)
      for (let i = 0; i < 4; i++) bead(z, -88 + 15 * i, -173 - 3 * sin(i), 6, P)
      curl(z, -20, -169, 1.1)
      for (let i = 0; i < 4; i++) oval(z, 7 + i * 12, -153, 3, 4, R, I, 1.4)
    },
    wheel(z, m) {
      for (let j = 0; j < 8; j++)
        group(
          z,
          0,
          0,
          1,
          () => {
            path(z, 'M7 3Q32 -12 41 -2L48 4L42 10Q25 5 7 10Z', j % 2 ? T : P, I, 2.5)
            oval(z, 35, 3, 3, 3, I)
          },
          m.wheel + (j * pi) / 4,
        )
      bead(z, 0, 0, 10, R)
      group(
        z,
        0,
        0,
        1,
        () => {
          bead(z, 35, 3, 5.6, G)
          oval(z, 45, 3, 2.3, 2.3, R)
        },
        m.wheel,
      )
    },
  })
  if (t > 0.52 && t < 5.4 && age > 0.55 && age < 0.962) {
    let start = x + (461 + (x - 500) * 0.38 - x) * middle + 45
    for (let j = 3; j >= 0; j--) {
      let f = S(0.55, 0.999, age - 0.028 * j)
      if (f <= 0) continue
      let X = start + (745 - slide - start) * f,
        Y = 592 - 62 * f - 30 * sin(pi * f)
      alpha(c, S(0.962, 0.912, age) * S(0.02, 0.1, f), () =>
        oval(c, X, Y, 6 - j * 1.35, 5.8 - j * 1.35, j ? G : R, I, 1.45),
      )
    }
  }
  grain(c, 0.108)
  vignette(c, 0.22)
}

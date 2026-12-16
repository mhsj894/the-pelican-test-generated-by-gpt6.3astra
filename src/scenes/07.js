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
      switch (j % 6) {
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
  for (let j = 0; j < 16; j++) {
    glyph(c, 42 + 72 * j, 292, 0.93, j + 2)
    glyph(c, 42 + 72 * j, 711, 1.02, j + 4)
  }
  for (let x of [24, 140, 941, 1050]) {
    line(c, x, 243, x, 762, '#a4311cc5', 5)
    rect(
      c,
      x - 22,
      218,
      59,
      570,
      grad(c, x - 22, 0, x + 37, 0, '#29110200', '#2f0f034e', '#fef8d088', '#3b130400'),
    )
  }
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 2; i++) {
      let x = [77, 998][i],
        y = 385 + j * 77
      glyph(c, x, y, 1.28, 9 + j - i)
    }
  rect(c, 158, 331, 763, 325, '#ffebbc66', I, 2)
  rect(c, 162, 335, 755, 317, null, R, 2)
  for (let x of [205, 881])
    for (let j = 0; j < 5; j++) glyph(c, x, 367 + j * 63, 0.96, j + (x === 205 ? 2 : 5))
  for (let j = 0; j < 7; j++) {
    let yy = j * 49 + 357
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
    path(c, 'M' + x + ' 661 q7 6 14 0', null, I, 3)
  }
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 280; i++) {
      let x = r() * 1130,
        y = [225, 247, 765, 743, 667][j] + r() * 15
      oval(c, x, y, r() * 8, r() * 4, j % 2 ? '#d7ba94a0' : '#51291286')
    }
  grain(c, 0.14)
}
function count(c, n, t) {
  let pulse = 1 + 0.12 * (1 - S(0, 0.19, t % 1))
  group(c, 780, 530, pulse, () => {
    if (!n) {
      path(c, 'M-26 -1Q-21 -17 0 -15 Q25 -15 29 -2 L18 8Q3 20 -13 9Z', G, I, 3)
      path(c, 'M-23 -2Q-4 4 23 -4 M-6 -14L-13 -3 M6 -14L-2 -1 M19 -10L10 -1 M-2 4L-6 10', null, I, 2.5)
    }
    if (n >= 5) rect(c, -30, 1, 60, 12, R, I, 2.7, 5)
    for (let i = 0; i < n % 5; i++)
      oval(c, (i - ((n % 5) - 1) / 2) * 16, n >= 5 ? -11 : 0, 6.3, 6.3, R, I, 2.2)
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
  let slide = 40 + (t - 3) * 10
  layer(c, '07-codex', folio, -slide, 1130)
  group(c, -slide, 0, 1, () => count(c, Math.max(0, Math.floor(t + 1e-6)), t))
  let middle = S(-0.06, 0.5, t) * S(6.1, 5.4, t)
  rider(c, x + (457 + (x - 500) * 0.47 - x) * middle, y, k, t, {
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
    behind(z) {
      for (let j = 0; j < 4; j++) plume(z, -68, -184, 0.76 - 0.035 * j, -1.6 + j * 0.24, [T, R, T, G][j])
      for (let i = 0; i < 5; i++) plume(z, 21, -266, 0.58, -1.31 + i * 0.4, [T, R, T, G, C][i])
    },
    face(z) {
      path(z, 'M-14 -278Q-4 -302 23 -285L34 -278L57 -282Q62 -266 40 -268L6 -268L-3 -253Z', R, I, 3.1)
      for (let j = 0; j < 4; j++) bead(z, 2 + j * 13, -277, 5.5, T)
      oval(z, 33, -258, 14, 13, P, I, 2.6)
      curl(z, 35, -257, 0.67, 2.5)
      path(z, 'M45 -246Q16 -222 -4 -244L-11 -238L-10 -264L-4 -266Q13 -232 45 -246Z', C, I, 3)
      path(z, 'M62 -229C95 -229 120 -217 158 -232 Q116 -189 86 -207Z', R, I, 2.1)
      for (let j = 0; j < 5; j++) oval(z, 73 + 15 * j, -241 + j * 1.4, 3.3, 3.3, I)
      curl(z, 79, -229, 0.93, -1.5)
    },
    plumage(z) {
      for (let i = 0; i < 4; i++) bead(z, -5 + i * 11, -216, 6, R)
    },
    detail(z) {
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
    },
  })
  grain(c, 0.108)
  vignette(c, 0.22)
}

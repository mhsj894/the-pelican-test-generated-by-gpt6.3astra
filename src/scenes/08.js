import {
  TAU,
  pi,
  sin,
  cos,
  rand,
  alpha,
  group,
  rect,
  line,
  oval,
  path,
  poly,
  grad,
  S,
  grain,
  layer,
  previewLayer,
  vignette,
  ctx,
  canvas,
} from '../kit/index.js'
import { rider } from '../rig/bird.js'
const I = '#392b25',
  P = '#f6e5b8',
  G = '#dcac58',
  gold = '#ffdb7c',
  T = '#166157',
  B = '#153752',
  R = '#a53326',
  H = '#cc7044'
function flower(c, x, y, s, col) {
  for (let j = 0; j < 6; j++) {
    let a = (pi * j) / 3
    oval(c, x + s * cos(a) * 0.67, y + s * sin(a) * 0.67, s * 0.57, s * 0.37, col, I, 0.43, a)
  }
  oval(c, x, y, s * 0.37, s * 0.37, gold, I, 0.5)
}
function border(c) {
  for (let d = 0; d < 4; d++)
    group(
      c,
      [0, 1000, 1000, 0][d],
      [218.75, 218.75, 781.25, 781.25][d],
      1,
      () => {
        let width = d % 2 ? 562.5 : 1000
        rect(c, 0, 0, width, 31, B)
        for (let j = 0; j < 3; j++) {
          let sy = [0, 24, 29][j]
          line(c, 0, sy, width, sy, j === 1 ? P : G, j === 0 ? 5 : 1.8)
        }
        line(c, 0, 27, width, 27, R, 2)
        for (let j = 0; j < width / 48; j++) {
          let x = 48 * j + 11
          path(c, 'M' + x + ' 13 q12 -19 24 0 t24 0', null, G, 1.15)
          oval(c, x + 18, 9, 6.5, 2, G, I, 0.3, 0.55)
          oval(c, x + 41, 17, 6.5, 2, G, I, 0.3, -0.62)
          flower(c, x, 13, 6.7, j % 2 ? R : P)
        }
      },
      d * pi * 0.5,
    )
  for (let x of [15, 985])
    for (let y of [234, 766]) {
      oval(c, x, y, 11, 11, T, G, 1.2)
      flower(c, x, y, 7.5, P)
    }
}
function arch(c, x, y, s) {
  group(c, x, y, s, () => {
    path(
      c,
      'M-29 0V-42Q-30 -53 -22 -52Q-27 -62 -14 -65Q-14 -74 0 -79Q14 -74 14 -65Q27 -62 22 -52Q30 -53 29 -42V0Z',
      B,
      I,
      1.6,
    )
    path(c, 'M-26 0V-41Q-24 -73 0 -75Q25 -70 26 -38V0', T, G, 1.25)
    for (let j = -2; j < 3; j++)
      for (let k = 0; k < 5; k++)
        poly(
          c,
          [
            [10 * j, -9 - 10 * k],
            [10 * j - 4, -5 - 10 * k],
            [10 * j, -1 - 10 * k],
            [10 * j + 4, -5 - 10 * k],
          ],
          null,
          '#d5c87f8c',
          0.65,
        )
  })
}
function dome(c, x, y, s, color) {
  group(
    c,
    x,
    y,
    s,
    () => {
      path(
        c,
        'M-38 0C-68 -38 -9 -49 0 -71C10 -48 68 -38 38 0Z',
        grad(c, -42, 0, 44, 0, '#ae713d', color, '#fff4c8', color, '#9a5b36'),
        I,
        1.5,
      )
      for (let i = -3; i <= 3; i++) {
        path(c, 'M' + (i * 10 - 4) + ' -3q-1 -12 4 -19q7 9 5 19', null, '#936243', 1.1)
        oval(c, 10 * i, -8, 1.7, 3, R)
      }
      for (let j = -3; j < 4; j++) path(c, 'M0 -68Q' + j * 16 + ' -22 ' + j * 10 + ' 0', null, G, 1.4)
      path(c, 'M-10 -61Q-9 -55 0 -73Q9 -56 10 -61Z', G, I, 1.3)
      line(c, 0, -94, 0, -66, I, 1.8)
      oval(c, 0, -78, 4, 6, G, I, 1.2)
      rect(c, -48, -2, 96, 7, R, I, 1.7)
    },
    0,
    s * 0.83,
  )
}
function pavilion(c, x, y, s, body) {
  group(c, x, y, s, () => {
    rect(c, -112, -103, 224, 108, grad(c, 0, -103, 0, 0, '#be7546', body, body), I, 2)
    for (let j = -1; j <= 1; j++) {
      for (let i of [-1, 1]) {
        group(
          c,
          j * 72,
          0,
          i,
          () => {
            path(c, 'M3 -86Q32 -74 32 -47V-10', null, gold, 1.8)
            for (let a = 0; a < 4; a++) oval(c, 24 - a * 4.6, -88 + a * 1.4, 2.7, 3.4, '#fffbe3', I, 0.64)
            flower(c, 28, -93, 4.1, T)
          },
          0,
          1,
        )
      }
    }
    for (let i = -1; i <= 1; i++) {
      arch(c, i * 72, 0, 1.05)
      dome(c, i * 72, -118, i ? 0.58 : 0.9, i ? P : G)
      flower(c, i * 72, -94, 5, R)
    }
    rect(c, -119, -116, 238, 15, body, I, 1.7)
    for (let i = -6; i <= 6; i++) flower(c, i * 18, -109, 4.5, i % 2 ? T : R)
    for (let i = -1.5; i <= 1.5; i++) {
      rect(c, i * 72 - 5, -84, 10, 81, P, I, 1)
      rect(c, i * 72 - 7, -87, 14, 9, G, I, 1)
      rect(c, i * 72 - 7, -9, 14, 9, G, I, 1)
    }
    rect(c, -122, -9, 244, 19, P, I, 1.8)
    for (let i = -11; i <= 11; i++) oval(c, i * 10, 0, 2.8, 4, T, I, 1.1)
  })
}
function cypress(c, x, y, k, r) {
  group(c, x, y, k, () => {
    rect(c, -4, -51, 8, 51, I)
    path(c, 'M0 -17Q-48 -26 0 -190Q49 -28 0 -17', T, I, 1.7)
    for (let j = 0; j < 345; j++) {
      let y = r() * 155 + 23,
        x = (r() - 0.5) * (1 - (y / 182) ** 2) * 36
      oval(c, x, -y, 1, 2.9, r() < 0.5 ? '#789350' : '#0a423f', null, 1, x * 0.06)
    }
  })
}
function palace(c) {
  let r = rand(42)
  rect(c, 0, 216, 1100, 570, grad(c, 0, 238, 0, 524, '#306f88', '#87b8b4', '#f4d695'))
  for (let i = 0; i < 60; i++) {
    let x = r() * 1120,
      y = 254 + r() * 76
    path(c, 'M' + x + ' ' + y + 'q-30 -10 -44 0t-48 1q20 -2 29 -7t22 -2q13 -10 20 -2t21 10', '#ffefb88a')
  }
  for (let i = 0; i < 10; i++)
    oval(c, 110 * i, 405, 146, 64 + r() * 24, i % 2 ? '#77884f' : '#a69c61', I, 0.8)
  for (let i = 0; i < 34; i++) cypress(c, i * 33, 438, 0.34 + r() * 0.24, r)
  rect(c, 0, 408, 1100, 211, grad(c, 0, 408, 0, 588, '#426348', '#b2ad67', '#8a984e'))
  rect(c, 0, 408, 1100, 18, P, I, 1.7)
  for (let i = 0; i < 80; i++) oval(c, i * 14, 417, 4, 5, R, I, 1)
  pavilion(c, 545, 404, 0.73, P)
  // Paired terrace houses and their channels in unfolded perspective.
  for (let m of [-1, 1])
    group(
      c,
      545,
      0,
      m,
      () => {
        pavilion(c, 331, 437, 1.03, '#d98959')
        for (let j = 0; j < 3; j++) cypress(c, 192 + j * 25, 534 - j * 14, 0.91 - 0.12 * j, r)
        cypress(c, 462, 548, 1.35, r)
        for (let j = 0; j < 310; j++) {
          let x = 58 + r() * 444,
            y = 448 + r() * 122
          path(c, 'M' + x + ' ' + y + 'q-4 -7 0 -13q4 7 0 13', T, I, 0.4)
          if (j % 3 === 0) flower(c, x, y - 12, 2 + r() * 2, [R, P, '#d79468'][(j % 5) % 3])
        }
      },
      0,
      1,
    )
  poly(
    c,
    [
      [491, 428],
      [599, 428],
      [723, 588],
      [367, 588],
    ],
    grad(c, 450, 448, 641, 550, '#72b8a3', '#267b78', '#64b1a2'),
    P,
    9,
  )
  for (let j = 0; j < 100; j++) {
    let y = r() * 150,
      x = 545 + (r() - 0.5) * (80 + y * 1.2)
    line(c, x, 429 + y, x + 16, 429 + y, '#dbedcc80', 0.86)
  }
  for (let d of [-1, 1])
    group(
      c,
      545,
      0,
      d,
      () => {
        for (let i = 0; i < 4; i++) {
          let x = 91 + i * 28,
            y = 450 + i * 32
          oval(c, x, y, 10 + i * 3, 4 + i, '#d4b568', I, 1)
          oval(c, x, y - 3, 8 + i * 3, 3 + i, '#317f79', I, 0.8)
          path(c, 'M' + x + ' ' + (y - 3) + 'q-7 -10 0 -17q7 7 0 17', G, I, 0.9)
        }
      },
      0,
      1,
    )
  for (let j = 0; j < 4; j++) rect(c, 0, 569 + j * 6, 1100, 6, j % 2 ? G : P, I, 0.8)
  rect(c, 0, 593, 1100, 65, '#e6c896', I, 1.2)
  for (let i = 0; i < 36; i++) {
    let x = 32 * i
    path(c, 'M' + x + ' 600l15 23 -15 24 -15 -24Z', null, '#9a603d', 0.8)
    flower(c, x, 623, 4, T)
  }
  rect(c, 0, 658, 1100, 16, P, I, 1.4)
  for (let x = 0; x < 1100; x += 21) rect(c, x, 662, 17, 7, R, I, 0.7)
  for (let m of [-1, 1])
    group(
      c,
      545,
      0,
      m,
      () => {
        for (let i = 0; i < 3; i++) {
          let x = 302 + 71 * i
          oval(c, x, 599, 44, 6, '#62441d59')
          path(c, 'M' + (x - 40) + ' 587h78l9 17h-97Z', R, I, 0.9)
          line(c, x - 48, 601, x + 45, 601, G, 1.4)
          for (let j = 0; j < 18; j++) line(c, x - 47 + 5 * j, 603, x - 49 + 5 * j, 609, P, 1.4)
        }
      },
      0,
      1,
    )
  grain(c, 0.08)
}
function guest(c, x, y, d, k, t, j) {
  let coat = [R, B, T, '#b26a30'][j % 4],
    u = S(1.28 + j * 0.16, 1.9 + j * 0.16, t),
    bow = S(2.44 + j * 0.13, 2.86 + j * 0.13, t) * S(4.45 + j * 0.08, 3.85 + j * 0.08, t),
    wave = S(1.6 + j * 0.19, 2.19 + j * 0.19, t) * S(4.65, 4.14, t)
  group(
    c,
    x,
    y,
    k * d,
    () => {
      c.transform(1, 0, -0.075 * bow, 1 - 0.056 * bow, 0, 0)
      previewLayer(c, '08-coat-' + coat, -54, -116, 108, 122, (c) => {
        path(c, 'M-50 -1Q-39 -30 -30 -52L-22 -101Q-10 -114 9 -107L27 -57L49 -6Q7 3 -50 -1Z', coat, I, 1.6)
        path(c, 'M-25 -100Q9 -88 15 -61L33 -5L-3 -5Q-4 -57 -25 -100', G, I, 1.1)
        for (let n = 0; n < 7; n++)
          for (let m = 0; m < 4; m++) oval(c, -18 - n * 2 + m * 12, -76 + n * 10, 1.8, 1.8, gold, I, 0.5)
        path(c, 'M-46 -5Q1 -10 46 -7 M-43 -10Q2 -15 44 -12', null, G, 1.35)
        for (let n = 0; n < 3; n++) flower(c, 19 - n * 6, -20 - n * 14, 3.9, coat)
        rect(c, -29, -63, 53, 9, '#fac583', I, 1.3, 4)
      })
      group(
        c,
        -17,
        -97,
        1,
        () => {
          c.translate(17, 97)
          previewLayer(c, '08-sleeve-' + j, -38, -134, 100, 86, (c) => {
            path(c, 'M-20 -99Q-35 -77 15 -57L43 -77L37 -87L10 -77L-12 -98', coat, I, 1.5)
            path(c, 'M35 -85L43 -92L43 -107L49 -96Q60 -102 56 -87L42 -77Z', '#eeba84', I, 1.2)
            line(c, 35, -85, 43, -77, G, 4)
            path(c, 'M45 -91Q52 -94 55 -91M46 -87L54 -89', null, '#90542d', 0.73)
            line(c, 31, -83, 39, -75, P, 1.2)
            if (j % 3 === 2) {
              path(c, 'M51 -93Q58 -105 47 -119', null, T, 1.7)
              flower(c, 48, -121, 6.4, R)
            }
          })
        },
        0.21 - 0.65 * wave + 0.12 * (j % 3) + 0.06 * wave * sin(t * 5 + j),
      )
      for (let n = 0; n < 7; n++) oval(c, -20 + 6 * n, -102 + sin(n * 0.5) * 10, 2.6, 3, P, I, 0.8)
      // Half turn towards the bird, in profile even at the narrowest point.
      let face = 2 * u - 1
      if (Math.abs(face) < 0.37)
        group(c, -5, -127, 1, () => {
          path(c, 'M-18 -14L17 -14Q23 22 3 23H-5Q-22 17 -18 -14', '#edb780', I, 1.4)
          if (j % 3 !== 2) path(c, 'M-18 -1Q-11 11 0 9Q11 11 18 -1Q17 22 0 23Q-18 20 -18 -1Z', I)
          for (let d of [-1, 1]) {
            oval(c, 8 * d, -4, 5, 2, P, I, 0.9)
            oval(c, 8 * d + 2 * face, -4, 1.85, 1.9, I)
            line(c, 4 * d, -9, 13 * d, -8, I, 1)
            oval(c, 18 * d, 6, 2, 3, G, I, 0.9)
          }
          path(c, 'M0 -5L-2 3H2 M-4 7 Q0 9 4 7', null, '#9e4331', 1.25)
          path(
            c,
            'M-22 -11Q-34 -32 -7 -33Q17 -37 25 -21L20 -11Z',
            [P, G, '#de916b', '#b8d2bc'][j % 4],
            I,
            1.4,
          )
          path(c, 'M-19 -13Q-3 -16 14 -30M-21 -22L5 -15 M1 -15Q0 -31 -9 -43Q3 -38 4 -18', null, R, 1.72)
          oval(c, 0, -18, 3.5, 6, T, G, 1.3)
        })
      else
        group(
          c,
          -5,
          -127,
          (face < 0 ? -1 : 1) * (0.73 + 0.27 * Math.abs(face)),
          () => {
            previewLayer(c, '08-profile-' + j, -36, -50, 68, 82, (c) => {
              path(c, 'M-13 15L-16 -17Q14 -25 20 -9L27 3L21 4Q21 16 16 16L8 16L6 24H-8Z', '#edb780', I, 1.4)
              path(
                c,
                j % 3 === 2
                  ? 'M-15 -16L0 -12L-2 2Q-13 6 -18 18Q-29 -7 -15 -16M18 6L22 7L20 8L14 7Z'
                  : 'M-15 -16L0 -12L-2 2Q12 15 21 8Q23 22 9 23Q-8 19 -14 3L-18 12Q-29 -7 -15 -16',
                I,
              )
              path(c, 'M5 -4Q12 -8 17 -3Q11 1 5 -4 M6 -8Q11 -12 17 -9', P, I, 1.2)
              oval(c, 14, -4, 2.1, 2.1, I)
              oval(c, -6, 6, 3, 4, gold, I)
              oval(c, -6, 11, 1.75, 2.6, P, I, 0.7)
              line(c, 18, 7, 23, 7, '#8b302d', 1.25)
              path(
                c,
                'M-24 -9Q-33 -21 -14 -32Q10 -39 22 -25Q26 -18 20 -13Z',
                [P, G, '#de916b', '#b8d2bc'][j % 4],
                I,
                1.45,
              )
              path(
                c,
                'M-22 -12Q3 -16 16 -29 M-20 -22L-5 -14 M11 -14Q10 -29 -2 -46Q13 -41 16 -12',
                null,
                R,
                2,
              )
              path(c, 'M-22 -19Q-4 -30 18 -27M-23 -15Q0 -17 14 -24', null, '#944423', 0.8)
              oval(c, 12, -17, 4, 6, T, G, 1.1)
              oval(c, 11, -18, 1.2, 1.6, P)
            }, 3)
          },
          0.08 * u + 0.26 * bow,
          1,
        )
    },
    0,
    k,
  )
}
function crowd(c, t) {
  for (let [i, d] of [
    [0, 1],
    [1, -1],
  ]) {
    for (let j = 0; j < 3; j++) guest(c, 545 + d * (-331 + 74 * (j - 1)), 426, d, 0.39, t, j + 3 * i)
    for (let j = 0; j < 3; j++)
      guest(c, 545 + d * (-443 + 71 * j), 597, d, 0.86 - j * 0.065, t, 1 + j + 3 * i)
  }
}
function fountains(c, t) {
  for (let i = 0; i < 4; i++)
    for (let d of [-1, 1]) {
      let x = 545 + d * (91 + i * 28),
        y = 433 + i * 32
      for (let j = 0; j < 4; j++) {
        let h = 17 + 9 * i + 3 * sin(t * 3)
        let u = (t * 1.65 + j * 0.25) % 1
        let x1 = x - 17 * u * d,
          y1 = y + 14 * u - 4 * u * (1 - u) * h
        oval(c, x1, y1, 1, 1.7, '#fffbe0')
        path(
          c,
          'M' + x + ' ' + y + 'q' + -8 * d + ' ' + -2 * h + ' ' + -17 * d + ' 14',
          null,
          '#f1f7dc56',
          0.6,
        )
      }
    }
}
function garlands(c, t) {
  // A courtier releases a shower of rose petals that crosses the rider's wake.
  for (let side of [-1, 1])
    for (let i = 0; i < 23; i++) {
      let age = (t - (side < 0 ? 2.18 : 2.82) - 0.023 * i) / 2
      if (age < 0 || age > 1) continue
      let x = 545 + side * (276 - (102 + 36 * cos(i * 36)) * age) + 8 * sin(i + t * 4)
      let y = 527 + 118 * age - (137 + 39 * sin(i * 5)) * 4 * age * (1 - age)
      alpha(c, S(0, 0.09, age) * S(1, 0.89, age), () =>
        group(
          c,
          x,
          y,
          0.85 + 0.2 * cos(i),
          () => {
            path(c, 'M-4 0Q-2 -7 4 -3Q5 1 0 4Q-3 3 -4 0', i % 3 ? '#cc4e44' : P, I, 0.65)
            line(c, -2, 0, 1, 2, '#ffe59c', 0.7)
          },
          age * 12 + i,
        ),
      )
    }
}
function royal(c, x, y, k, t) {
  rider(c, x, y, k, t, {
    body: '#fff2c8',
    ink: I,
    shade: '#dfbd77',
    bike: R,
    beak: G,
    sac: H,
    metal: gold,
    spokes: 12,
    lw: 2.5,
    shadow: '#652e1b48',
    headShift: 0,
    eyeStyle: false,
    bodyHatch(z) {
      for (let i = 0; i < 6; i++) path(z, 'M' + (-20 - i * 10) + ' -195q-3 5 -12 7', null, '#997342', 0.6)
    },
    nod: -0.064 * S(2.74, 3.23, t) * S(4.56, 4.05, t),
    face(z) {
      path(z, 'M15 -261Q31 -274 50 -262Q30 -242 15 -261Z', P, I, 1.8)
      oval(z, 35, -260, 5.6, 6.5, I)
      oval(z, 36, -262, 1.8, 1.8, '#fff9dc')
      path(z, 'M18 -267Q30 -275 42 -269', null, I, 1.6)
      path(z, 'M-3 -271Q-2 -304 29 -296Q54 -294 48 -276L12 -270Z', T, I, 1.9)
      path(z, 'M-3 -276Q30 -277 44 -289M-3 -280Q30 -281 43 -293M17 -273L3 -289', null, G, 2)
      path(z, 'M38 -285Q-7 -303 -5 -323Q18 -326 38 -285', P, I, 1.3)
      path(z, 'M38 -285Q20 -309 -2 -320', null, G, 1.5)
      flower(z, 37, -282, 7, R)
    },
    plumage(z) {
      path(z, 'M-6 -219Q10 -191 34 -217', null, I, 2.7)
      for (let j = 0; j < 11; j++) {
        let a = -4 + j * 3.75,
          b = -222 + sin(j * 0.29) * 15
        oval(z, a, b, 3, 3, P, I, 1.1)
        oval(z, a, b + 7, 3, 3, G, I, 1)
      }
      flower(z, 13, -195, 7, R)
    },
    wingHatch(z) {
      path(z, 'M-88 -170Q-40 -201 -3 -173Q13 -152 42 -157Q-19 -139 -62 -167Z', T, G, 1.6)
      for (let i = 0; i < 5; i++)
        flower(z, -62 + 14 * i, -173 + 7 * cos(i * 1.37 + 1), 4.8, i % 2 ? G : R)
    },
    wheel(z, m) {
      oval(z, 0, 0, 43, 43, null, G, 1.8)
      for (let j = 0; j < 12; j++) {
        let a = (pi * j) / 6 + m.wheel
        oval(z, 46 * cos(a), 46 * sin(a), 2.2, 2.2, j % 2 ? T : R, G, 0.7)
      }
      flower(z, 0, 0, 6, G)
      oval(z, 46 * cos(m.wheel), 46 * sin(m.wheel), 3.5, 3.5, '#fff2d1', G, 1.5)
    },
  })
}
let terrace
export function draw(c, { x, y, t, k }) {
  let dx = -45 - (t - 3) * 9
  if (!terrace) terrace = canvas(1920, 864)
  let z = ctx(terrace)
  z.setTransform(1.92, 0, 0, 1.92, 0, -420)
  z.clearRect(0, 218, 1001, 452)
  layer(z, '08-palace', palace, dx, 1090)
  group(z, dx, 0, 1, () => {
    fountains(z, t)
    crowd(z, t)
    garlands(z, t)
  })
  royal(z, x, y, k, t)
  c.drawImage(terrace, 0, 218.75, 1000, 450)
  rect(c, 0, 668, 1000, 113, grad(c, 0, 668, 0, 762, '#195c56', '#49958c', '#0e4e50'))
  // Refract the actual moving terrace. No previous frame is sampled.
  alpha(c, 0.46, () =>
    group(
      c,
      0,
      669,
      1,
      () => {
        for (let j = 0; j < 42; j++) {
          let shift = 0.99 * sin(0.63 * j + t * 4) + 0.42 * cos(j * 2 + t * 6)
          group(
            c,
            shift,
            2 * j + 2.03,
            1,
            () => c.drawImage(terrace, 0, 864 - (j + 1) * 20, 1920, 20, 0, 0, 1000, 2.08),
            0,
            -1,
          )
        }
      },
      0,
      1,
    ),
  )
  for (let j = 0; j < 58; j++) {
    let X = (j * 71 - t * 17 + 1200) % 1100,
      Y = 681 + sin(t + j) * 1.3 + (j % 9) * 8
    line(c, X, Y, X + 13 + 8 * sin(t + j * 0.8), Y, P, 0.6)
  }
  for (let j = 0; j < 9; j++) {
    let X = j * 153 + dx * 1.32,
      Y = 712 + sin(t + j) * 15
    if (j === 3 || j === 4) continue
    oval(c, X, Y, 19, 7, T, I, 1)
    path(c, 'M' + (X - 12) + ' ' + Y + 'l14 -2l12 3', null, G, 0.78)
    flower(c, X - 5, Y - 4, 6.8, j % 2 ? P : '#d68f79')
  }
  layer(c, '08-border', border)
  // Gold leaf flares as a corner crosses the virtual light.
  for (let d of [-1, 1]) {
    let X = 500 + d * (316 + 95 * sin(t * 1.8)),
      Y = d < 0 ? 232 : 766
    let sheen = c.createRadialGradient(X, Y, 3, X, Y, 79)
    sheen.addColorStop(0, '#fff5a975')
    sheen.addColorStop(1, '#ffe99d00')
    rect(c, X - 82, Y - 13, 164, 26, sheen)
  }
  grain(c, 0.067)
  vignette(c, 0.08)
}

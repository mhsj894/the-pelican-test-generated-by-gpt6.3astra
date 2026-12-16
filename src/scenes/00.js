import { paper, ink } from '../kit/ink.js'
import {
  S,
  grad,
  TAU,
  sin,
  cos,
  group,
  alpha,
  oval,
  line,
  rect,
  txt,
  path,
  rand,
  kai,
  song,
  vignette,
  grain,
  layer,
} from '../kit/index.js'
import { rider } from '../rig/bird.js'
export function draw(c, { t }) {
  // Drift on the title plate, landing at unity scale on the first threshold.
  const push = (0.005 + 0.007 * t) * S(5, 3.67, t)
  group(c, 500, 500, 1 + push, () => {
    c.translate(-500, -500)
    plate(c, t)
  })
}
function plate(c, t) {
  paper(c, '#eee8d8')
  const I = '#2e2a23',
    P = '#eae2cc',
    A = '#972e1a',
    s = S(3.85, 5, t)
  layer(c, 'frontispiece', (z) => {
    // The binding gutter, laid lines and press marks belong to the sheet.
    rect(
      z,
      0,
      218,
      1000,
      565,
      grad(
        z,
        0,
        0,
        1000,
        0,
        '#44321f5a',
        [0.026, '#fffbe832'],
        [0.05, '#956d4812'],
        [0.49, '#fff4be05'],
        [0.96, '#ffffdb28'],
        '#81583426',
      ),
    )
    let rng = rand(651)
    for (let i = 0; i < 286; i++) {
      let y = 217 + i * 2
      line(z, 10, y, 993, y + rng() * 1.6, i % 2 ? '#6733080b' : '#fff8df46', 0.5)
    }
    for (let d of [-1, 1])
      for (let e of [-1, 1])
        group(
          z,
          500 + 442 * d,
          500 + 232 * e,
          -d,
          () => {
            path(
              z,
              'M-13 35 Q-10 -4 -3 -10 Q5 -17 40 -12 M-10 24 Q-10 -7 27 -8 M-7 -8 L-15 -16',
              null,
              I,
              0.68,
            )
            path(
              z,
              'M-13 -12 Q-29 -16 -22 -22 Q-16 -27 -13 -12 M-9 -5 Q-20 0 -18 9 Q-12 4 -9 -5 M-5 -8 Q0 -20 11 -17 Q5 -10 -5 -8',
              A,
            )
            for (let j = 0; j < 3; j++) oval(z, 23 + j * 7, -8, 1.4 - j * 0.35, 1.4 - j * 0.35, I)
          },
          0,
          -e,
        )
    for (let y of [268, 272, 727, 732]) line(z, 58, y, 942, y, '#685844', 0.65)
    txt(z, 'THE    PELICAN    TEST', 60, 300, 13, I, 'Georgia', 'left', 500)
    txt(z, '鹈  鹕  测  试', 500, 300, 17, I, song, 'center', 600)
    txt(z, 'VOL.   I     /     01', 937, 300, 13, I, 'Georgia', 'right')
    line(z, 60, 324, 940, 324, '#847560', 0.65)
  })
  alpha(c, 1 - s, () => {
    // Etched plate with compass graduations and marsh reeds.
    layer(c, '00-etch', (z) => {
      let r = rand(480)
      group(z, 740, 497, 1, () => {
        for (let radius of [154, 157, 165])
          oval(z, 0, 0, radius, radius * 0.88, null, '#714b32a8', radius === 157 ? 1.1 : 0.47)
        for (let j = 0; j < 180; j++) {
          let a = (j * TAU) / 180,
            l = 158 + (j % 5 === 0 ? 7 : 2.4)
          line(z, 158 * cos(a), 139 * sin(a), l * cos(a), l * 0.88 * sin(a), '#744627ad', 0.65)
        }
        z.beginPath()
        z.ellipse(0, 0, 153, 135, 0, 0, TAU)
        z.clip()
        for (let j = 0; j < 134; j++) {
          let y = j * 1.9 - 132
          line(z, -158, y, 159, y + 0.3, '#7053303a', 0.35 + r() * 0.35)
        }
        for (let j = 0; j < 18; j++) {
          let x = (j % 2 ? 1 : -1) * (101 + r() * 56),
            h = 38 + r() * 95
          let b = x + 22 * r() - 11
          path(
            z,
            'M' + x + ' 111 Q' + x + ' ' + (111 - h * 0.7) + ' ' + b + ' ' + (111 - h),
            null,
            '#654d36a9',
            0.83,
          )
          line(z, b, 111 - h, b + 1, 100 - h, '#644021af', 2.5)
          for (let i of [-1, 1])
            path(
              z,
              'M' + x + ' 109q0 -25 ' + i * 14 + ' -39q' + -i * 11 + ' 13 ' + -i * 14 + ' 39',
              '#73502c91',
            )
        }
        for (let j = 0; j < 35; j++) {
          let a = -150 + r() * 225,
            y = 90 + r() * 35
          line(z, a, y, a + r() * 120, y, '#816c5170', 0.45)
        }
      })
      group(
        z,
        502,
        613,
        1,
        () => {
          for (let i = 0; i < 3; i++) oval(z, 0, 0, 28 + i * 3, 28 + i * 3, null, A, i === 1 ? 1.7 : 0.7)
          for (let i = 0; i < 28; i++)
            oval(z, 31 * cos((TAU * i) / 28), 31 * sin((TAU * i) / 28), 0.78, 0.78, A)
          path(z, 'M-21 5Q-4 14 -9 -5 Q-9 -25 4 -17 L21 -12 Q16 -6 0 -11 Q16 10 -2 12 Q-14 11 -21 5', A)
          oval(z, -1, -15, 1.5, 1.5, P)
          path(z, 'M-17 17Q-1 13 16 16M-12 20H12', null, A, 1.15)
        },
        -0.22,
      )
    })
    alpha(c, S(0.14, 0.65, t), () => {
      txt(c, '人类自古以来就痴迷于画', 69, 402, 35, I, song, 'left', 600)
      txt(c, '鹈鹕骑自行车。', 66, 470, 51, I, song, 'left', 600)
    })
    alpha(c, S(1.99, 2.22, t), () => {
      txt(c, '——早在自行车被发明之前。', 69, 568, 29, A, song, 'left', 600)
      line(c, 73, 627, 73 + 64 * S(2, 2.5, t), 627, A, 2)
      txt(c, '——《鹈鹕骑行艺术通史》，卷一', 70, 661, 16, I, song)
    })
    txt(c, '图一  鹈鹕骑行图（摹本）', 750, 666, 16, I, kai, 'center')
  })
  let x = 740 - 240 * s,
    y = 610 + 50 * s
  group(c, x, y, 0.81 + 0.14 * s, () => {
    let r = rand(7)
    for (let j = 0; j < 180; j++) {
      let x = -164 + r() * 330
      line(c, x, 4 + r() * 9, x + 3 + r() * 22, 2 + r() * 7, '#57463770', 0.65)
    }
    rider(c, 0, 0, 1, t < 4 ? 0.09 : t + 0.09 * (1 - s), {
      body: P,
      ink: I,
      shade: '#b8ac92',
      beak: '#d9caa9',
      sac: '#cdbf9e',
      bike: '#bbaa8c',
      metal: P,
      lw: 1.9,
      spokes: 24,
      bodyHatch(z) {
        for (let j = 0; j < 77; j++) {
          let a = r() * 88 - 76
          line(z, a, -188 + r() * 15, a - 7, -175 + r() * 10, '#483823aa', 0.6)
        }
      },
      pouchHatch(z) {
        for (let j = 0; j < 53; j++) {
          let a = j * 1.52
          line(z, a + 62, -235 + a * 0.125, a + 55, -223 + Math.sin(j / 19) * 13, '#483823cc', 0.65)
        }
      },
      wingHatch(z) {
        for (let j = 0; j < 55; j++) {
          let x = r() * 103 - 64
          line(z, x, -163 + 0.13 * x + r() * 6, x - 9, -158 + 0.13 * x + r() * 7, '#443422ab', 0.5)
        }
      },
    })
  })
  let a = -300 + 210 * t
  rect(c, 0, 218, 1000, 565, grad(c, a, 412, a + 345, 582, '#fffac700', '#fff5d035', '#fff40500'))
  let dust = rand(507)
  for (let i = 0; i < 52; i++)
    oval(
      c,
      dust() * 1000 + sin(i + 2 * t) * 6,
      dust() * 574 + 234 - 4 * t,
      0.24 + dust() * 0.83,
      0.8,
      '#ffffd6ad',
    )
  grain(c, 0.055)
  vignette(c, 0.16)
}

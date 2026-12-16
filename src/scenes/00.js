import { paper, ink } from '../kit/ink.js'
import {
  S,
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
  paper(c, '#eee8d8')
  const I = '#2e2a23',
    P = '#eae2cc',
    A = '#972e1a',
    s = S(3.85, 5, t)
  layer(c, 'frontispiece', (z) => {
    for (let y of [268, 272, 727, 732]) line(z, 58, y, 942, y, '#685844', 0.65)
    txt(z, 'THE    PELICAN    TEST', 60, 300, 13, I, 'Georgia', 'left', 500)
    txt(z, '鹈  鹕  测  试', 500, 300, 17, I, song, 'center', 600)
    txt(z, 'VOL.   I     /     01', 937, 300, 13, I, 'Georgia', 'right')
    line(z, 60, 324, 940, 324, '#847560', 0.65)
  })
  alpha(c, 1 - s, () => {
    alpha(c, S(0.14, 0.65, t), () => {
      txt(c, '人类自古以来就痴迷于画', 69, 402, 35, I, song, 'left', 600)
      txt(c, '鹈鹕骑自行车。', 66, 470, 51, I, song, 'left', 600)
    })
    alpha(c, S(1.99, 2.22, t), () => {
      txt(c, '——早在自行车被发明之前。', 69, 568, 29, A, song, 'left', 600)
      line(c, 73, 627, 137, 627, A, 2)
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
  grain(c, 0.065)
  vignette(c, 0.16)
}

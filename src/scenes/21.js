import {
  back,
  rect,
  line,
  txt,
  oval,
  path,
  group,
  alpha,
  S,
  mix,
  grad,
  rand,
  grain,
  vignette,
  sans,
  song,
  TAU,
  cos,
  sin,
} from '../kit/index.js'
import { rider } from '../rig/bird.js'
const ink = '#151c22'
function seat(c, t) {
  back(c, grad(c, 0, 220, 0, 770, '#152a35', '#405863', '#172731'))
  for (let i = 0; i < 24; i++)
    rect(
      c,
      i * 44 - 3,
      219,
      44,
      563,
      grad(c, 44 * i - 3, 0, 44 * i + 41, 0, '#11182255', '#ffffff0b', '#11243199'),
    )
  group(c, 500, 340, 1, () => {
    for (let i = 0; i < 2; i++) oval(c, i * 41 - 20, 0, 17, 17, null, '#d4c5a2', 2)
    path(c, 'M-22 0L-8 -22L3 0L-22 0M3 0L15 -22L21 0M-9 -18H15', null, '#d4c5a2', 2)
    txt(c, '骑  行  研  究  学  会', 0, 47, 19, '#dfd7be', song, 'center', 600)
    txt(c, 'S O C I E T Y    O F    C Y C L I N G', 0, 72, 10, '#dfd7be', 'Georgia', 'center')
  })
  line(c, 0, 575, 1000, 575, '#ada287', 1)
  if (t >= 10 && t <= 11) rider(c, -220 + 1470 * (t - 10), 576, 0.56, t, { lw: 3.3, shadow: '#0305077a' })
  rect(c, 380, 460, 240, 198, '#171b1e', '#82705a', 4, 33)
  rect(c, 389, 469, 222, 182, grad(c, 0, 460, 0, 650, '#353639', '#121415'), '#4b4642', 1, 28)
  for (let i = 0; i < 8; i++) line(c, 407 + i * 26, 484, 407 + i * 26, 618, '#15191f', 2)
  rect(c, 0, 621, 1000, 162, grad(c, 0, 625, 0, 780, '#9e6740', '#402b20', '#211a16'))
  rect(c, 0, 622, 1000, 32, '#b98052')
  line(c, 0, 657, 1000, 657, '#deb176', 2)
  for (let i = 0; i < 8; i++) {
    let x = [112, 183, 252, 331, 680, 746, 818, 892][i]
    group(c, x, 635, 1, () => {
      let dx = (i < 4 ? 1 : -1) * (32 + (i % 3) * 10),
        h = -74 - 29 * (i % 3)
      oval(c, 0, 3, 37, 6, '#362317ad')
      oval(c, 0, -2, 29, 7, '#181719', '#74706a', 2)
      path(c, 'M0 0L0 -29 Q0 -54 ' + dx + ' ' + h, null, '#0d1216', 7)
      line(c, 1, -33, dx + 1, h, '#b7b0a4', 1.7)
      group(
        c,
        dx,
        h,
        1,
        () => {
          rect(c, -7, -7, 55, 15, '#18252d', '#708080', 1, 6)
          rect(c, -17, -12, 34, 23, ['#131518', '#71342e', '#29435d'][i % 3], '#131617', 1, 10)
          line(c, 17, -7, 17, 7, '#e2d2b2', 2)
        },
        i < 4 ? 0.55 : 2.6,
      )
    })
  }
  path(c, 'M365 649 L382 570 H618 L638 649Z', '#efe5ca', '#ad9770', 3)
  rect(c, 390, 580, 220, 57, null, '#a5916d', 0.85)
  txt(c, '鹈鹕（本人）', 506, 609, 32, '#251f18', song, 'center', 700)
  grain(c, 0.053)
  vignette(c, 0.45)
}
export function draw(c, { t }, tiles) {
  back(c, '#151718')
  let z = S(2.72, 7.3, t),
    pull = 1 - S(0, 1.38, t),
    k = (1 + 7.475 * pull) * (1 + 7 * z)
  let X = 500 + 387 * z + 258 * pull,
    Y = 460 + 114 * z + 114 * pull
  group(c, 500, 500, k, () => {
    c.translate(-X, -Y)
    rect(c, -15, 177, 1030, 666, grad(c, 0, 190, 0, 789, '#161818', '#4c463b', '#1b1917'))
    for (let j = 0; j < 21; j++) {
      let x = 113 + 129 * (j % 7),
        y = 382 + 96 * Math.floor(j / 7)
      rect(c, x - 63, y - 36, 126, 77, '#16100a')
      rect(c, x - 62, y - 37, 124, 74, '#211b13', '#997647', 2)
      rect(c, x - 60, y - 35, 120, 70, null, '#d8c5a1', 0.7)
      if (j < 20) c.drawImage(tiles[j], x - 59, y - 33.1875, 118, 66.375)
      else
        group(c, x, y, 0.118 + z * 0.008, () => {
          c.translate(-500, -500)
          seat(c, t)
        })
    }
  })
  let flash = [4, 5, 5.5, 6.5, 7].reduce((a, v) => a + Math.exp(-Math.max(0, t - v) * 18) * (t >= v), 0)
  alpha(c, flash * 0.8, () => back(c, '#f1faff'))
  let cap = (s, a) =>
    alpha(c, a, () => {
      c.shadowBlur = 8
      c.shadowColor = 'black'
      txt(c, s, 500, 709, 24, '#fff8e5', song, 'center', 600)
    })
  cap('截至目前，人类共提交了 20 份答卷。', S(0.35, 0.85, t) * S(3.5, 3, t))
  cap('鹈鹕本人对此尚未发表评论。', S(7.32, 7.62, t) * S(10.25, 9.95, t))
}

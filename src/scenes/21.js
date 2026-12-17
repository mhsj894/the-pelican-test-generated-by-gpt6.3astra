import {
  back,
  layer,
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
const brass = '#e9cb8e'
function booth(c) {
  back(c, grad(c, 0, 218, 0, 635, '#081826', '#27435a', '#102535'))
  let r = rand(92)
  for (let i = 0; i < 34; i++) {
    let x = i * 31,
      b = x + 20 * r()
    path(
      c,
      'M' + x + ' 215l42 0 L' + (b + 38) + ' 650H' + b + 'Z',
      grad(c, x, 360, x + 39, 358, '#071122a6', '#15273738', '#5da3be28', '#09182c77'),
    )
    for (let j = 0; j < 4; j++) line(c, x + j * 5, 218, b + j * 5, 630, '#9ae3ff0e', 0.95)
  }
  for (let x of [315, 685]) {
    let g = c.createRadialGradient(x, 386, 0, x, 386, 300)
    g.addColorStop(0, '#a3e9f447')
    g.addColorStop(1, '#52b6ff00')
    rect(c, 0, 219, 1000, 440, g)
  }
  group(c, 500, 324, 1, () => {
    c.shadowBlur = 5
    c.shadowColor = '#04101a'
    c.shadowOffsetY = 3
    for (let i of [-1, 1]) {
      oval(c, i * 24, 0, 19, 19, null, brass, 2.2)
      for (let j = 0; j < 12; j++)
        line(c, i * 24, 0, i * 24 + 17 * cos((j * TAU) / 12), 17 * sin((j * TAU) / 12), '#ffdd9352', 0.6)
      for (let j = 0; j < 6; j++)
        group(
          c,
          i * (53 - j * 3.7),
          -11 + j * 6.8,
          i,
          () => {
            path(c, 'M0 0 Q0 -11 8 -13 Q7 -4 0 0 M0 0 Q-8 -8 -5 -13 Q0 -8 0 0', brass)
          },
          i * j * 0.08,
          1,
        )
    }
    path(
      c,
      'M-24 0L-10 -26 L1 0H-24M1 0L17 -23L24 0M-9 -21H17M-17 -28H-5M14 -23Q10 -34 23 -31',
      null,
      brass,
      2,
    )
    txt(c, '骑 行 研 究 学 会', 0, 52, 22, '#ffedc9', song, 'center', 600)
    txt(c, 'S O C I E T Y   O F   C Y C L I N G', 0, 77, 10, '#ead9b5', 'Georgia', 'center')
    for (let i of [-1, 1]) line(c, 98 * i, 52, 140 * i, 52, brass, 1)
  })
  rect(c, 0, 572, 1000, 52, grad(c, 0, 571, 0, 620, '#081928', '#334650', '#0b1618'))
  line(c, 0, 574, 1000, 574, '#c8ab78', 1.5)
  for (let i = 0; i < 4; i++) line(c, 0, 578 + i * 10, 1000, 578 + i * 10, '#b9f4ff1a', 0.65)
}
function mic(c, x, y, s, h, col, angle, d) {
  group(
    c,
    x,
    y,
    d * s,
    () => {
      oval(c, 9, 5, 46, 6, '#3015077a')
      oval(c, 0, 0, 31, 7, '#15161b', '#948b75', 1)
      oval(c, 0, -3, 27, 5, grad(c, -29, -3, 31, -3, '#17181b', '#514d45', '#1e1e1d'))
      line(c, -20, -3, -16, -3, '#ff6738', 1.9)
      rect(c, -6, -20, 12, 17, grad(c, -6, 0, 6, 0, '#10151a', '#8a8b87', '#0b0e11'), null, 0, 2)
      let neck = 'M0 -15 Q0 -44 10 -60 L38 ' + h
      path(c, neck, null, '#0b1218', 8.3)
      path(c, neck, null, '#61676c', 3)
      c.setLineDash([0.7, 2.25])
      path(c, neck, null, '#101821', 5)
      c.setLineDash([])
      group(
        c,
        38,
        h,
        1,
        () => {
          rect(
            c,
            -14,
            -6,
            46,
            12,
            grad(c, 0, -6, 0, 6, '#303433', '#989e99', '#283436', '#0e1215'),
            ink,
            0.8,
            4,
          )
          rect(c, -3, -9, 11, 18, '#0b1118', '#4e5d6a', 1, 3)
          line(c, 17, -6, 17, 6, brass, 2)
          rect(c, 22, -13, 36, 26, grad(c, 33, -13, 37, 13, col, '#ffffff19', '#020709'), ink, 1, 12)
          rect(c, 22, -13, 36, 26, col, null, 0, 12)
          c.save()
          c.beginPath()
          c.roundRect(22, -13, 36, 26, 12)
          c.clip()
          rect(c, 21, -14, 39, 30, grad(c, 37, -14, 37, 13, '#ffffff6c', '#ffffff05', '#00000085'))
          for (let j = 0; j < 26; j++)
            for (let f of [-1, 1]) line(c, 4 + j * 2.7, -16, 4 + j * 2.7 + f * 12, 16, '#03071162', 0.52)
          c.restore()
          path(c, 'M29 -10H45Q51 -10 53 -7', null, '#fffbef5a', 0.84)
        },
        angle,
      )
      oval(c, 38, h, 5, 5, '#18232b', '#9d9688', 1.3)
    },
    0,
    s,
  )
}
const ink = '#13181c'
function desk(c) {
  let r = rand(1481)
  c.save()
  c.shadowColor = '#020b16'
  c.shadowBlur = 28
  c.shadowOffsetY = 11
  rect(
    c,
    371,
    447,
    258,
    216,
    grad(c, 355, 447, 605, 654, '#ccae7a', '#54402e', '#ab8a5a'),
    '#1c1716',
    2,
    39,
  )
  c.restore()
  rect(c, 377, 453, 246, 198, grad(c, 0, 453, 0, 651, '#48413a', '#271f20', '#140f11'), '#151211', 2, 34)
  for (let i = 0; i < 9; i++) {
    let x = 387 + i * 25
    rect(
      c,
      x,
      466,
      25,
      165,
      grad(c, x, 470, x + 25, 470, '#130f14', '#ffffff06', '#eec99b08', '#08050a9f'),
      null,
      0,
      11,
    )
  }
  c.setLineDash([2, 3])
  rect(c, 383, 459, 234, 192, null, '#bfa6898a', 0.9, 28)
  c.setLineDash([])
  for (let i = 0; i < 5; i++) oval(c, 400 + i * 50, 521, 3, 3, '#181219', '#896a4e', 0.96)
  rect(c, 0, 614, 1000, 173, grad(c, 0, 648, 0, 785, '#613a26', '#2d1a14', '#100e12'))
  rect(c, 0, 614, 1000, 46, grad(c, 0, 613, 0, 661, '#764123', '#d09257', '#a35a32'))
  for (let i = 0; i < 360; i++) {
    let x = r() * 1000,
      y = 614 + 165 * r()
    line(c, x, y, x + r() * 264, y + 0.66 * r(), i % 2 ? '#28120828' : '#ffa45919', r() * 0.95)
  }
  for (let x of [221, 735])
    rect(c, x - 105, 614, 210, 45, grad(c, x - 105, 0, x + 105, 0, '#fff2bf00', '#fff2bf4a', '#fff2bf00'))
  for (let j = 0; j < 3; j++)
    line(c, 0, 659 + 4 * j, 1000, 659 + 4 * j, ['#f5c179', '#1e1211', '#a97045'][j], j === 0 ? 2 : 1)
  let colors = ['#292833', '#a93827', '#244462', '#27282b']
  for (let i = 0; i < 8; i++) {
    let d = i < 4 ? 1 : -1,
      j = i % 4,
      x = 500 - d * (419 - 78 * j)
    mic(
      c,
      x,
      638 + 5 * sin(i * 4),
      0.92 + 0.05 * sin(i),
      -95 - [13, 58, 19, 54][j] - (i > 3 ? 8 : 0),
      colors[(j + (i > 3 ? 1 : 0)) % 4],
      -0.18 - (j % 3) * 0.16,
      d,
    )
  }
  oval(c, 499, 648, 148, 10, '#2212088a')
  path(
    c,
    'M354 650L371 567H629L646 650Z',
    grad(c, 370, 570, 520, 661, '#fffcef', '#e4d5b4', '#fff9e2'),
    '#aa794c',
    3,
  )
  rect(c, 379, 576, 242, 61, null, '#915d39', 0.86)
  for (let x of [386, 614]) for (let y of [583, 630]) oval(c, x, y, 1.85, 1.85, '#ac8750')
  txt(c, '鹈鹕（本人）', 507, 608, 34, '#1c1413', song, 'center', 700)
  line(c, 356, 650, 643, 650, '#ffde91', 2)
}
function seat(c, t) {
  layer(c, '21-booth', booth)
  if (t >= 10 && t < 11) {
    let x = -220 + 1470 * (t - 10)
    oval(c, x, 583, 94, 5, '#030c17aa')
    rider(c, x, 574, 0.56, t, {
      lw: 3.1,
      shadow: '#03050777',
      bike: '#d53c22',
      detail(z) {
        path(
          z,
          'M-3 -208Q-38 -223 -95 -218L-80 -208L-91 -202Q-46 -210 -4 -200L23 -205L21 -212Z',
          '#d74323',
          '#8a311c',
          1.4,
        )
      },
    })
  }
  layer(c, '21-desk', desk, 0, 1000, 415)
  grain(c, 0.041)
  vignette(c, 0.35)
}
function wall(c) {
  rect(c, -35, 137, 1070, 728, grad(c, 0, 210, 0, 780, '#151817', '#4b4135', '#1c1b1a'))
  for (let i = 0; i < 12; i++) {
    let x = 94 * i - 18
    line(c, x, 224, x, 774, '#0a09092a', 0.84)
    line(c, x + 1.25, 224, x + 1.25, 774, '#fff5d50b', 0.86)
  }
  for (let y of [244, 247, 261, 663, 666, 672])
    line(c, 0, y, 1000, y, y % 2 ? '#c3925570' : '#0c0909aa', 1.35)
  for (let i = 0; i < 7; i++) {
    let x = 113 + 129 * i
    let lamp = c.createRadialGradient(x, 324, 4, x, 381, 161)
    lamp.addColorStop(0, '#ffdead66')
    lamp.addColorStop(1, '#ffdc9b00')
    rect(c, x - 161, 219, 322, 388, lamp)
    rect(c, x - 14, 247, 28, 11, '#141715', brass, 0.6, 3)
    line(c, x - 9, 257, x + 9, 257, '#fff5cc', 2)
  }
  txt(c, '鹈　鹕　测　试', 500, 294, 19, '#f9e5bf', song, 'center', 600)
  for (let i of [-1, 1]) {
    line(c, 500 + i * 100, 295, 500 + i * 170, 295, brass, 0.65)
    oval(c, 500 + i * 96, 295, 1.33, 1.33, brass)
  }
  txt(c, 'T H E   P E L I C A N   T E S T', 500, 316, 8.7, '#e9c388', 'Georgia', 'center')
  grain(c, 0.04)
}
export function draw(c, { t }, tiles) {
  back(c, '#1a1918')
  const z = S(2.95, 7.25, t),
    pull = 1 - S(0, 1.58, t)
  // Interpolate the target on screen, then solve for the camera centre.
  const k = 1 + (1 / 0.118 - 1) * (z + pull),
    target = pull > 0 ? 758 : 887
  let X = target - ((target - 500) * (1 - z - pull)) / k,
    Y = 574 - (74 * (1 - z - pull)) / k
  group(c, 500, 500, k, () => {
    c.translate(-X, -Y)
    layer(c, '21-wall', wall)
    for (let j = 0; j < 21; j++) {
      const x = 113 + 129 * (j % 7),
        y = 382 + 96 * Math.floor(j / 7)
      if (Math.abs(x - X) > 502 / k + 65 || Math.abs(y - Y) > 283 / k + 42) continue
      rect(c, x - 63, y - 36, 127, 81, '#00000068')
      rect(
        c,
        x - 62.7,
        y - 37.5,
        125.4,
        75,
        grad(c, x - 62, y - 38, x + 61, y + 34, '#96744f', '#fae1ae', '#382211', '#c8985d', '#624328'),
        '#140d09',
        1,
      )
      rect(c, x - 61.25, y - 36.1, 122.5, 72.2, '#221910', '#503619', 0.68)
      rect(c, x - 60, y - 34.18, 120, 68.36, null, '#d8c5a1', 0.54)
      c.save()
      c.beginPath()
      c.rect(x - 59, y - 33.1875, 118, 66.375)
      c.clip()
      if (j < 20) c.drawImage(tiles[j], x - 59, y - 33.1875, 118, 66.375)
      else
        group(c, x, y, 0.118, () => {
          c.translate(-500, -500)
          seat(c, t)
        })
      c.restore()
    }
  })
  for (let [j, v] of [4, 5, 5.5, 6.5, 7].entries()) {
    if (t < v || t > v + 0.38) continue
    let x = j % 2 ? 960 : 33
    const flare = c.createRadialGradient(x, 612, 0, x, 612, 910)
    flare.addColorStop(0, '#ffffff')
    flare.addColorStop(0.3, '#f0fcffbb')
    flare.addColorStop(1, '#adcfff33')
    alpha(c, Math.exp(-17 * (t - v)), () => back(c, flare))
  }
  const cap = (s, a) =>
    alpha(c, a, () => {
      c.shadowBlur = 8
      c.shadowColor = 'black'
      txt(c, s, 500, 709, 24, '#fff8e5', song, 'center', 600)
    })
  cap('截至目前，人类共提交了 20 份答卷。', S(0.91, 1.42, t) * S(3.65, 3.02, t))
  cap('鹈鹕本人对此尚未发表评论。', S(7.32, 7.62, t) * S(10.14, 9.89, t))
}

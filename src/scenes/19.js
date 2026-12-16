import {
  grad,
  rect,
  oval,
  line,
  poly,
  path,
  txt,
  group,
  alpha,
  TAU,
  sin,
  cos,
  back,
  rand,
  layer,
  S,
  clamp,
  sans,
  mono,
  grain,
  vignette,
} from '../kit/index.js'
import { rider } from '../rig/bird.js'
function coast(c) {
  let r = rand(565)
  rect(c, 0, 210, 1400, 580, grad(c, 0, 218, 0, 678, '#086caf', '#54c8dd', '#ffd896', '#ffc0ab'))
  oval(c, 537, 456, 56, 56, '#fff8cf')
  for (let j = 0; j < 35; j++) {
    let x = r() * 1150,
      y = 320 + r() * 120
    for (let i = 0; i < 8; i++) oval(c, x + r() * 80, y - r() * 11, r() * 44, r() * 11, '#fff3da50')
  }
  for (let j = 0; j < 3; j++)
    poly(
      c,
      [
        ...Array.from({ length: 90 }, (_, i) => [
          i * 15,
          463 + j * 19 - 55 * sin(i * 0.17) ** 8 - r() * 6,
        ]),
        [1380, 550],
        [0, 550],
      ],
      ['#b69dad', '#8686a7', '#456788'][j],
    )
  rect(c, 0, 502, 1350, 134, grad(c, 0, 490, 0, 625, '#ffe5a4', '#40abbd', '#08617d'))
  for (let i = 0; i < 960; i++) {
    let x = r() * 1300,
      y = 502 + r() * 119
    line(c, x, y, x + r() * 31, y, Math.abs(x - 518) < r() * 75 ? '#fff9cecc' : '#a9ffff70', r() * 2)
  }
}
function like(c, x, y, k, col) {
  group(c, x, y, k, () => path(c, 'M0 10 C-27 -2 -11 -20 0 -9 C11 -20 27 -2 0 10Z', col))
}
export function draw(c, { t, x, y, q }) {
  back(c, '#030305')
  let u = S(-0.05, 0.57, t) * S(6.08, 5.6, t),
    w = 1000 - 683.59375 * u,
    left = 500 - w * 0.5
  c.save()
  c.beginPath()
  c.rect(left, 218.75, w, 562.5)
  c.clip()
  layer(c, 'short-coast', coast, -t * 18, 1300)
  rect(c, 0, 605, 1000, 179, grad(c, 0, 605, 0, 785, '#d6815a', '#faaf79', '#835361'))
  for (let j = 0; j < 12; j++) {
    let X = j * 118 - ((t * 135 + 130) % 118)
    line(c, X, 551, X, 617, '#173949', 7)
    line(c, X, 566, X + 118, 566, '#263e4d', 2)
    line(c, X, 585, X + 118, 585, '#263e4d', 2)
    line(c, X, 625, X - 64, 647, '#753b3e3a', 7)
  }
  line(c, 0, 551, 1000, 551, '#243445', 6)
  line(c, 0, 549, 1000, 549, '#fff4bf', 2)
  rect(c, 0, 662, 1000, 2, '#e4b685')
  for (let j = 0; j < 17; j++) rect(c, j * 95 - ((199 * t + 100) % 95), 677, 59, 4, '#ffe2b4')
  rider(c, 500 + (x - 500) * (1 - 0.67 * u) - u * 12, 660 - 24 * u, 0.95 - 0.355 * u, q, {
    shadow: '#61323c99',
    body: '#fff9e5',
    shade: '#c4a2a1',
    bike: '#e64229',
    sac: '#ff6b42',
    ink: '#291e36',
    lw: 3.8,
    behind(z, m) {
      path(
        z,
        'M-5 -222 Q-49 -226 -65 ' +
          (-218 + 7 * sin(t * 9)) +
          ' T-146 -230 L-131 -208 Q-79 -221 -59 -201 T12 -213Z',
        '#ec493f',
        '#572634',
        2,
      )
    },
    face(z) {
      path(z, 'M6 -267 Q20 -302 52 -281 L65 -268 L42 -272 L15 -261Z', '#f84532', '#281525', 2)
      path(z, 'M32 -265L59 -262L54 -249L40 -249Z', '#151d36', '#faf1c8', 2)
      line(z, 41, -263, 36, -253, 'white', 2)
    },
  })
  grain(c, 0.045)
  alpha(c, u, () => {
    rect(c, 340, 218, 320, 160, grad(c, 0, 218, 0, 354, '#050d2baf', '#050d2b00'))
    rect(c, 340, 594, 320, 190, grad(c, 0, 595, 0, 765, '#08081700', '#080817cf'))
    line(c, 354, 757, 646, 757, '#fff6', 2.2)
    line(c, 354, 757, 354 + 292 * clamp(t / 6), 757, '#fff', 2.2)
    txt(c, '涟 漪', 361, 246, 15, 'white', sans, 'left', 700)
    txt(c, '同城     发现    关注', 497, 246, 12, 'white', sans, 'center')
    line(c, 485, 259, 507, 259, '#fff', 1.7)
    oval(c, 628, 244, 6, 6, null, 'white', 1.8)
    line(c, 632, 249, 638, 255, 'white', 1.8)
    txt(c, '竖屏短视频', 362, 291, 24, 'white', sans, 'left', 700)
    txt(c, 'VERTICAL VIDEO   /   2020s', 363, 318, 14, '#fff', 'Consolas')
    oval(c, 630, 481, 15, 15, '#ffc153', '#fff', 2)
    txt(c, '行', 630, 481, 16, '#111', sans, 'center', 700)
    like(c, 630, 526, 1.02, t > 2 ? '#fc4256' : 'white')
    txt(
      c,
      t < 2 ? '999' : (1 + clamp((t - 2) * 0.32)).toFixed(1) + '万',
      630,
      548,
      10,
      'white',
      sans,
      'center',
    )
    path(c, 'M620 574 Q618 564 630 564 Q642 564 641 574 Q641 580 630 582 L620 586 L623 580Z', 'white')
    for (let j = 0; j < 3; j++) oval(c, 626 + j * 4.4, 573, 1, 1, '#374667')
    txt(c, '203', 630, 597, 10, '#fff', sans, 'center')
    path(c, 'M619 634 Q617 619 631 618 V611 L643 623 L631 634 V627 Q625 626 619 634Z', '#fff')
    for (let i = 0; i < 24; i++) {
      let age = t - 1.7 - i * 0.17
      if (age < 0 || age > 1.42) continue
      alpha(c, S(1.42, 1, age), () =>
        like(
          c,
          622 - age * 34 + 14 * sin(age * 6 + i * 9),
          521 - 98 * age,
          age * 0.5 + 0.33,
          ['#ff3456', '#ffd435', '#fff', '#ff78a4'][i % 4],
        ),
      )
    }
    let messages = [
      ' 这车有链接吗？',
      ' 已经骑了六千年了',
      ' 车铃是原声吗',
      ' 本人怎么不回评论',
      ' 刚从宋朝那条过来',
      ' 骑手已读。',
    ]
    messages.forEach((s, i) => {
      let a = t - i * 0.74 - 0.4
      if (a >= 0 && a < 2)
        alpha(c, S(0, 0.15, a) * S(2, 1.48, a), () => {
          let y = 696 - a * 32
          rect(c, 358, y - 10, 14 + (s.length - 1) * 11, 21, '#21173199', null, 0, 10)
          txt(c, s, 362, y, 11, '#fff')
        })
    })
    txt(c, '@ 海岸骑行观察员', 362, 720, 14, 'white', sans, 'left', 700)
    txt(c, '#一直往前骑   #本人经过', 362, 741, 11, 'white')
    oval(c, 629, 715, 17, 17, '#152032', '#fff6', 2)
    group(
      c,
      629,
      715,
      1,
      () => {
        oval(c, 0, 0, 8, 8, '#ffb295')
        oval(c, 0, -5, 2, 2, '#302136')
      },
      t * 3,
    )
  })
  c.restore()
}

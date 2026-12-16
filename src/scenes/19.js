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
  const g = c.createRadialGradient(542, 397, 25, 542, 397, 133)
  g.addColorStop(0, '#fffacaba')
  g.addColorStop(1, '#ffd29700')
  rect(c, 0, 218, 1320, 400, g)
  oval(c, 542, 407, 46, 46, '#fffee3')
  for (let j = 0; j < 40; j++) {
    let x = r() * 1200,
      y = 280 + r() * 162
    for (let i = 0; i < 10; i++) {
      let h = r() * 17 + 2,
        a = x + i * 8
      oval(
        c,
        a,
        y - h * 0.55,
        h * 1.6,
        h,
        grad(c, 0, y - h * 1.55, 0, y + 1, '#fffdf1cd', '#ffe5c56e', '#f4989c40'),
      )
    }
    line(c, x - 26, y + 6, x + 103, y + 6, '#fffbe5a4', 1)
  }
  for (let j = 0; j < 3; j++) {
    let y = 451 + j * 17
    let pts = Array.from({ length: 231 }, (_, i) => [
      i * 6,
      y - 58 * (0.5 + 0.5 * sin(0.039 * i * 6 + 0.88 * j)) ** 2 - r() * 5 + 16 * cos(i * 0.17 + j),
    ])
    poly(
      c,
      [...pts, [1380, 550], [0, 550]],
      grad(c, 0, 397, 0, 512, ['#f2b395', '#b78dac', '#354275'][j], ['#f8ccc4', '#a8aed2', '#417993'][j]),
    )
    for (let [x, y] of pts) {
      if (r() < 0.25) continue
      let h = r() * 10 + 0.5
      let clr = ['#d38f92', '#957697', '#305878'][j]
      oval(c, x, y + h * 0.6, r() * 5 + 3, 3 + h, clr)
      for (let i = 0; i < 4; i++)
        oval(c, x + 4 * i, y + 5 + r() * 32, 3 + r() * 6, 3 + r() * 5, clr + '82')
      if (j === 2 && y > 450) {
        rect(c, x, y - 4, 7, 6, '#ffd7ad')
        path(c, 'M' + (x - 1) + ' ' + (y - 4) + 'l5 -4 5 4Z', '#cb6853')
        rect(c, x + 2, y - 3, 2, 4, '#4e334f')
      }
    }
  }
  rect(c, 0, 498, 1350, 138, grad(c, 0, 498, 0, 606, '#ffcb8a', '#41b5c2', '#03627d'))
  for (let i = 0; i < 2610; i++) {
    let x = r() * 1300,
      y = 498 + r() * 105
    line(
      c,
      x,
      y,
      x + r() * 25,
      y,
      Math.abs(x - 542) < r() * (24 + (y - 498) / 2) ? '#fff9ceea' : '#a9ffff70',
      r() * 1.6,
    )
  }
  // Harbour light with a striped masonry tower.
  for (let x of [424, 689, 900]) {
    group(c, x, 501, 0.9, () => {
      path(c, 'M-29 0L-11 -8L-5 -6L14 -10L29 0', '#173959')
      path(c, 'M-10 -5 L-5 -51H6L10 -5Z', '#fff1d6')
      path(c, 'M-7 -40H7L8 -30H-8Z M-9 -18H9L10 -9H-10Z', '#e75638')
      rect(c, -5, -59, 10, 8, '#ffd16a', '#39354b', 1.3)
      path(c, 'M-9 -59L0 -67L10 -59Z', '#aa4238')
      line(c, -10, -50, 10, -50, '#263b4a', 2.4)
      path(c, 'M0 -50H6L10 -6H0Z', '#2a386955')
    })
  }
}
function harbor(c, t) {
  for (let i = 0; i < 5; i++) {
    let x = 407 + i * 87 - 26 * t,
      y = 521 + sin(i * 9 + 4 * t) * 1.6 + (i % 2) * 9
    group(
      c,
      x,
      y,
      0.66 + 0.18 * (i % 2),
      () => {
        path(c, 'M-15 -6L20 -6L13 0H-10Z', '#182f4a')
        path(c, 'M-2 -35L-2 -8L-17 -8Z', '#fffbe1')
        path(c, 'M1 -31L16 -10L2 -9Z', i % 2 ? '#ff6452' : '#ffe6ba')
        path(c, 'M-2 -38V-5 M-24 2H17 M-29 5H8', null, '#fff6d7', 1.1)
        for (let j = 0; j < 8; j++)
          line(c, -7 + sin(5 * t + j) * 6, 4 + j * 2, 8 - j, 4 + j * 2, '#ffdfb680', 1)
      },
      sin(i + t * 3) * 0.045,
    )
  }
  for (let i = 0; i < 4; i++)
    group(c, 615 - 51 * t + i * 20, 384 + 14 * sin(i + 1.2 * t) - 11 * i, 0.77, () => {
      let v = 7 * sin(t * 5 + i) - 5
      path(c, 'M-11 ' + v + 'Q-5 -6 0 0 Q5 -5 12 ' + v, null, '#304167', 1.7)
    })
  for (let j = 0; j < 52; j++) {
    let y = 502 + j * 1.91,
      x = 542 - t * 18 + (j * 0.71 + 0.5) * sin(j * 87)
    line(c, x, y, x + sin(t * 6 + j * 24) * 10 + 13, y, '#fffbdca3', 1.2)
  }
}
function like(c, x, y, k, col) {
  group(c, x, y, k, () => path(c, 'M0 10 C-27 -2 -11 -20 0 -9 C11 -20 27 -2 0 10Z', col))
}
export function draw(c, { t, x, y, q }) {
  back(c, '#030305')
  let u = S(0, 0.57, t) * S(6, 5.6, t),
    w = 1000 - 683.59375 * u,
    left = 500 - w * 0.5
  c.save()
  c.beginPath()
  c.rect(left, 218.75, w, 562.5)
  c.clip()
  layer(c, 'short-coast', coast, -Math.max(0, t) * 18, 1300)
  harbor(c, t)
  rect(c, 0, 605, 1000, 179, grad(c, 0, 605, 0, 785, '#d6815a', '#faaf79', '#835361'))
  for (let j = 0; j < 32; j++) {
    let x = ((j * 46 - 193 * t + 1840) % 1472) - 248
    line(c, x, 607, x - 124, 783, '#55263546', 1.25)
    line(c, x + 1.3, 607, x - 122.7, 783, '#ffefa065', 1)
    for (let i = 0; i < 5; i++) {
      let y = 610 + ((i * 44 + j * j) % 175)
      line(c, x + 14 - 0.7 * (y - 607), y, x + 18 - 0.7 * (y - 607), y, '#ffc28391', 1.1)
    }
  }
  for (let j = 0; j < 12; j++) {
    let X = j * 118 - ((t * 135 + 130) % 118)
    line(c, X, 551, X, 617, '#173949', 7)
    line(c, X, 566, X + 118, 566, '#263e4d', 2)
    line(c, X, 585, X + 118, 585, '#263e4d', 2)
    line(c, X, 625, X - 64, 647, '#753b3e3a', 7)
  }
  for (let i = 0; i < 9; i++) {
    let x = 250 + i * 100 - t * 114
    group(c, x, 608, 0.8, () => {
      for (let j = 0; j < 13; j++)
        group(
          c,
          0,
          0,
          0.6 + (j % 4) * 0.18,
          () => {
            path(c, 'M0 0Q-23 -25 -10 -56 Q7 -38 0 0', ['#246b62', '#195961', '#378675'][j % 3])
            line(c, 0, 0, -8, -46, '#8db568', 0.75)
            if (j % 3 === 0) oval(c, -10, -52, 5, 5, j % 2 ? '#ff8a52' : '#fff17b')
          },
          sin(3 * j) * 1.48 + 0.05 * sin(i + j + t * 4),
        )
    })
  }
  line(c, 0, 551, 1000, 551, '#243445', 6)
  line(c, 0, 549, 1000, 549, '#fff4bf', 2)
  rect(c, 0, 662, 1000, 2, '#e4b685')
  for (let j = 0; j < 17; j++) rect(c, j * 95 - ((199 * t + 100) % 95), 677, 59, 4, '#ffe2b4')
  rider(c, 500 + (x - 500) * (1 - 0.775 * u) - u * 18, 660 - 24 * u, 0.95 - 0.355 * u, q, {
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
    eyeStyle: false,
    headShift: 0,
    face(z) {
      path(
        z,
        'M-7 -265 Q-5 -299 25 -301 Q46 -301 51 -280 L69 -275L71 -268L47 -274Q15 -274 -7 -265',
        '#f44738',
        '#271629',
        2,
      )
      path(z, 'M24 -300 Q38 -295 36 -274M-6 -270Q23 -282 50 -278', null, '#ffb858', 2)
      oval(z, 17, -299, 3, 2, '#961d31')
      path(z, 'M2 -267L58 -266L54 -248Q34 -242 27 -261L2 -264Z', '#151d36', '#fff1b8', 2)
      line(z, 43, -263, 37, -254, '#62d5ed', 2.6)
      line(z, 49, -263, 44, -255, '#62d5ed', 1.4)
    },
  })
  grain(c, 0.045)
  alpha(c, u, () => {
    rect(c, 340, 218, 320, 160, grad(c, 0, 218, 0, 354, '#050d2baf', '#050d2b00'))
    rect(c, 340, 594, 320, 190, grad(c, 0, 595, 0, 765, '#08081700', '#080817cf'))

    txt(c, '涟 漪', 361, 246, 15, 'white', sans, 'left', 700)
    txt(c, '同城     发现    关注', 497, 246, 12, 'white', sans, 'center')
    line(c, 485, 259, 507, 259, '#fff', 1.7)
    oval(c, 628, 244, 6, 6, null, 'white', 1.8)
    line(c, 632, 249, 638, 255, 'white', 1.8)
    txt(c, '竖屏短视频', 362, 291, 24, 'white', sans, 'left', 700)
    txt(c, 'VERTICAL VIDEO   /   2020s', 363, 318, 14, '#fff', 'Consolas')
    c.save()
    c.translate(2, -19)
    oval(c, 630, 481, 15, 15, '#ffc153', '#fff', 2)
    path(c, 'M618 485Q627 491 626 476 Q630 465 635 475L643 479L632 478Q640 495 618 485', '#27314f')
    oval(c, 631, 474, 1, 1, 'white')
    oval(c, 630, 496, 5, 5, '#ea384e')
    path(c, 'M627 496H633M630 493V499', null, 'white', 1.3)
    c.restore()
    like(c, 630, 526, 1.02, t > 2 ? '#fc4256' : 'white')
    txt(
      c,
      t < 2 ? '9999' : (1 + clamp((t - 2) * 0.32)).toFixed(1) + '万',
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
          630 - age * 10 + 11 * sin(age * 6 + i * 9),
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
  alpha(c, S(0, 0.5, t) * S(6.22, 6, t), () => {
    line(c, 354, 757, 646, 757, '#fff6', 1.9)
    let end = 354 + 292 * clamp(t / 6)
    line(c, 354, 757, end, 757, 'white', 2.35)
    oval(c, end, 757, 2.2, 2.2, '#fff')
  })
  c.restore()
}

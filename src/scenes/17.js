import {
  S,
  sin,
  cos,
  TAU,
  group,
  clamp,
  rand,
  rect,
  line,
  poly,
  oval,
  path,
  grad,
  grain,
  canvas,
  txt,
  alpha,
  sans,
  mono,
  layer,
} from '../kit/index.js'
import { rider } from '../rig/bird.js'
const navy = '#244773',
  sky = '#579cda',
  blue = '#2d6baf',
  pale = '#c7e7fb',
  white = '#ffffff',
  orange = '#fda435'
function bubble(c, x, y, k, p) {
  let g = c.createRadialGradient(x - k * 0.34, y - k * 0.6, 0, x, y, k)
  g.addColorStop(0, white)
  g.addColorStop(0.48, p)
  g.addColorStop(1, navy)
  oval(c, x, y, k, k, g, '#ffffffa8', 1)
  oval(c, x - 0.1 * k, y - 0.48 * k, k * 0.53, k * 0.28, '#ffffff70')
}
function mail(c, x, y, k, a = 0) {
  group(
    c,
    x,
    y,
    k,
    () => {
      rect(c, -14, -9, 28, 18, '#ffdc76', '#864824', 1.4, 2)
      path(c, 'M-13 -8 L-2 2Q0 4 2 2L13 -8Z', '#fff5c9', '#864824', 1)
      path(c, 'M-13 7L-6 0M13 7L6 0', null, '#b56b32', 1)
    },
    a,
  )
}
function wallpaper(c) {
  rect(c, 0, 217, 1000, 567, grad(c, 0, 220, 440, 782, '#164475', '#2e78ae', '#62cbc9', '#046d89'))
  for (let j = 0; j < 12; j++) {
    path(
      c,
      'M-50 ' + (244 + j * 12) + 'Q175 778 500 ' + (640 + j * 11) + 'T1060 408',
      null,
      '#c8f6ff4d',
      1.1,
    )
  }
  for (let j = 0; j < 19; j++) {
    let x = 500 + 502 * sin(j * 2.3),
      y = 500 + 219 * cos(j * 2.182)
    oval(c, x, y, 7 + j * 1.4, 7 + j * 1.4, '#ffffff0a', '#ffffff44', 1.5)
  }
  rect(c, 0, 751, 1000, 33, grad(c, 0, 750, 0, 784, '#436795', '#1a4168', '#143354'), '#96d8f0', 1.3)
  for (let j = 0; j < 3; j++) {
    let x = 14 + j * 124
    rect(c, x, 754, 118, 24, j === 1 ? '#496f9d' : '#1c3855', sky, 1, 4)
    if (j === 1) mail(c, x + 17, 766, 0.72)
    else bubble(c, x + 17, 766, 7.3, j ? '#9cd755' : '#eb8290')
    txt(c, ['我的相册', '小浪花', '海边日记'][j], x + 35, 766, 12, white)
  }
  txt(c, '20:06', 968, 767, 13, white, mono, 'right')
  bubble(c, 908, 767, 6.7, '#09d0bb')
  grain(c, 0.026)
}
function avatar(c, x, y, k, bird, t) {
  group(c, x, y, k, () => {
    rect(c, 0, 0, 100, 100, white, '#7cadd4', 1.8, 7)
    rect(
      c,
      4,
      4,
      92,
      92,
      grad(c, 10, 4, 30, 96, bird ? '#80c1ee' : '#ffe99d', bird ? '#ecf7ff' : '#f5a98c'),
      null,
      0,
      6,
    )
    c.save()
    c.beginPath()
    c.roundRect(4, 4, 92, 92, 6)
    c.clip()
    const d = t >= 3.5 ? t - 3.5 : t - 2.5
    const shock = d >= 0 ? S(0.61, 0, d) : 0
    if (bird) {
      for (let j = 0; j < 5; j++) {
        let v = 1 + 10 * j
        path(c, 'M' + v + ' 94Q56 51 107 ' + (61 + 3 * j), null, '#ffffff91', 1.4)
      }
      c.translate(0, -4 * shock)
      c.translate(45, 82)
      c.rotate(0.13 * shock * cos(t * 22))
      c.translate(-45, -82)
      path(c, 'M9 106Q8 57 28 55Q13 9 48 13Q73 11 68 52Q44 54 60 106Z', white, navy, 2.5)
      path(c, 'M12 92Q11 61 29 56Q18 24 37 18Q24 27 36 56Q24 79 19 103Z', '#c4d8ec')
      path(c, 'M46 37Q60 34 92 51Q62 82 47 59Z', '#ff9454', navy, 2.5)
      line(c, 48, 44, 90, 51, navy, 2)
      if (shock > 0.43) {
        path(c, 'M35 30L44 34L35 38', null, navy, 3.8)
        for (let j = 0; j < 3; j++)
          line(c, 68 + j * 4, 29 - j * 2, 71 + j * 8, 14 + j * 3, '#f26839', 2.1)
      } else {
        oval(c, 39, 34, 8, 8, white, navy, 1.8)
        oval(c, 36, 35, 4.6, 4.9, navy)
        oval(c, 38, 33, 1.5, 1.5, white)
      }
      path(c, 'M20 58Q38 68 54 58L58 70Q32 79 20 58', '#e0525b', navy, 1.6)
    } else {
      for (let j = 0; j < 6; j++) oval(c, 21 + 12 * j, 38 + 13 * sin(j + t), 4, 4, '#fff7')
      bubble(c, 50, 47 - 6 * shock, 32, '#a7ebf7')
      mail(c, 50, 57 - 15 * shock, 1.94, -0.12 + 0.3 * shock * cos(d * 18))
    }
    c.restore()
    bubble(c, 89, 88, 9, bird ? '#87da42' : orange)
  })
}
function button(c, x, y, w, title, active = false) {
  rect(
    c,
    x,
    y,
    w,
    25,
    grad(c, 0, y, 0, y + 25, '#ffffff', active ? '#ffe4ad' : '#def2ff', active ? '#f6bc71' : '#adcef3'),
    active ? '#c7813c' : '#759fcb',
    1.1,
    4,
  )
  txt(c, title, x + w / 2, y + 12.5, 12.6, navy, sans, 'center')
}
function frame(c) {
  rect(
    c,
    136,
    261,
    728,
    474,
    grad(c, 0, 260, 0, 733, '#f7fdff', '#b9d7f6', '#749fce', '#c0e0fb'),
    navy,
    2,
    13,
  )
  rect(c, 139, 264, 722, 466, null, white, 1.2, 10)
  rect(c, 141, 266, 718, 57, grad(c, 0, 265, 0, 324, '#93ddff', '#62a7e8', '#4883c7'), '#3e7cbe', 1, 9)
  rect(c, 143, 268, 714, 25, grad(c, 0, 267, 0, 293, '#ffffff91', '#d4fcff0f'), null, 0, 8)
  mail(c, 319, 295, 1.44, -0.17)
  txt(c, '小浪花  ·  海湾信使', 353, 294, 18, navy, sans, 'left', 700)
  for (let j = 0; j < 3; j++) {
    let x = 757 + j * 33
    rect(c, x, 273, 28, 22, grad(c, 0, 274, 0, 295, '#fff', j < 2 ? '#79a4e4' : '#ee6d55'), navy, 1.1, 5)
    if (j === 0) line(c, x + 8, 289, x + 20, 289, navy, 2)
    if (j === 1) rect(c, x + 8, 279, 12, 10, null, navy, 1.8)
    if (j === 2) {
      line(c, x + 9, 279, x + 19, 289, navy, 2)
      line(c, x + 19, 279, x + 9, 289, navy, 2)
    }
  }
  rect(c, 147, 330, 536, 336, '#fbfdff', '#769bca', 1.2, 5)
  rect(c, 690, 330, 163, 393, '#e9f6ff', '#769bca', 1.2, 6)
  // A stamped envelope in the identity strip.
  for (let j = 0; j < 4; j++)
    path(c, 'M151 ' + (280 + j * 4) + ' q17 -5 34 0 t34 0 t34 0', null, '#3056aa42', 1)
  txt(c, '小浪花', 771, 469, 15, navy, sans, 'center', 700)

  line(c, 703, 508, 839, 508, '#bdd9eb', 1.1)

  txt(c, '卷一编者', 771, 649, 15, navy, sans, 'center', 700)

  button(c, 718, 688, 106, '聊天记录')
  txt(c, '小浪花   20:06:03', 163, 348, 13, blue)
  rect(c, 161, 364, 503, 267, '#dff1fc', '#accfed', 1.2, 9)
  path(c, 'M176 365L176 357L190 365', '#dff1fc', '#accfed', 1.1)
  rect(c, 169, 371, 487, 253, white, '#a4c6e5', 1.2, 4)
  for (let j = 0; j < 3; j++) {
    let X = 165 + 86 * j
    bubble(c, X, 682, 9, [orange, '#58bdda', '#aadc44'][j])
    txt(c, ['表情', '传文件', '抖一抖'][j], X + 15, 682, 12, navy)
  }
  rect(c, 147, 695, 419, 28, white, '#85a5c1', 1, 4)
  button(c, 574, 696, 109, '发 送', true)
}
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
let gif, z
function windmill(c, x, y, k, t) {
  group(c, x, y, k, () => {
    path(c, 'M-5 0L-3 -28H4L6 0Z', '#fffdeb', '#4784ae', 0.95)
    path(c, 'M-5 -26L0 -33L6 -26Z', '#f86665', navy, 0.8)
    rect(c, -1, -7, 3, 7, '#618faa')
    for (let j = 0; j < 4; j++)
      group(
        c,
        0,
        -23,
        1,
        () => {
          path(c, 'M0 0L-3 -14L1 -15L2 -4Z', '#ffdb72', navy, 0.64)
        },
        t * 1.5 + (j * TAU) / 4,
      )
    oval(c, 0, -23, 2, 2, '#f73948', navy, 0.8)
  })
}
function flyingMail(c, X, Y, q, j) {
  group(
    c,
    X,
    Y,
    0.57,
    () => {
      for (let d of [-1, 1])
        group(
          c,
          10 * d,
          0,
          d,
          () => {
            path(c, 'M0 2Q8 2 14 -14Q1 -10 0 -6Z', white, blue, 1.2)
            line(c, 2, -3, 8, -8, sky, 1.2)
          },
          d * 0.53 * sin(q * 10 + j),
          1,
        )
      mail(c, 0, 0, 1)
    },
    0.22 * sin(q * 3 + j),
  )
}
let gifTime
function updatePostcard(q) {
  if (q === gifTime) return
  if (!gif) {
    gif = canvas(240, 124)
    z = gif.getContext('2d', { willReadFrequently: true })
    z.lineJoin = z.lineCap = 'round'
  }
  rect(z, 0, 0, 240, 124, grad(z, 0, 0, 0, 124, '#78cbff', '#dbf8ff', '#fcf7ca'))
  let surprise = (q >= 2.5 && q < 2.88) || (q >= 3.5 && q < 3.88)
  for (let j = 0; j < 3; j++)
    oval(z, 192, 25, 18 - 4 * j, 18 - 4 * j, ['#fff6c191', '#fff0a6', '#ffda52'][j])
  for (let j = 0; j < 6; j++) {
    let x = ((j * 69 - 8 * q + 344) % 344) - 45,
      y = 9 + (j % 3) * 9
    oval(z, x, y, 16, 5, white)
    oval(z, x + 11, y - 4, 11, 6, white)
    oval(z, x + 19, y, 13, 6, white)
  }
  for (let j = 0; j < 5; j++) {
    let X = ((j * 77 - q * 24 + 370) % 370) - 44
    oval(
      z,
      X,
      106,
      68,
      40 + (j % 2) * 12,
      grad(z, 0, 48, 0, 106, j % 2 ? '#98bf59' : '#b2e06b', j % 2 ? '#4da353' : '#8dc254'),
    )
    if (j === 0 || j === 2 || j === 4) windmill(z, X, 70, 0.76, q)
    for (let m = 0; m < 3; m++) {
      let x = X - 28 + m * 22
      rect(z, x - 1, 77, 2, 18, '#9f8363')
      oval(z, x, 77, 7, 11, j % 2 ? '#3d9d69' : '#68be52')
      oval(z, x + 1, 74, 4, 8, '#9eda55')
    }
    for (let i = 0; i < 5; i++) oval(z, X - 20 + i * 9, 87 + 7 * sin(i), 2, 2, i % 2 ? white : '#f38c8b')
  }
  for (let j = 0; j < 3; j++) {
    let X = ((j * 97 - q * 21 + 324) % 324) - 24
    let room = S(51, 98, Math.abs(X - 123))
    flyingMail(z, X, 10 + room * (12 + 6 * sin(j + q * 4)), q, j)
  }
  for (let j = 0; j < 14; j++) {
    let x = j * 22 - ((q * 47) % 22)
    line(z, x, 92, x + 24, 92, white, 2)
    line(z, x, 97, x + 24, 97, white, 2)
    rect(z, x, 89, 3, 13, white)
    oval(z, x + 1.5, 88, 2, 2, white)
    oval(z, x + 8, 102, 12, 3.5, '#83bc35')
    oval(z, x + 7, 100, 1.75, 1.7, j % 2 ? '#ef6296' : '#fff7b7')
  }
  rect(z, 0, 105, 240, 21, '#f9dfb3', navy, 1)
  for (let j = 0; j < 12; j++) rect(z, j * 25 - ((q * 62) % 25), 114, 12, 2, white)
  let x = 120 - 19 * sin((q * TAU) / 3)
  // On the second buzz the rider spits out an envelope which lands in the tray.
  let delivery = S(3.5, 4.26, q)
  if (q >= 3.5 && q < 4.37)
    flyingMail(z, x + 62 + delivery * 83, 34 - 12 * sin(delivery * 3.14) + delivery * 17, q, 4)
  rider(z, x, 104, 0.298, q, {
    headShift: 0,
    eyeStyle: false,
    nod: surprise ? -0.075 : 0,
    body: white,
    shade: '#a9cde9',
    ink: '#233558',
    beak: '#ffc64d',
    sac: '#fe7753',
    metal: '#fbc540',
    bike: '#e74264',
    lw: 4.9,
    spokes: 7,
    simple: true,
    shadow: '#90625077',
    behind(v) {
      path(
        v,
        'M-13 -221 Q-65 -225 -95 ' +
          (-236 + 10 * sin(q * TAU)) +
          ' L-122 -246L-110 -231L-125 -220L-41 -206L19 -210Z',
        '#ed426b',
        navy,
        4,
      )
    },
    face(v) {
      if (surprise) {
        path(v, 'M24 -266L38 -259L24 -253', null, navy, 5.8)
        for (let j = 0; j < 3; j++)
          line(v, 61 + 14 * j, -281 + j * 2, 70 + 19 * j, -303 + j * 6, '#ed426b', 5.8)
      } else {
        oval(v, 31, -259, 10, 11, white, navy, 3.2)
        oval(v, 34, -259, 5, 6, navy)
        oval(v, 36, -261, 1.8, 1.9, white)
      }
      path(v, 'M-5 -253 Q-3 -298 31 -289 Q50 -288 55 -269', null, navy, 8)
      oval(v, 1, -259, 11, 15, '#fd709f', navy, 4)
      path(v, 'M-5 -244Q-14 -199 9 -183', null, navy, 3)
    },
    detail(v) {
      path(v, 'M-92 -192L-38 -199L-32 -157L-89 -156Z', orange, navy, 3)
      mail(v, -62, -178, 1.65, -0.11)
    },
  })
  let img = z.getImageData(0, 0, 240, 124),
    data = img.data
  // Ordered 3-3-2 colour dithering at the actual 8 Hz GIF resolution.
  for (let j = 0; j < 124; j++)
    for (let i = 0; i < 240; i++) {
      let p = (240 * j + i) * 4,
        w = (bayer[(j % 4) * 4 + (i % 4)] + 0.5) / 16 - 0.5
      for (let a = 0; a < 3; a++) {
        let n = a === 2 ? 3 : 7
        data[p + a] = (Math.round((data[p + a] * n) / 255 + w * 0.83) * 255) / n
      }
    }
  z.putImageData(img, 0, 0)
  gifTime = q
}
function postcard(c, q) {
  updatePostcard(q)
  c.save()
  c.imageSmoothingEnabled = false
  c.drawImage(gif, 173, 374, 480, 248)
  c.restore()
}
function desktop(c, t, d) {
  let shake = d >= 0 ? S(0.67, 0.16, d) : 0
  for (let j = 0; j < 13; j++) {
    let X = j % 2 ? 56 + 36 * sin(j * 5 + t) : 932 + 38 * sin(j * 3 + t)
    let Y = 242 + ((j * 131 + 480 - 14 * t) % 477)
    oval(c, X, Y, 9 + j, 9 + j, '#71ecff0c', '#d9ffff44', 1.05)
    oval(c, X - 4, Y - 4 - j * 0.28, 3 + j * 0.12, 1.4, '#edffff80', null, 1, -0.48)
  }
  for (let j = 0; j < 3; j++) {
    let X = 69 + shake * 3 * sin(12 * t + j * 0.49),
      Y = 381 + j * 87 - shake * 8
    group(
      c,
      X,
      Y,
      1,
      () => {
        if (j === 0) {
          rect(c, -23, -14, 40, 32, '#ffc85a', navy, 1.2, 4)
          rect(c, -23, -18, 17, 12, '#ffc85a', navy, 1.1, 3)
          rect(c, -18, -10, 31, 18, white, sky, 0.8)
          path(c, 'M-20 16L-15 -5H23L17 16Z', '#ffdb84', navy, 1)
          txt(c, '美术史', 0, 5, 9, navy, sans, 'center')
        } else if (j === 1) {
          rect(c, -19, -21, 38, 39, white, '#214378', 1.2, 2)
          rect(c, -16, -18, 32, 29, '#70c3ff')
          oval(c, 5, -11, 5, 5, '#ffe684')
          path(c, 'M-16 11V1Q-12 -7 0 0T16 0V11Z', '#55b868')
        } else {
          rect(c, -15, -21, 30, 39, '#fffbe6', navy, 1.3, 2)
          for (let m = 0; m < 4; m++) line(c, -9, -12 + m * 6, 10, -12 + m * 6, sky, 0.95)
        }
      },
      -0.08 + 0.15 * j + 0.22 * shake * cos(t * 15),
    )
    txt(c, ['史料备份', '水鸟.gif', '读我.txt'][j], X + 1, Y + 33, 12, navy, sans, 'center', 600)
    txt(c, ['史料备份', '水鸟.gif', '读我.txt'][j], X, Y + 32, 12, white, sans, 'center', 600)
  }
}
function pulse(c, t, d) {
  if (d < 0 || d > 0.57) return
  let u = S(0, 0.56, d)
  for (let side of [-1, 1])
    alpha(c, 1 - u, () =>
      group(
        c,
        500 + side * (371 + u * 42),
        495,
        side,
        () => {
          for (let j = -1; j <= 1; j++)
            group(
              c,
              0,
              j * 42,
              1,
              () => {
                path(c, 'M0 0L29 -4L23 8Z', j ? '#eafaff' : '#ffda57', navy, 1.15)
              },
              j * 0.56,
            )
        },
        0,
        1,
      ),
    )
}
export function draw(c, { t, q }) {
  // Match the outside street to the road inside the message as the gate crosses.
  let zoom = 1 - S(0.04, 0.83, t) * S(5.96, 5.17, t)
  c.save()
  c.translate(413 + 87 * zoom, 582 + 78 * zoom)
  c.scale(1 + 0.59 * zoom, 1 + 0.59 * zoom)
  c.translate(-413, -582)
  layer(c, '17-bay', wallpaper)
  let a = t - 2.5,
    b = t - 3.5,
    d = b >= 0 ? b : a
  desktop(c, t, d)
  let shake = d < 0 ? 0 : (b >= 0 ? 22 : 15) * S(0.46, 0, d)
  pulse(c, t, d)
  group(c, shake * cos(d * TAU * 11), -shake * 0.69 * cos(d * TAU * 14), 1, () => {
    c.save()
    c.shadowColor = '#09214da8'
    c.shadowBlur = 20
    c.shadowOffsetY = 7
    rect(c, 138, 263, 724, 468, navy, null, 0, 12)
    c.restore()
    layer(c, '17-inbox', frame)
    avatar(c, 717, 343, 1.09, true, t)
    avatar(c, 717, 523, 1.09, false, t)
    txt(c, d < 0 ? '骑行中…' : b < 0 ? '喊你看车' : '再看一遍！', 771, 490, 13, blue, sans, 'center')
    txt(c, t < 3.91 ? '正在考证' : '正在回复…', 771, 671, 12, '#667f9d', sans, 'center')
    for (let j = 0; j < 4; j++) {
      let h = 5 + 8 * (1 + sin(9 * t - j * 1.3)) * 0.5
      rect(c, 676 + j * 5, 301 - h, 3, h, '#efffee')
    }
    txt(c, '对方正在输入…', 531, 294, 17, white, sans, 'left', 600)
    postcard(c, q)
    if (a >= 0) {
      let v = b >= 0 ? '小浪花又发来了一次窗口抖动。' : '小浪花发来一次窗口抖动。'
      txt(c, v, 166, 648, 13, '#ce6643')
      alpha(c, S(1.1, 0.3, d), () => {
        rect(c, 325, 670, 80, 24, '#fff2cc', '#f4a638', 1.3, 4)
        bubble(c, 338, 682, 8.6, orange)
        txt(c, '抖一抖', 352, 681, 12, navy)
      })
    }
    if (a < 0) txt(c, '动图   /   骑车去远方.gif', 166, 648, 12, '#6783a4')
    let phrase = '这张图，我在汉代见过。',
      n = Math.floor(clamp((t - 3.72) / 0.99) * phrase.length)
    txt(c, phrase.slice(0, n), 158, 709, 13, navy)
    if (Math.floor(t * 3) % 2 === 0) line(c, 159 + n * 13, 700, 159 + n * 13, 716, navy, 1.2)
    let mouse = S(3.55, 4.97, t)
    group(c, 519 + 113 * mouse, 647 + 63 * mouse, 1, () => {
      path(c, 'M0 0L2 21L7 16L12 25L16 22L11 14H19Z', white, '#19314e', 1.65)
    })
  })
  c.restore()
}

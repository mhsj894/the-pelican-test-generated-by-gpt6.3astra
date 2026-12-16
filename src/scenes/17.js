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
function avatar(c, x, y, k, bird) {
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
    if (bird) {
      path(c, 'M12 91Q8 57 28 55Q13 9 48 13Q73 11 68 52Q44 54 60 91Z', white, navy, 2.5)
      path(c, 'M46 37Q60 34 92 51Q62 82 47 59Z', '#ff9454', navy, 2.5)
      line(c, 48, 44, 90, 51, navy, 2)
      oval(c, 42, 34, 7, 7, navy)
      oval(c, 44, 32, 2, 2, white)
      path(c, 'M20 58Q38 68 54 58L58 70Q32 79 20 58', '#e0525b', navy, 1.6)
    } else {
      bubble(c, 50, 47, 32, '#a7ebf7')
      mail(c, 50, 57, 1.94, -0.12)
    }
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
  avatar(c, 717, 343, 1.09, true)
  txt(c, '小浪花', 771, 469, 15, navy, sans, 'center', 700)
  txt(c, '骑行中…', 771, 490, 12, '#667f9d', sans, 'center')
  line(c, 703, 508, 839, 508, '#bdd9eb', 1.1)
  avatar(c, 717, 523, 1.09, false)
  txt(c, '卷一编者', 771, 649, 15, navy, sans, 'center', 700)
  txt(c, '正在考证', 771, 671, 12, '#667f9d', sans, 'center')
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
function postcard(c, q) {
  if (!gif) {
    gif = canvas(240, 124)
    z = gif.getContext('2d', { willReadFrequently: true })
    z.lineJoin = z.lineCap = 'round'
  }
  rect(z, 0, 0, 240, 124, grad(z, 0, 0, 0, 124, '#78cbff', '#dbf8ff', '#fcf7ca'))
  for (let j = 0; j < 6; j++) {
    let x = ((j * 69 - 8 * q + 344) % 344) - 45,
      y = 9 + (j % 3) * 9
    oval(z, x, y, 16, 5, white)
    oval(z, x + 11, y - 4, 11, 6, white)
    oval(z, x + 19, y, 13, 6, white)
  }
  for (let j = 0; j < 5; j++) {
    let X = ((j * 77 - q * 24 + 370) % 370) - 44
    oval(z, X, 106, 68, 40 + (j % 2) * 12, j % 2 ? '#92cc55' : '#b5dd69')
    for (let i = 0; i < 5; i++) oval(z, X - 20 + i * 9, 87 + 7 * sin(i), 2, 2, i % 2 ? white : '#f38c8b')
  }
  for (let j = 0; j < 3; j++)
    mail(z, ((j * 97 - q * 21 + 324) % 324) - 24, 35 + 11 * sin(j + q * 4), 0.57, 0.39 * sin(j + q * 3))
  rect(z, 0, 105, 240, 21, '#f9dfb3', navy, 1)
  for (let j = 0; j < 12; j++) rect(z, j * 25 - ((q * 62) % 25), 114, 12, 2, white)
  let x = 120 - 19 * sin((q * TAU) / 3)
  rider(z, x, 104, 0.298, q, {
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
      path(v, 'M-5 -253 Q-3 -298 31 -289 Q50 -288 55 -269', null, navy, 8)
      oval(v, 1, -259, 11, 15, '#fd709f', navy, 4)
      path(v, 'M-5 -244Q-14 -199 9 -183', null, navy, 3)
    },
    detail(v) {
      mail(v, -60, -176, 1.65, -0.1)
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
  c.save()
  c.imageSmoothingEnabled = false
  c.drawImage(gif, 173, 374, 480, 248)
  c.restore()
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
  let shake = d < 0 ? 0 : 14 * S(0.42, 0, d)
  group(c, shake * cos(d * TAU * 11), -shake * 0.69 * cos(d * TAU * 14), 1, () => {
    c.save()
    c.shadowColor = '#09214da8'
    c.shadowBlur = 20
    c.shadowOffsetY = 7
    rect(c, 138, 263, 724, 468, navy, null, 0, 12)
    c.restore()
    layer(c, '17-inbox', frame)
    txt(c, '对方正在输入…', 531, 294, 17, white, sans, 'left', 600)
    postcard(c, q)
    if (a >= 0) {
      let v = b >= 0 ? '小浪花又发来一次窗口抖动。' : '小浪花发来一次窗口抖动。'
      txt(c, v, 166, 648, 13, '#ce6643')
      alpha(c, S(1.1, 0.3, d), () => bubble(c, 342, 682, 10, orange))
    }
    if (a < 0) txt(c, '动图   /   骑车去远方.gif', 166, 648, 12, '#6783a4')
    let phrase = '这张图，我在汉代见过。',
      n = Math.floor(clamp((t - 3.91) / 1.54) * phrase.length)
    txt(c, phrase.slice(0, n), 158, 709, 13, navy)
    if (Math.floor(t * 3) % 2 === 0) line(c, 159 + n * 13, 700, 159 + n * 13, 716, navy, 1.2)
  })
  c.restore()
}

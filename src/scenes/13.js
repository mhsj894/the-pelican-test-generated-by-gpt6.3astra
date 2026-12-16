import {
  TAU,
  pi,
  S,
  rand,
  sin,
  cos,
  rect,
  oval,
  poly,
  path,
  line,
  alpha,
  grad,
  grain,
  group,
  layer,
  vignette,
} from '../kit/index.js'
import { rider, wing, pouch } from '../rig/bird.js'
const dark = '#201e29',
  cream = '#f6c88e',
  chalk = '#ffe2a4'
const hot = [
  '#922627',
  '#b73620',
  '#ed5225',
  '#ff882d',
  '#f8b350',
  '#eb5827',
  '#ed5627',
  '#aa3321',
  '#6e3332',
  '#643d41',
  '#df5a30',
  '#e68540',
  '#ebac52',
  '#ffe49d',
  '#ebaf56',
]
const cold = [
  '#3a686b',
  '#1e415c',
  '#261f38',
  '#234059',
  '#113657',
  '#12426b',
  '#577078',
  '#73918a',
  '#c29054',
  '#1e4957',
  '#5f7e83',
  '#255273',
]
const ochre = [
  '#623631',
  '#823524',
  '#a74c23',
  '#b26035',
  '#c06c39',
  '#e48c3a',
  '#7e3427',
  '#502e2e',
  '#47221f',
]
function bands(c, r, curves, pal, jitter = 1) {
  for (let j = 0; j < curves.length; j++) {
    let pts = curves[j],
      base = pal[(j + Math.floor(r() * 2)) % pal.length]
    poly(c, pts, null, base, 8 + 3 * r(), false)
    for (let h = 0; h < 10; h++) {
      let d = (r() - 0.5) * 11,
        offset = r() * TAU
      let color =
        h % 3 === 0 ? pal[Math.floor(r() * pal.length)] : h % 3 === 1 ? '#ffc8785a' : '#1a1d3380'
      let begin = Math.floor(r() * pts.length * 0.68),
        count = 7 + Math.floor(r() * pts.length * 0.4)
      let trace = pts
        .slice(begin, begin + count)
        .map(([x, y], k) => [
          x + (r() - 0.5) * jitter,
          y + d + 1.45 * sin(k * 0.45 + offset) + (r() - 0.5) * jitter,
        ])
      poly(c, trace, null, color, 0.27 + r() * 1.24, false)
    }
  }
}
function fjord(c) {
  let r = rand(861)
  rect(c, 0, 180, 1190, 640, '#9a482f')
  let arr = []
  for (let j = 0; j < 73; j++) {
    let a = []
    for (let i = 0; i < 151; i++) {
      let x = i * 8
      let y =
        156 +
        j * 4 +
        sin(x * 0.009 + j * 0.029) * 21 +
        sin(x * 0.017 - j * 0.07) * 13 +
        cos(x * 0.031 - j * 0.067) * 7 +
        sin(x * 0.005) * 12
      a.push([x, y + r() * 2])
    }
    arr.push(a)
  }
  bands(c, r, arr, hot)
  arr = []
  for (let j = 0; j < 80; j++) {
    let a = []
    for (let i = 0; i < 151; i++) {
      let x = i * 8
      let y =
        409 +
        j * 3 +
        sin(x * 0.01 + j * 0.031) * 13 +
        sin(x * 0.017 + j * 0.21) * 7 -
        86 * Math.exp(-((x - 203 + j * 3) ** 2) / 16539) * (1 - j * 0.009)
      a.push([x, y + r() * 2])
    }
    arr.push(a)
  }
  bands(c, r, arr, cold)
  arr = []
  for (let j = 0; j < 55; j++) {
    let a = []
    for (let i = 0; i < 118; i++) {
      let x = 187 + i * 9 - 3 * j
      let y =
        425 + 2.4 * j + 7 * sin(i * 0.072 + j * 0.11) + 32 * Math.exp(-((x - 522 - j * 10) ** 2) / 18420)
      a.push([x, y + r() * 1.2])
    }
    arr.push(a)
  }
  bands(c, r, arr, [
    '#285371',
    '#2f666f',
    '#c9a15c',
    '#d58941',
    '#6b7e6c',
    '#235379',
    '#0d3553',
    '#174054',
    '#568387',
  ])
  for (let j = 0; j < 25; j++) {
    let X = 250 + r() * 81,
      Y = 400 + sin(X * 0.02) * 7 + r() * 16
    path(c, 'M' + X + ' ' + Y + ' l2 -26 5 24Z', dark)
  }
  for (let [x, y, k] of [
    [300, 455, 0.63],
    [845, 435, 0.39],
    [204, 482, 0.88],
  ]) {
    group(
      c,
      x,
      y,
      k,
      () => {
        path(c, 'M-38 -6 Q-25 8 21 4 L43 -7 Q3 -1 -38 -6Z', dark)
        line(c, -4, -5, -4, -51, dark, 2.5)
        line(c, -5, -45, 30, -5, dark, 1)
        path(c, 'M-7 -40 L-26 -7 L-6 -9Z', '#bb823b')
        for (let j = 0; j < 8; j++)
          line(c, -29 + r() * 19, 6 + j * 2, 21 - r() * 32, 6 + j * 2, j % 2 ? '#04294d' : '#dd8242', 1.2)
      },
      r() * 0.08,
    )
  }
  for (let j = 0; j < 65; j++) {
    let x = r() * 226,
      y = r() * 126 + 420
    for (let i = 0; i < 7; i++)
      path(
        c,
        'M' + x + ' ' + y + ' q-10 -29 ' + (r() * 15 - 12) + ' ' + -r() * 70,
        null,
        i % 2 ? '#202333' : '#414343',
        1 + r() * 5,
      )
  }
}
function bridge(c) {
  let r = rand(729)
  poly(
    c,
    [
      [0, 534],
      [1840, 645],
      [1840, 810],
      [0, 810],
    ],
    '#864728',
  )
  for (let i = 0; i < 47; i++) {
    let x = i * 47,
      y = 533 + x * 0.06
    let p = []
    for (let j = 0; j < 12; j++) {
      let v = x - 21 * j + sin(j * 0.6 + i) * 4
      p.push([v, y + j * 26 + r() * 3])
    }
    let shift = 48 + 6 * sin(i)
    poly(c, [...p, ...p.map(([x, y]) => [x + shift, y + 3]).reverse()], ochre[i % 8], dark, 2)
    for (let j = 0; j < 25; j++) {
      let d = shift * r()
      poly(
        c,
        p.map(([x, y]) => [x + d + r() * 5, y + d * 0.06]),
        null,
        j % 2 ? '#321e2380' : '#fba95681',
        r() * 2,
        false,
      )
    }
  }
  for (let k = 0; k < 19; k++) {
    let x = k * 109,
      h = 573 + 0.06 * x
    path(c, 'M' + x + ' ' + h + ' q-10 -73 -8 -138 l14 -2 17 139Z', '#452a2a', dark, 2)
    line(c, x + 7, h, x - 3, h - 136, '#ad613c', 2.5)
  }
  for (let j = 0; j < 3; j++) {
    let y = 431 + 68 * j
    for (let i = 0; i < 15; i++) {
      let arr = []
      for (let x = 0; x < 1900; x += 25) arr.push([x, y + 2 * sin(x * 0.01) + x * 0.06 + i * 0.92 + r()])
      poly(c, arr, null, ochre[(i + j * 3) % 8], 2.6, false)
    }
  }
}
function walker(c, t, a) {
  let r = rand(758),
    Y = -200 - 18 * a
  path(
    c,
    'M-50 7 C-60 -63 -25 -70 -44 -136 Q-47 -175 5 -181 C68 -183 39 -123 40 -80 Q26 -26 55 11 Q7 24 -50 7Z',
    '#171f2a',
    dark,
    4,
  )
  for (let j = 0; j < 65; j++) {
    let x = r() * 79 - 39
    path(
      c,
      'M' + x + ' ' + (-153 + r() * 29) + ' q10 35 0 72 t' + (r() * 13 - 5) + ' 68',
      null,
      j % 3 === 0 ? '#57433e' : '#29323d',
      0.45 + r() * 2,
    )
  }
  group(
    c,
    0,
    Y,
    1,
    () => {
      let skull =
        'M-11 50 Q-36 34 -31 11 C-64 -40 -20 -73 13 -60 C58 -56 40 -8 27 21 Q25 49 8 55 Q0 58 -11 50Z'
      path(c, skull, grad(c, -39, 0, 46, 0, '#8e653b', '#e3af73', chalk, '#c67e43'), dark, 4)
      c.save()
      c.clip(new Path2D(skull))
      for (let j = 0; j < 75; j++) {
        let x = r() * 80 - 41,
          y = r() * 104 - 55
        path(
          c,
          'M' + x + ' ' + y + ' q' + (5 * r() - 7) + ' 10 ' + (9 * r() - 6) + ' 23',
          null,
          j % 3 === 0 ? '#47363168' : '#eda5578e',
          r() * 2,
        )
      }
      c.restore()
      for (let d of [-1, 1]) {
        let x = d * 17
        oval(c, x, -17, 11 + 3 * a, 7 + 5 * a, '#503838', dark, 2, 0.25 * d)
        oval(c, x, -17, 8 + 2 * a, 4 + 4 * a, '#f6c68b')
        oval(c, x - 2, -17, 2.5, 3.1, dark)
        path(c, 'M' + d * 8 + ' -34 q' + d * 12 + ' -8 ' + d * 22 + ' 6', null, dark, 2.8)
        path(c, 'M' + d * 29 + ' -6 q' + -d * 11 + ' 15 ' + -d * 10 + ' 26', null, '#9a5d38', 2.6)
      }
      path(c, 'M0 -26 Q5 -9 -3 -1 L4 1', null, '#6d4638', 3.5)
      oval(c, 1, 24, 8 + 5 * a, 2 + 17 * a, '#171b25', '#904633', 3)
      oval(c, -1, 25, 5 * a, 13 * a, '#271e25', '#171820', 1.4)
    },
    -0.14 + 0.07 * a + 0.035 * sin(t * 45) * a,
  )
  for (let d of [-1, 1]) {
    let hx = d * (51 - a * 14),
      hy = -50 - a * 159,
      ex = d * (55 + a * 16),
      ey = -83 - a * 48
    let points = [
      [d * 36, -150],
      [ex, ey],
      [hx, hy],
    ]
    poly(c, points, null, dark, 25, false)
    poly(c, points, null, '#3f3431', 16, false)
    line(c, ex, ey, hx, hy, cream, 11)
    group(
      c,
      hx,
      hy,
      1,
      () => {
        oval(c, 0, 0, 8, 17, cream, dark, 2)
        for (let j = 0; j < 4; j++) {
          let x = -6 + 4 * j
          line(c, x, -6, x - 2 * d, -27 + j * 2, dark, 4.2)
          line(c, x, -6, x - 2 * d, -26 + j * 2, cream, 2.7)
        }
      },
      (1 - a) * pi * d,
    )
  }
}
export function draw(c, { x, y, t, q, k }) {
  let a = S(2.36, 2.56, t) * S(5.49, 4.75, t),
    shake = a * (1 - S(2.6, 3.8, t))
  group(
    c,
    500,
    500,
    1 + shake * 0.035,
    () => {
      c.translate(-500, -500)
      layer(c, '13fjord', fjord, -13 * (t + 0.5) + 5 * shake * sin(52 * t), 1190)
      layer(c, '13bridge', bridge, -83 * (t + 0.5), 1800)
    },
    0.007 * shake * cos(41 * t),
  )
  let X = 994 - 86 * t,
    Y = 617
  group(c, X + 2 * shake * cos(t * 55), Y, 1.06, () => walker(c, t, a), 0.07 * a)
  rider(c, x, y, k, q, {
    body: '#ffc67b',
    shade: '#af5a29',
    beak: '#ffb83d',
    sac: '#b73a1f',
    bike: '#ebb26a',
    metal: '#eeb165',
    ink: dark,
    eyeSize: 6,
    pupil: 3,
    lw: 3.65,
    shadow: '#2c161d95',
    lookY: 1,
    detail(z) {
      z.save()
      z.clip(new Path2D(wing))
      for (let i = 0; i < 11; i++)
        path(
          z,
          'M-96 ' + (-195 + i * 5) + ' q36 -13 83 9 t108 19',
          null,
          i % 2 ? '#513928' : '#a14423',
          1.5,
        )
      z.restore()
    },
    face(z) {
      z.save()
      z.clip(new Path2D(pouch))
      for (let i = 0; i < 18; i++)
        path(
          z,
          'M45 ' + (-263 + i * 3) + ' Q112 ' + (-223 + i * 3) + ' 172 -236',
          null,
          i % 2 ? '#e78943' : '#7c2c26',
          1.2,
        )
      z.restore()
    },
  })
  grain(c, 0.24)
  vignette(c, 0.23)
}

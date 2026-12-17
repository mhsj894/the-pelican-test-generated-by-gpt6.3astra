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
  for (let k = 0; k < 22; k++) {
    let x = k * 109,
      h = 573 + 0.06 * x
    path(c, 'M' + x + ' ' + h + ' q-10 -73 -8 -138 l14 -2 17 139Z', '#452a2a', dark, 2)
    line(c, x + 7, h, x - 3, h - 136, '#ad613c', 2.5)
  }
  for (let j = 0; j < 3; j++) {
    let y = 431 + 68 * j
    for (let i = 0; i < 15; i++) {
      let arr = []
      for (let x = 0; x < 2230; x += 25) arr.push([x, y + 2 * sin(x * 0.01) + x * 0.06 + i * 0.92 + r()])
      poly(c, arr, null, ochre[(i + j * 3) % 8], 2.6, false)
    }
  }
}
function walker(c, t, a) {
  let r = rand(758),
    Y = -200 - 18 * a
  // Counterweight on the heels as the walker recoils from the bell.
  oval(c, 0, 4, 71, 7, '#1b151b77')
  for (const d of [-1, 1])
    group(
      c,
      d * 23,
      0,
      d,
      () => {
        path(c, 'M-10 -39 L7 -36 L12 -13 Q32 -12 34 -4 L31 1 H-12Z', '#131623', dark, 3)
        path(c, 'M13 -9 L24 -8 L29 -5', null, '#e0924c', 1.3)
      },
      0,
      1,
    )
  c.save()
  c.scale(1, 1.49)
  const coat =
    'M-51 -21 C-60 -63 -25 -70 -44 -136 Q-47 -175 5 -181 C68 -183 39 -123 40 -80 Q26 -49 51 -24 Q18 -8 -51 -21Z'
  path(c, coat, grad(c, -47, -60, 43, -89, '#6b3831', '#1e2534', '#151e29', '#2d3344'), dark, 4)
  c.save()
  c.clip(new Path2D(coat))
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
  c.restore()
  c.restore()
  c.translate(0, -85)
  path(
    c,
    'M-37 -158 L-22 -169 L-4 -142 L-9 -122Z M23 -169 L30 -149 L-4 -115 L-5 -142Z',
    '#56504c',
    dark,
    1.5,
  )
  for (let j = 0; j < 5; j++) oval(c, -4, -111 + 26 * j, 2.6, 2.2, '#9c7952')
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
        let glance = 4 * S(3.96, 4.76, t) - 2
        oval(c, x + glance, -16 + 1.9 * a, 2.5, 3.1, dark)
        oval(c, x + glance - 0.8, -17.4 + 1.9 * a, 1.02, 0.94, '#ffdfb1')
        path(c, 'M' + (x - 9) + ' -8 q8 ' + a * 8 + ' 17 1', null, '#794031', 1.37)
        path(c, 'M' + d * 8 + ' -34 q' + d * 12 + ' -8 ' + d * 22 + ' 6', null, dark, 2.8)
        path(c, 'M' + d * 29 + ' -6 q' + -d * 11 + ' 15 ' + -d * 10 + ' 26', null, '#9a5d38', 2.6)
      }
      path(c, 'M0 -26 Q5 -9 -3 -1 L4 1', null, '#6d4638', 3.5)
      oval(
        c,
        1,
        24,
        8 + (5 + 1.5 * cos(t * 36)) * a,
        2 + (17 + 2 * sin(t * 36)) * a,
        '#171b25',
        '#904633',
        3,
      )
      oval(c, -1, 25, 5 * a, 13 * a, '#271e25', '#171820', 1.4)
    },
    -0.14 + 0.07 * a + 0.035 * sin(t * 45) * a,
  )
  for (let d of [-1, 1]) {
    // Constant-length upper arms and forearms. The wrists travel outside
    // the shoulders before the hands settle on the sides of the skull.
    let b = d < 0 ? a : S(0.04, 0.98, a)
    let upper = 0.6 + 0.39 * b + 0.17 * sin(pi * b),
      lower = -0.24 + 3.86 * b
    let sx = 34 * d,
      sy = -154
    let ex = sx + d * 51 * sin(upper),
      ey = sy + 51 * cos(upper)
    let hx = ex + d * 74 * sin(lower),
      hy = ey + 74 * cos(lower)
    line(c, sx, sy, ex, ey, dark, 30)
    line(c, sx, sy, ex, ey, d < 0 ? '#573533' : '#30323a', 24)
    line(c, sx - 5, sy, ex - 7, ey, '#965c47', 2.2)
    line(c, ex, ey, hx, hy, dark, 22)
    line(c, ex, ey, hx, hy, '#b27046', 16)
    line(c, ex - 2, ey, hx - 3, hy, cream, 10)
    line(c, ex, ey, ex * 0.85 + 0.15 * hx, ey * 0.85 + 0.15 * hy, '#292532', 22)
    group(
      c,
      hx,
      hy,
      d,
      () => {
        path(c, 'M-8 6 Q-15 -9 -9 -23 L7 -24 Q15 -12 9 3 Q3 8 -8 6Z', cream, dark, 2.35)
        for (let j = 0; j < 4; j++) {
          let x = -8 + j * 4.85,
            L = [33, 40, 39, 32][j]
          line(c, x, -17, x - 1, -L, dark, 6.4)
          line(c, x, -16, x - 1, -L, j === 3 ? '#de915a' : chalk, 3.5)
          line(c, x - 2, -L + 8, x + 0.5, -L + 8, '#a55e39', 1.1)
        }
        path(c, 'M-8 -3 Q-23 -19 -13 -20 Q-9 -20 -3 -10', cream, dark, 1.7)
        path(c, 'M-4 -7 Q2 -11 6 -8', null, '#9c633e', 1.4)
      },
      d * (pi - lower + 0.29 * b - 0.33 * (1 - S(0, 0.25, b))),
      1,
    )
  }
}
function echo(c, X, Y, t) {
  for (let j = 0; j < 4; j++) {
    let age = t - 2.47 - 0.28 * j
    if (age <= 0 || age > 1.72) continue
    let size = 35 + age * 260,
      fade = S(0, 0.13, age) * S(1.72, 0.16, age)
    alpha(c, fade * 0.8, () => {
      for (let h = 0; h < 5; h++) {
        let pts = []
        for (let i = 0; i <= 130; i++) {
          let a = (TAU * i) / 130
          let d = size + 7 * sin(a * 9 - 5 * t) + 4 * cos(a * 6 + 3 * t) + h * 2.85
          pts.push([X + d * cos(a) + 14 * sin(3 * a), Y + d * 0.72 * sin(a) + 9 * cos(a * 5 + 0.07 * h)])
        }
        poly(
          c,
          pts,
          null,
          ['#3b2634', '#ffc260', '#d9421b', '#243b55', '#ffc177'][h],
          h % 2 ? 1.6 : 2.8,
          false,
        )
      }
    })
  }
}
export function draw(c, { x, y, t, q, k }) {
  let a = S(2.2, 2.55, t) * S(5.26, 4.45, t),
    shake = a * (1 - S(2.6, 3.8, t))
  group(
    c,
    500,
    500,
    1 + shake * 0.035,
    () => {
      c.translate(-500, -500)
      layer(c, '13fjord', fjord, -13 * (t + 0.5) + 5 * shake * sin(52 * t), 1190)
      echo(c, 1156 - 138 * t, 342, t)
      layer(c, '13bridge', bridge, -138 * (t + 0.5), 2000, 410)
    },
    0.007 * shake * cos(41 * t),
  )
  let X = 1140 - 138 * t,
    Y = 637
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
    nod: 0.08 * shake * sin(28 * t),
    headShift: 0,
    pupil: 3,
    lw: 3.65,
    shadow: '#2c161d95',
    lookY: 1,
    wingHatch(z) {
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
    pouchHatch(z) {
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

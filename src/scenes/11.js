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
} from '../kit/index.js'
import { rider, wing } from '../rig/bird.js'
const key = '#172c37',
  paper = '#f6efd6',
  blue = '#1d4f70',
  reed = '#d7a658',
  red = '#b43e24'
function coast(c) {
  const r = rand(1108)
  rect(
    c,
    0,
    210,
    1120,
    575,
    grad(c, 0, 210, 0, 438, '#113962', '#4488a4', '#b3d2c8', '#f6e3c4', '#ef996b'),
  )
  oval(c, 312, 360, 36, 36, '#cf4b35')
  for (let i = 0; i < 21; i++) {
    let x = r() * 1100,
      y = 337 + r() * 77
    path(
      c,
      'M' + x + ' ' + y + ' h145 q17 0 -6 3 h-79 q-10 3 6 3 h37 q20 1 -5 3 h-158 l62 -3 q10 -1 -1 -2Z',
      i % 4 ? '#fbeccc9c' : '#eca77a78',
    )
  }
  let fuji =
    'M404 443 C546 407 604 386 690 289 L702 290 710 284 718 286 731 282 747 287 Q830 395 1039 443Z'
  path(c, fuji, grad(c, 0, 316, 0, 432, '#305579', '#679199', '#d3d4b9'), blue, 1.25)
  c.save()
  c.clip(new Path2D(fuji))
  path(
    c,
    'M600 274 H811 L821 360 L755 311 L786 351 L742 313 L750 337 L725 307 L707 343 L703 317 L664 371 L683 323 L651 359 L668 324 L616 375Z',
    paper,
  )
  for (let i = 0; i < 90; i++) {
    let x = 645 + 135 * r(),
      y = 318 + r() * 78
    line(
      c,
      x,
      y,
      x + (x - 718) * r() * 0.5 - 5,
      y + 15 * r(),
      i % 4 ? '#1239638a' : '#fff4d34a',
      r() * 1.4,
    )
  }
  c.restore()
  for (let j = 0; j < 3; j++) {
    let h = Array.from({ length: 286 }, (_, i) => [
      i * 4,
      412 +
        j * 13 -
        10 * sin(i * 0.11 + j * 3) -
        8 * cos(i * 0.21) -
        r() * 5 -
        36 * sin(i * 0.025 + j * 0.47) ** 8,
    ])
    poly(c, [...h, [1150, 466], [0, 466]], ['#88ada7', '#4e8788', '#325972'][j], blue, 0.6)
  }
  rect(c, 0, 449, 1120, 180, grad(c, 0, 449, 0, 592, '#336581', '#6da5ab', '#358393', '#173e5c'))
  for (let i = 0; i < 460; i++) {
    let x = r() * 1130,
      y = 450 + r() * 145
    path(
      c,
      'M' + x + ' ' + y + ' q14 -4 27 -1 t24 0',
      null,
      i % 4 ? '#123d5f75' : '#fff3cfbd',
      r() * 1.35,
    )
  }
  for (let [x, y, k] of [
    [154, 491, 0.54],
    [222, 477, 0.42],
    [812, 493, 0.78],
    [923, 471, 0.49],
    [963, 473, 0.38],
    [590, 469, 0.3],
  ]) {
    group(c, x, y, k, () => {
      path(c, 'M-52 -8 Q0 2 50 -10 L42 1 L-41 2Z', key)
      line(c, 7, 0, 7, -93, key, 2)
      path(c, 'M-20 -84 L13 -87 Q35 -51 12 -16 L-39 -12 Q-17 -54 -20 -84Z', paper, key, 1.5)
      for (let j = 0; j < 6; j++) line(c, -19 - j * 2, -79 + 10 * j, 13, -82 + 10 * j, '#9f8873', 0.8)
      line(c, 8, -89, -40, -6, key, 0.8)
      line(c, -33, 6, 45, 6, paper, 1.2)
    })
  }
}
function needles(c, x, y, s, r) {
  group(c, x, y, s, () => {
    for (let j = 0; j < 14; j++) {
      let a = r() * 74 - 45,
        b = r() * 19 - 10
      oval(c, a, b, 20, 9, j % 2 ? '#1f4844' : '#326256', key, 0.9, -0.15)
      for (let i = 0; i < 14; i++) {
        let q = pi * (0.93 + i * 0.087)
        line(c, a, b, a + cos(q) * 21, b + sin(q) * (10 + r() * 6), i % 4 ? key : '#729273', 0.9)
      }
    }
  })
}
function wood(c) {
  const r = rand(135)
  for (let x of [116, 1290]) {
    group(
      c,
      x,
      602,
      x === 116 ? 1 : -1,
      () => {
        let trunk =
          'M-16 0 Q-12 -73 12 -150 Q47 -255 127 -298 Q188 -332 276 -340 L275 -333 Q191 -312 140 -278 Q52 -216 43 -147 Q16 -19 44 0Z'
        path(c, trunk, '#84583f', key, 3)
        c.save()
        c.clip(new Path2D(trunk))
        for (let j = 0; j < 500; j++) {
          let x = r() * 273,
            y = -r() * 337
          line(c, x, y, x - 6, y + 24 * r(), j % 4 ? key : '#dfb580', 0.7 + r())
        }
        c.restore()
        for (let [a, b, u, v, k] of [
          [32, -171, -75, -220, 1],
          [95, -260, 8, -315, 1.15],
          [159, -311, 145, -385, 1.35],
          [61, -224, 185, -215, 1],
          [184, -316, 290, -280, 0.89],
          [244, -337, 326, -359, 1.24],
          [75, -233, 139, -260, 0.8],
        ]) {
          let m = (a + u) / 2
          poly(
            c,
            [
              [a, b],
              [m, b - 20],
              [u, v],
              [m, b - 12],
              [a, b + 11],
            ],
            '#856140',
            key,
            2,
          )
          needles(c, u, v, k, r)
          needles(c, m, b - 23, 0.64 * k, r)
        }
      },
      0,
      1,
    )
  }
  for (let i = 0; i < 185; i++) {
    let x = i * 8,
      y = 588 + 8 * sin(i * 0.29)
    oval(c, x, y, 26, 13, i % 2 ? '#446755' : '#82935d', key, 0.65)
    for (let j = 0; j < 6; j++) line(c, x, y + 8, x + r() * 14 - 12, y - 25 * r(), key, 0.7)
  }
}
function traveler(c, x, y, k, t, col) {
  group(
    c,
    x,
    y,
    k,
    () => {
      for (let sign of [-1, 1])
        group(
          c,
          0,
          -50,
          1,
          () => {
            path(c, 'M-6 0 L-5 43 L-16 48 L5 48 L6 0', paper, key, 2)
            for (let i = 0; i < 4; i++) line(c, -6, 26 + i * 4, 6, 30 + i * 4, key, 1)
          },
          sign * 0.58 * sin(8 * t),
        )
      path(
        c,
        'M-11 -123 C-2 -131 11 -126 19 -117 L30 -54 L22 -40 L-19 -43 L-17 -87 L-35 -78 L-40 -91Z',
        col,
        key,
        2,
      )
      for (let j = 0; j < 4; j++) line(c, 10 - j * 5, -82, 18 - j * 6, -43, key, 1)
      rect(c, -19, -90, 43, 10, reed, key)
      oval(c, -13, -136, 11, 16, paper, key, 1.7)
      oval(c, -18, -133, 2, 1.4, key)
      path(c, 'M-57 -122 Q-33 -159 -15 -162 L19 -139Z', reed, key, 2)
      for (let j = 0; j < 13; j++) line(c, -16, -159, j * 5 - 49, -125 - j * 1.1, '#6c4129', 0.8)
      line(c, -37, -112, -75, 0, key, 3)
      oval(c, -39, -99, 5, 6, paper, key, 1.8)
      path(c, 'M14 -114 L36 -116 L48 -78 L24 -71Z', '#987858', key, 2)
      for (let j = 0; j < 4; j++) line(c, 19 + j * 4, -112, 28 + j * 4, -75, key, 0.8)
    },
    -0.11,
  )
}
export function draw(c, { t, q, x, y, k }) {
  let wind = S(1.33, 2.25, t) * S(5.05, 4.23, t),
    lift = S(1.86, 2.25, t) * S(4.57, 4.19, t)
  layer(c, '11coast', coast, -12 * (t + 0.5), 1120)
  layer(c, '11pines', wood, -47 * (t + 0.5), 1400)
  rect(c, 0, 593, 1000, 190, grad(c, 0, 593, 0, 781, '#bea068', '#eed4a1', '#c19b69'), key, 1.7)
  let r = rand(411)
  for (let i = 0; i < 330; i++) {
    let px = r() * 1800 - (t + 0.5) * 110,
      py = 596 + r() * 172
    line(c, px, py, px + r() * 31, py - r() * 2, i % 4 ? '#855b3b80' : '#fbebcd', 0.5 + r())
  }
  for (let i = 0; i < 3; i++)
    traveler(c, 1100 - t * 119 + i * 73, 604 + i * 5, 0.76 + 0.05 * i, t + i, [red, blue, '#587e6c'][i])
  rider(c, x, y, k, q, {
    ink: key,
    body: paper,
    shade: '#91b2a6',
    beak: reed,
    sac: '#bf5639',
    metal: paper,
    bike: blue,
    shadow: '#7b4e364c',
    nod: -0.72 * lift,
    lw: 2.35,
    face(z) {
      path(z, 'M-36 -276 Q3 -304 23 -306 L79 -274 Q18 -269 -36 -276Z', reed, key, 2)
      for (let i = 0; i < 23; i++) line(z, 22, -302, -26 + 4.1 * i, -276, '#794220', 0.68)
    },
    detail(z) {
      path(z, wing, blue, key, 1.6)
      z.save()
      z.clip(new Path2D(wing))
      for (let j = 0; j < 6; j++)
        for (let i = 0; i < 10; i++)
          for (let v of [2, 5, 8])
            oval(z, i * 18 - 96 + (j % 2) * 9, j * 7 - 181, v, v, blue, paper, 0.77)
      z.restore()
      path(z, 'M-3 -219 Q23 -209 41 -226 L45 -215 Q26 -195 1 -205Z', red, key, 1.6)
    },
  })
  for (let i = 0; i < 38; i++) {
    let px = i * 40 - t * 74 + 12,
      py = 744 + r() * 20
    path(c, 'M' + px + ' ' + py + ' q3 -29 17 -45 l-7 28 q15 -20 30 -22 l-35 52Z', '#4a7156', key, 1.3)
  }
  poly(
    c,
    [
      [0, 742],
      [190, 751],
      [466, 737],
      [677, 747],
      [1000, 719],
      [1000, 800],
      [0, 800],
    ],
    '#2d5147',
    key,
    2,
  )
  alpha(c, 0.12 + 0.63 * wind, () => {
    for (let i = 0; i < 620; i++) {
      let a = ((r() * 1600 + 2400 - t * 332) % 1200) - 80,
        b = ((1200 + r() * 900 + t * 697) % 720) + 125,
        h = 15 + r() * 71
      line(c, a, b, a - h * 0.476, b + h, i % 4 ? '#172736ba' : '#fff7dfed', i % 6 ? 0.55 : 1.2)
    }
  })
  alpha(c, lift, () => {
    for (let j = 0; j < 8; j++) {
      let b = (t * 5 + j * 0.13) % 1
      line(
        c,
        x + 139 + 28 * b,
        y - 316 - 6 * sin(pi * b) + 20 * b * b,
        x + 143 + 29 * b,
        y - 319 + 25 * b * b,
        paper,
        2,
      )
    }
  })
  grain(c, 0.137)
}

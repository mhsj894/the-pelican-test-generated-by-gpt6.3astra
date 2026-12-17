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
  previewLayer,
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
  for (let i = 0; i < 155; i++) {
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
  for (let j = 0; j < 20; j++) {
    let x = 720 + (r() - 0.5) * 82
    path(
      c,
      'M' +
        x +
        ' ' +
        (296 + r() * 9) +
        'l' +
        (x - 721) * 0.93 +
        ' ' +
        (6 + r() * 33) +
        'l' +
        (r() * 6 - 3) +
        ' ' +
        8 * r() +
        'Z',
      j % 2 ? '#f1e7d9bb' : '#25597a40',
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
  for (let j = 0; j < 95; j++) {
    let y = 451 + r() * 148,
      x = 312 + (r() - 0.5) * (y - 410)
    line(c, x, y, x + 23 * r(), y, j % 3 ? '#e6bc8b88' : '#ffe9c9c9', r() * 1.5)
  }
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
      for (let j = 0; j < 8; j++) {
        let p = j * 2 + 9
        line(c, -36 + 2 * j, p, 34 - j * 4, p, j % 3 ? '#d3ddca8f' : '#2039698a', 1.13)
      }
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
  path(c, 'M0 595Q155 576 267 588T525 587T860 586T1200 587T1500 588V613H0Z', '#385647', key, 1.3)
  for (let i = 0; i < 109; i++) {
    let x = i * 14,
      y = 587 + 7 * sin(i * 0.44)
    group(c, x, y, 0.55 + 0.43 * r(), () => {
      path(
        c,
        'M-22 6Q-28 -5 -13 -8Q-19 -17 -9 -16Q-11 -27 3 -20Q13 -28 17 -14Q32 -9 23 1L20 13H-20Z',
        i % 2 ? '#45694d' : '#769053',
        key,
        1.09,
      )
      for (let j = 0; j < 7; j++) line(c, 0, 8, j * 5 - 16, -7 - r() * 12, key, 0.72)
    })
  }
}

function hat(c, x, y, k, a) {
  group(
    c,
    x,
    y,
    k,
    () => {
      previewLayer(c, '11-hat', -51, -34, 102, 44, (c) => {
        path(c, 'M-47 0 Q-3 -30 0 -29 Q14 -26 47 0 Q5 5 -47 0Z', reed, key, 2.1)
        for (let i = 0; i < 21; i++) line(c, 1, -26, -41 + i * 4, 0.1, i % 3 ? '#795029' : '#fbe29e', 0.82)
        line(c, -23, -12, 20, -12, '#7b623a', 0.75)
        path(c, 'M-45 0Q0 5 45 0 L46 3 Q-1 9 -46 3Z', '#8a542f', key, 0.85)
        oval(c, 0, -27, 5.3, 2.8, '#e4b16b', key, 1)
      }, 3)
    },
    a,
  )
}
function traveler(c, x, y, k, t, col, lost) {
  const phase = t * 6.22,
    look = lost ? S(1.42, 2.24, t) : 0
  group(c, x, y, k, () => {
    oval(c, -6, 1, 48, 5, '#6145334d')
    for (let s of [-1, 1]) {
      const d = s * 24 * cos(phase),
        h = Math.max(0, -s * sin(phase)) * 13
      const p = [d, -3 - h],
        knee = [d * 0.4 - 6 - h * 0.41, -24 - h * 0.44]
      const pts = [[s * 3, -49], knee, p]
      poly(c, pts, null, key, 12, false)
      poly(c, pts, null, paper, 8.7, false)
      for (let j = 0; j < 4; j++) {
        let u = 0.2 + j * 0.2
        const xx = knee[0] * (1 - u) + p[0] * u,
          yy = knee[1] * (1 - u) + p[1] * u
        line(c, xx - 4, yy - 1, xx + 4, yy + 1, key, 1)
      }
      group(
        c,
        d,
        -h,
        1,
        () => {
          path(c, 'M-4 -6Q-13 -6 -15 -3L-14 0L7 0L5 -6Z', '#efd7ad', key, 1.4)
          line(c, -14, 0, 6, 0, key, 2)
        },
        (-0.18 * h) / 12,
      )
    }
    group(c, -4, -0.7 - 1.2 * cos(phase * 2), 1, () => {
      path(c, 'M-19 -121 L-15 -136 L-3 -135 L3 -119Z', '#dfb98d', key, 1.34)
      path(
        c,
        'M-6 -121 Q6 -127 17 -115 L26 -75 L17 -70 L25 -44 Q4 -37 -21 -43L-16 -81L-28 -92Z',
        col,
        key,
        2,
      )
      path(
        c,
        'M-9 -118L2 -97L14 -117 M-15 -78L-11 -45 M-8 -73L-2 -42 M-1 -79L8 -43 M10 -74L18 -44',
        null,
        key,
        1.35,
      )
      for (let i = 0; i < 5; i++) line(c, -12 + i * 6, -115, -5 + i * 5, -92, '#fff5d066', 0.78)
      rect(c, -19, -87, 43, 10, reed, key, 1.15)
      path(c, 'M15 -117L42 -123L50 -76L24 -71Z', '#bf9162', key, 2)
      for (let i = 0; i < 6; i++) line(c, 18 + i * 4, -117, 26 + i * 4, -74, key, 0.82)
      line(c, 41, -121, 48, -77, reed, 2)
      path(c, 'M-4 -114Q18 -115 29 -95Q15 -114 -3 -107Z', paper, key, 0.73)
      group(
        c,
        -10,
        -127,
        1,
        () => {
          path(
            c,
            'M-11 -11 Q-11 -19 -3 -20 L6 -21Q13 -18 9 -5L4 4L-5 5L-10 0L-16 -2Z',
            '#f3d1a3',
            key,
            1.4,
          )
          path(c, 'M-12 -13Q-10 -26 5 -22Q14 -19 10 -1L4 -3L3 -13Z', key)
          oval(c, 6, -23, 6, 5, key)
          oval(c, -7, -7, 1.78, 1.31, key)
          line(c, -11, -10, -3, -11, key, 1.36)
          oval(c, -7, 1, 1.9, 0.71 + look, key)
        },
        0.45 * look,
      )
      const ax = -37 + 4 * sin(phase)
      path(
        c,
        'M-11 -116 Q-26 -116 ' + ax + ' -103 L' + (ax + 2) + ' -87 L-16 -91 L-5 -102Z',
        col,
        key,
        1.7,
      )
      line(c, ax, -113, ax - 19 - 5 * sin(phase), -1, key, 2.75)
      oval(c, ax, -100, 4.8, 5.7, paper, key, 1.35)
      path(c, 'M-33 -106L-30 -90 M-12 -99L-18 -94', null, paper, 1.05)
      if (!lost) hat(c, -15, -144, 0.83, -0.11)
    })
  })
}
function rainRoad(c) {
  let r = rand(694)
  rect(c, 0, 596, 1810, 192, grad(c, 0, 596, 0, 755, '#c5a571', '#e6cc9b', '#d5b77e'), key, 1.5)
  for (let i = 0; i < 920; i++) {
    let x = r() * 1810,
      y = 600 + r() * 163
    line(c, x, y, x + r() * 27, y - 1.6 * r(), i % 5 ? '#935c3c70' : '#f8e2be', 0.42 + r())
  }
  for (let i = 0; i < 45; i++) {
    let x = r() * 1810,
      y = 621 + r() * 103
    path(c, 'M' + x + ' ' + y + 'q28 -6 55 1t49 3q-14 4 -95 2Z', i % 3 ? '#5c7c7977' : '#c8d0b68e')
    line(c, x + 9, y + 2, x + 36, y + 2, '#faebcb', 0.88)
  }
}
function reeds(c) {
  const r = rand(671)
  for (let i = 0; i < 134; i++) {
    let X = i * 13,
      Y = 735 + 9 * sin(i * 0.21)
    group(c, X, Y, 0.87 + r() * 0.56, () => {
      path(
        c,
        'M-12 9Q2 -15 20 -38L8 -8Q21 -27 37 -24Q19 -18 18 15Z',
        i % 4 ? '#426657' : '#879462',
        key,
        1.45,
      )
      path(c, 'M-5 2L10 -16 M11 2L25 -19', null, key, 0.8)
    })
  }
  let pts = Array.from({ length: 280 }, (_, i) => [i * 6, 736 + 9 * sin(i * 0.096) + r() * 5])
  poly(c, [...pts, [1700, 800], [0, 800]], '#214843', key, 2)
  for (let i = 0; i < 220; i++) {
    let X = r() * 1650,
      Y = 751 + r() * 39
    path(
      c,
      'M' + X + ' ' + Y + ' q3 -14 12 -18 q-8 7 -9 15 q11 -10 19 -11 q-14 7 -17 15',
      null,
      i % 3 ? '#708861' : key,
      1,
    )
  }
}
export function draw(c, { t, q, x, y, k }) {
  const gust = S(1.05, 2.28, t) * S(5.77, 4.25, t)
  const lift = S(1.55, 2.86, t),
    release = S(4.37, 5.49, t)
  layer(c, '11coast', coast, -12 * (t + 0.5), 1120)
  layer(c, '11pines', wood, -47 * (t + 0.5), 1400, 218.75, 630)
  alpha(c, 0.33 * gust, () =>
    rect(c, 0, 210, 1000, 500, grad(c, 0, 212, 0, 650, '#0e3855', '#14345055', '#eeeecc11')),
  )
  layer(c, '11-ochre', rainRoad, -110 * (t + 0.5), 1810, 580)
  const H = 1112 - t * 124
  for (let i = 0; i < 3; i++) {
    if (window.previewMode && H + i * 84 > 1080) continue
    traveler(c, H + i * 84, 613 + i * 5, 0.76 + 0.05 * i, t + i, [red, blue, '#587e6c'][i], i === 0)
  }
  // The first traveller's straw hat flies off and comes to rest on the pelican.
  const bob = -2.3 * cos(t * 4 * pi)
  let X = (H - 14.4) * (1 - lift) + lift * (x + k * 30) - release * 737
  let Y =
    (613 + 0.76 * (-144.7 - 1.2 * cos(t * 12.44))) * (1 - lift) +
    (y + k * (-282 + bob)) * lift -
    sin(pi * lift) * 144 -
    release * 68 -
    55 * sin(release * pi)
  let angle = -0.16 * (1 - lift) + 0.87 * sin(TAU * lift) - release * 5
  let rain = rand(581)
  for (let i = 0; i < 130; i++) {
    let u = (t * 2 + rain() * 5 + 4) % 1
    let dx = ((rain() * 1800 + 2100 - t * 110) % 1800) - 401,
      dy = 598 + 123 * rain()
    if (window.previewMode && (dx < -14 || dx > 1014)) continue
    alpha(c, gust * (1 - u) * 0.9, () => oval(c, dx, dy, 1 + u * 11, 0.6 + u * 1.7, null, paper, 0.97))
  }
  rider(c, x, y, k, q, {
    ink: key,
    body: paper,
    shade: '#91b2a6',
    beak: reed,
    sac: '#bf5639',
    metal: paper,
    bike: blue,
    shadow: '#72503753',
    headShift: 0,
    eyeStyle: false,
    lw: 2.51,
    wheel(z, m) {
      group(
        z,
        0,
        0,
        1,
        () => {
          for (let j = 0; j < 5; j++)
            group(
              z,
              0,
              0,
              1,
              () => path(z, 'M0 -3Q-5 -6 0 -14Q5 -7 0 -3Z', reed, key, 1.13),
              (j * TAU) / 5,
            )
        },
        m.wheel,
      )
    },
    face(z) {
      path(z, 'M13 -262Q27 -280 48 -262Q29 -244 13 -262Z', paper, key, 1.8)
      oval(z, 30, -262, 6.5, 6.36, reed, key, 1.7)
      oval(z, 31, -262 - 1.65 * gust, 3.85, 3.89, key)
      oval(z, 32.2, -263.2 - 1.65 * gust, 1.23, 1.23, paper)
      path(z, 'M5 -267 Q21 -276 44 -272 M5 -259 Q8 -251 16 -248', null, key, 1.51)
    },
    pouchHatch(z) {
      for (let i = 0; i < 26; i++)
        line(z, 55 + i * 4, -218 + 6 * sin(i * 0.11), 64 + i * 4, -202, paper, 0.69)
    },
    bodyHatch(z) {
      for (let i = 0; i < 6; i++) path(z, 'M' + (-7 + i * 5) + ' -235q9 15 8 23', null, blue, 0.6)
    },
    wingHatch(z) {
      previewLayer(z, '11-wing', -124, -198, 220, 74, (z) => {
        path(z, wing, blue, key, 1.5)
        for (let j = 0; j < 7; j++)
          for (let i = 0; i < 12; i++)
            for (let v of [2, 5, 8])
              oval(z, i * 18 - 110 + (j % 2) * 9, j * 7 - 181, v, v, blue, paper, 0.77)
      }, 3)
    },
    behind(z) {
      let dy = sin(t * 7) * 6 + gust * 19
      path(
        z,
        'M5 -214 Q-19 -213 -42 ' +
          (-213 - dy) +
          ' T-125 ' +
          (-212 - dy) +
          ' l19 6 l-22 13 Q-91 ' +
          (-208 - dy) +
          ' -59 ' +
          (-196 - dy) +
          ' T5 -208Z',
        red,
        key,
        1.94,
      )
      path(z, 'M-39 ' + (-208 - dy) + 'q-18 -4 -38 -2', null, paper, 0.87)
    },
    plumage(z) {
      path(z, 'M-8 -223 Q9 -214 29 -222 L34 -211 Q10 -201 -5 -209Z', red, key, 1.78)
    },
  })
  hat(c, X, Y, 0.63 + lift * 0.59, angle)
  alpha(c, gust, () => {
    for (let i = 0; i < 7; i++) {
      let age = (t * 3.65 + i * 0.141) % 1
      let dx = X + 56 * cos(angle) - 21 * age,
        dy = Y + 56 * sin(angle) + 99 * age * age
      alpha(c, 1 - age, () => line(c, dx, dy, dx - 2, dy + 5, paper, 1.43))
    }
  })
  layer(c, '11-reeds', reeds, -74 * (t + 0.5), 1630, 650)
  alpha(c, 0.12 + 0.63 * gust, () => {
    for (let i = 0; i < 541; i++) {
      let a = ((rain() * 1600 + 2600 - t * 331) % 1210) - 80,
        b = ((1200 + rain() * 900 + t * 697) % 720) + 125,
        h = 17 + rain() * 64
      // Consume the same seeded samples even for rain wholly outside the frame.
      if (window.previewMode && (a < -2 || a - 0.476 * h > 1002 || b + h < 217 || b > 783)) continue
      line(c, a, b, a - h * 0.476, b + h, i % 4 ? '#1727369e' : '#fff7dfdd', i % 6 ? 0.51 : 1.12)
    }
  })
  grain(c, 0.103)
}

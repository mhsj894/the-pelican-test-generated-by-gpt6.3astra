import {
  S,
  TAU,
  sin,
  cos,
  pi,
  grad,
  group,
  oval,
  rect,
  line,
  poly,
  path,
  alpha,
  rand,
  layer,
  grain,
  vignette,
  txt,
  kai,
  mix,
} from '../kit/index.js'
import { paper, ink, wash } from '../kit/ink.js'
import { rider } from '../rig/bird.js'
const I = '#47362a',
  sand = '#dac197',
  clay = '#a76742',
  stone = '#827e69',
  pale = '#f4deba',
  teal = '#647974',
  vermilion = '#9e4428',
  blue = '#445967'
const dyes = [teal, '#b9734d', '#837762', pale, '#566359', '#b59768', '#53575c', '#903e27', '#e2caa2']
function person(c, x, y, k, i, look = 0, gesture = 0) {
  group(c, x, y, k, () => {
    let fill = dyes[i % 9]
    path(c, 'M-4 -25 L-6 -1 -15 0 M5 -18 L8 -2 17 -1', null, I, 4)
    path(c, 'M-8 -55 Q-18 -55 -15 -41 L-21 -6 Q-4 -1 17 -8 Q18 -33 10 -54 L5 -57Z', fill, I, 1.35)
    path(
      c,
      'M-9 -55 L1 -38 L9 -55 M-16 -28 L13 -29 M-8 -24 L-12 -7 M2 -21 L6 -7 M10 -20 L12 -12',
      null,
      I,
      1.15,
    )
    group(
      c,
      1,
      -58,
      1,
      () => {
        oval(c, look * 3, -6, 9.3, 11, '#efd7af', I, 1.4)
        if (i % 4 === 0) {
          oval(c, look * 3 - 3, -17, 6.5, 5.2, I)
          path(c, 'M-9 -7 Q-11 -20 1 -18 Q11 -18 12 -12 L-6 -11 L-8 -3Z', I)
        } else {
          path(c, 'M-11 -8 L-11 -17 Q-1 -22 8 -17 L12 -10 L-5 -10 L-8 -3Z', I)
          if (i % 4 === 1) path(c, 'M-19 -9L-1 -22L18 -9Q4 -6 -19 -9Z', '#bd9459', I, 1.1)
          if (i % 4 === 3) path(c, 'M-9 -10L-21 -13L-24 -10L-9 -7 M10 -12L24 -15L22 -12L10 -9', I)
        }
        if (i % 3 === 0) path(c, 'M-6 0 q9 14 13 6 l1 -7 q-6 6 -14 1', I)
        oval(c, look * 8, -5, 1.48, 1.13, I)
        line(c, look * 7, -3, look * 10, -2, I, 1.2)
      },
      -0.18 * look,
    )
    group(
      c,
      -10,
      -46,
      1,
      () => {
        path(c, 'M-1 -5 Q-12 -3 -9 9 L10 24 L18 13 Q7 1 3 0Z', fill, I, 1.15)
        oval(c, 18, 16, 4, 3, pale, I, 1)
      },
      -0.33 * look,
    )
    group(
      c,
      10,
      -45,
      1,
      () => {
        path(c, 'M0 -6 Q7 -8 11 -1 L25 7 L21 19 Q-3 14 -3 1Z', fill, I, 1.25)
        path(c, 'M22 12L29 11L33 8L36 10L31 14L23 16Z', pale, I, 1)
      },
      0.75 - 1.55 * gesture,
    )
  })
}
function roof(c, x, y, w, h, fill, sgn = 1) {
  group(
    c,
    x,
    y,
    sgn,
    () => {
      let d = h * 0.36
      rect(c, 0, -h, w, h, sand, I, 1.25)
      for (let j = 0; j < 6; j++) {
        let p = ((w - 8) * j) / 6 + 3
        rect(c, p, -h, 4, h, clay, I, 1.15)
        rect(c, p + 5, -h * 0.74, w / 6 - 9, h * 0.49, '#625544', I, 0.9)
        for (let i = 0; i < 3; i++)
          line(c, p + 6 + i * 4, -h * 0.74, p + 6 + i * 4, -h * 0.26, '#c79469', 1)
        line(c, p, -h * 0.49, p + w / 6 - 3, -h * 0.49, '#c99b74', 1.4)
      }
      poly(
        c,
        [
          [w, 0],
          [w + d, -d * 0.57],
          [w + d, -h - d * 0.57],
          [w, -h],
        ],
        '#b9926a',
        I,
        1.2,
      )
      for (let j = 1; j < 5; j++)
        line(c, w + (d * j) / 5, (-d * 0.57 * j) / 5, w + (d * j) / 5, (-d * 0.57 * j) / 5 - h, I, 1)
      let A = [-11, -h + 5],
        B = [w + 9, -h + 5],
        D = [d * 0.68, -h - d - 10],
        C = [w + d * 0.68 - 8, -h - d - 10]
      poly(c, [D, C, [w + d + 17, -h - 5], B], stone, I, 1.3)
      poly(c, [A, B, C, D], fill, I, 1.3)
      for (let j = 0; j < w / 4 + 5; j++) {
        let p = j / (Math.ceil(w / 4) + 4)
        let X = mix(A[0], B[0], p),
          Y = mix(D[0], C[0], p)
        path(
          c,
          'M' + X + ' ' + A[1] + ' Q' + (X + 6) + ' ' + (A[1] - 1) + ' ' + Y + ' ' + D[1],
          null,
          I,
          0.8,
        )
        oval(c, X, -h + 5, 1.2, 1.1, '#bcaf8a', I, 0.6)
      }
      path(
        c,
        'M-16 ' +
          (-h - 1) +
          ' Q-10 ' +
          (-h + 9) +
          ' ' +
          (w + 10) +
          ' ' +
          (-h + 4) +
          ' L' +
          (w + d + 20) +
          ' ' +
          (-h - 7),
        null,
        I,
        2.8,
      )
      line(c, D[0] - 8, D[1] - 1, C[0] + 7, C[1] - 1, I, 3)
      for (let X of [D[0], C[0]]) oval(c, X, D[1] - 5, 2, 6, I)
    },
    0,
    1,
  )
}
function willow(c, x, y, k, seed) {
  let r = rand(seed)
  group(c, x, y, k, () => {
    path(
      c,
      'M-21 0 Q5 -33 -12 -83 L-42 -138 L-14 -113 L-6 -156 L5 -100 L44 -145 L22 -98 L52 -115 Q6 -75 14 -8 L24 0Z',
      '#80664e',
      I,
      1.5,
    )
    for (let j = 0; j < 7; j++) line(c, -10 + j * 3, -6, -8 + r() * 18, -52 - r() * 15, I, 0.8)
    for (let i = 0; i < 39; i++) {
      let a = r() * 128 - 64,
        b = -127 - r() * 45
      line(c, a * 0.47, -108, a, b, I, 1)
      let p = []
      for (let j = 0; j < 15; j++) {
        let X = a + sin(i * 0.09 + j * 0.34) * 7,
          Y = b + j * 5.1
        p.push([X, Y])
        oval(
          c,
          X + (j % 2 ? 2 : -2),
          Y,
          1.6,
          4.6,
          ['#83805a', '#5c6040', '#96905e', '#777451'][i % 4],
          I,
          0.5,
          j % 2 ? -0.6 : 0.7,
        )
      }
      poly(c, p, null, I, 0.7, false)
    }
  })
}
function city(c) {
  const r = rand(739)
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 11; i++) {
      let x = i * 145 + j * 24,
        y = 266 + j * 48 + 10 * sin(i)
      roof(c, x, y, 112 + r() * 52, 43 + r() * 30, i % 2 ? '#7b7864' : '#9a8263')
      if (i % 3 === 1) willow(c, x + 75, y, 0.46 + r() * 0.19, i * 17 + j)
    }
  }
  for (let j = 0; j < 32; j++)
    person(c, r() * 1400, 357 + r() * 31, 0.43 + r() * 0.11, j, 1 - 2 * (j % 2))
  path(c, 'M-30 388 Q350 373 750 394 L1540 379 L1540 409 Q660 419 -30 410Z', '#a98d64', I, 1)
  for (let j = 0; j < 120; j++) {
    let x = j * 13
    line(c, x, 388 + 3 * sin(j * 0.16), x, 411, I, 1.6)
    line(c, x, 404, x + 13, 404, I, 0.7)
  }
  for (let j = 0; j < 7; j++) {
    let x = j * 217
    willow(c, x, 390, 0.72 + r() * 0.15, j + 69)
    for (let h = 0; h < 6; h++)
      person(c, x + 63 + r() * 102, 379 + r() * 12, 0.46, j * 6 + h, h % 2 ? -1 : 1)
  }
  for (let i = 0; i < 150; i++) {
    let x = r() * 1400
    line(c, x, 391, x + 20 * r(), 391, '#4f3e30ba', r())
  }
}
function junk(c, x, y, k, mast) {
  group(c, x, y, k, () => {
    for (let j = 0; j < 13; j++)
      path(c, 'M' + (-139 + j * 11) + ' ' + j * 1.6 + ' q55 5 87 -1', null, '#5f6050a8', 1)
    path(c, 'M-163 -37 Q-41 -18 155 -42 L130 -3 Q8 8 -136 -1Z', '#a57448', I, 2)
    path(c, 'M-154 -29 Q-45 -13 151 -34 M-145 -15 Q-40 1 137 -19', null, I, 1.3)
    for (let j = -128; j < 134; j += 16) line(c, j, -18, j + 3, -3, I, 0.9)
    path(c, 'M-100 -32L-99 -67 Q-83 -91 -57 -89 L55 -83 Q72 -79 78 -46 L78 -34Z', '#c6a06e', I, 2)
    path(
      c,
      'M-75 -31 Q-72 -72 -94 -70 M-70 -32 Q-65 -88 -91 -76 M-55 -88 Q-26 -86 -34 -31 M46 -83 Q73 -82 69 -34',
      null,
      I,
      1.4,
    )
    for (let j = -49; j < 67; j += 7)
      path(c, 'M' + j + ' -82 Q' + (j + 15) + ' -77 ' + (j + 11) + ' -34', null, I, 0.8)
    if (mast) {
      line(c, 11, -83, 11, -210, I, 4)
      path(c, 'M-78 -190 Q-99 -150 -79 -100 L14 -94 Q-6 -151 10 -202Z', '#dfc698', I, 1.8)
      for (let i = 0; i < 6; i++)
        line(c, -80 - sin(i * 0.61) * 8, -187 + 16 * i, 7 - sin(i * 0.61) * 10, -197 + 19 * i, I, 1)
      line(c, 10, -205, -144, -35, I, 1.1)
      line(c, 10, -205, 122, -35, I, 1.1)
    }
    person(c, 107, -35, 0.81, 5, 1, 0.43)
    line(c, 119, -87, 163, 10, I, 2.5)
    person(c, -122, -35, 0.71, 1, -1, 0.22)
  })
}
const arc = (x) => 565 + 0.0005 * x * x
function bridge(c) {
  let pts = (h) => Array.from({ length: 215 }, (_, j) => [j * 8 - 856, arc(j * 8 - 856) + h])
  poly(c, [...pts(-61), ...pts(24).reverse()], sand, I, 2)
  for (let j = 0; j < 130; j++) {
    let x = j * 13 - 837
    line(c, x + 61, arc(x + 61) - 62, x, arc(x) + 20, '#6f503e90', 0.85)
  }
  for (let j of [-61, -56, 21, 27, 48, 55]) poly(c, pts(j), null, I, 2.5, false)
  for (let j = -19; j < 19; j++) {
    let x = j * 45,
      X = x + 45,
      y = arc(x),
      Y = arc(X)
    poly(
      c,
      [
        [x, y + 27],
        [X, Y + 27],
        [X, Y + 51],
        [x, y + 51],
      ],
      '#855036',
      I,
      1.4,
    )
    line(c, x, y + 43, X, Y + 34, '#d7af76', 1.8)
    line(c, x, y + 34, X, Y + 43, '#d7af76', 1.8)
    oval(c, x, y + 41, 3, 3, '#d2b075', I, 1)
  }
  for (let s of [-1, 1])
    for (let i = 0; i < 8; i++) {
      let a = (i * 56 + 36) * s,
        b = (i * 56 + 173) * s
      let y = arc(a) + 53,
        Y = arc(b) + 65 + i * 8
      poly(
        c,
        [
          [a, y],
          [b, Y],
          [b, Y + 15],
          [a, y + 14],
        ],
        '#966141',
        I,
        1.7,
      )
      line(c, a, y + 5, b, Y + 5, pale, 0.8)
      oval(c, a, y + 6, 3.6, 3.6, pale, I, 1.2)
      line(c, a, y + 12, a + 22 * s, y, I, 3)
    }
  for (let h of [-61, 26]) {
    for (let j = -17; j <= 17; j++) {
      let x = j * 49,
        y = arc(x) + h
      rect(c, x - 3, y - 34, 6, 36, '#9b6946', I, 1.3)
      oval(c, x, y - 34, 4.5, 5.6, pale, I, 1.2)
    }
    for (let n of [10, 25]) {
      poly(c, pts(h - n), null, I, 5.1, false)
      poly(c, pts(h - n), null, '#bd8859', 2.4, false)
    }
  }
}
function stall(c, x, y, k, cloth, merch) {
  group(c, x, y, k, () => {
    for (let j of [-48, 48]) line(c, j, 1, j, -84, I, 4)
    path(c, 'M-73 -68 L-34 -101 L74 -97 L61 -67Z', cloth, I, 1.6)
    for (let i = 0; i < 8; i++) {
      let x = -73 + i * 16.5
      path(c, 'M' + x + ' -68 q7 19 17 0Z', cloth, I, 1.3)
      line(c, x, -68, x * 0.76 + 21, -98, I, 0.8)
    }
    rect(c, -43, -28, 86, 25, '#8f603d', I, 1.6)
    for (let i = 0; i < 11; i++) {
      oval(c, -34 + 6 * i, -31, 5, 6, i % 2 ? '#9f552f' : pale, I, 1)
      oval(c, -27 + 5 * i, -38, 4, 5, i % 2 ? pale : '#ab7152', I, 1)
    }
    line(c, 44, -99, 44, -156, I, 3)
    rect(c, 44, -152, 29, 65, merch ? '#dbc596' : vermilion, I, 1)
    txt(c, merch ? '茶' : '酒', 59, -125, 24, merch ? I : pale, kai, 'center', 600)
  })
}
export function draw(c, { t, x, y, k, q }) {
  paper(c, '#d6c9a9', 'river')
  let center = 500 + (3 - t) * 140
  alpha(c, 0.81, () => layer(c, '06-city', city, -(t + 0.55) * 42, 1350))
  layer(
    c,
    '06-river',
    (z) => {
      let r = rand(326)
      rect(z, 0, 413, 1420, 400, grad(z, 0, 410, 0, 780, '#a59e7e80', '#a0aa9480', '#8895877a'))
      for (let i = 0; i < 1500; i++) {
        let x = r() * 1410,
          y = 410 + r() * 377
        path(
          z,
          'M' + x + ' ' + y + ' q17 -2 31 0t35 -1',
          null,
          i % 2 ? '#6e624850' : '#e3d1b492',
          0.6 + r() * 0.56,
        )
      }
    },
    -(t + 0.5) * 50,
    1410,
  )
  junk(c, 163 + 25 * t, 462 + sin(t * 2) * 1.8, 0.48, false)
  junk(c, 1024 - 81 * t, 469 + sin(t * 2.3) * 1.7, 0.51, true)
  group(c, center, 0, 1, () => {
    bridge(c)
    stall(c, -307, arc(-307) - 44, 0.91, '#ba8756', true)
    stall(c, 332, arc(332) - 41, 0.98, '#63807a', false)
    let r = rand(314)
    for (let j = 0; j < 25; j++) {
      let X = j * 43 - 512 + r() * 15
      if (Math.abs(Math.abs(X) - 320) < 32) continue
      let reaction = S(1.67 + j * 0.085, 1.89 + j * 0.085, t)
      let sx = j % 3 ? 1 : -1
      person(
        c,
        X,
        arc(X) - 33 - r() * 17,
        0.72 + r() * 0.23,
        j,
        sx * (1 - reaction) + reaction * (1.9 * S(-25, 25, x - center - X) - 0.95),
        reaction * (j % 3 === 0 ? 0.9 : 0.32),
      )
    }
    person(c, 396, arc(396) - 51, 1.01, 6, 1 - 2 * S(3.88, 4.18, t), S(3.9, 4.15, t))
  })
  let u = S(-0.04, 0.95, t) * S(6.05, 5.03, t)
  rider(c, x, mix(y, arc(x - center) - 8, u), k - 0.43 * u, q, {
    rot: Math.atan((x - center) * 0.001) * u,
    ink: '#36291e',
    body: '#fff3d9',
    shade: '#bca782',
    beak: '#d4964a',
    sac: '#b35236',
    bike: '#82371d',
    metal: '#d4b66d',
    lw: 3.1,
    spokes: 14,
    shadow: '#46322477',
    face(z) {
      path(z, 'M-24 -278 Q-4 -293 27 -313 L81 -276 Q21 -270 -24 -278Z', '#bb8748', I, 2)
      for (let i = -4; i < 6; i++) line(z, 26, -309, 22 + 10 * i, -277, I, 0.9)
      path(z, 'M-25 -278 Q25 -266 80 -276 L80 -271 Q22 -262 -25 -272Z', sand, I, 1.3)
    },
    plumage(z) {
      path(z, 'M-9 -223 L-59 -226 L-92 -203 L-56 -212 L-92 -193 L-44 -198 L8 -213Z', vermilion, I, 1.9)
      path(z, 'M-8 -224 Q12 -216 28 -226 L29 -214 Q10 -204 -9 -215Z', vermilion, I, 1.8)
    },
  })
  junk(c, center * 0.62 + 32, 772 + sin(t * 2) * 2, 0.71, false)
  grain(c, 0.09)
  vignette(c, 0.15)
}

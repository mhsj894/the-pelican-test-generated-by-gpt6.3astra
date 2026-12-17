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
  bake,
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
    oval(c, -5, 0, 22, 3.6, '#56372238')
    path(c, 'M-4 -25 L-6 -1 -15 0 M5 -18 L8 -2 17 -1', null, I, 4)
    path(c, 'M-8 -55 Q-18 -55 -15 -41 L-21 -6 Q-4 -1 17 -8 Q18 -33 10 -54 L5 -57Z', fill, I, 1.35)
    path(
      c,
      'M-9 -55 L1 -38 L9 -55 M-16 -28 L13 -29 M-8 -24 L-12 -7 M2 -21 L6 -7 M10 -20 L12 -12',
      null,
      I,
      1.15,
    )
    path(c, 'M-11 -53 Q-4 -48 7 -54 L0 -42 L-8 -47 M-15 -30 L12 -31', null, '#e9d5a8', 1.12)
    path(c, 'M-13 -47 L-17 -8 L-7 -8 L-3 -47Z', '#70422d38')
    rect(c, -4, -62, 9, 10, '#d2b08a', I, 1.06)
    group(
      c,
      1.9 * look,
      -61 - gesture * 2,
      1,
      () => {
        const hair = '#342b24'
        path(c, 'M-8 -10Q-5 -16 7 -11L10 -3Q9 6 2 9L-5 7Q-12 3 -8 -10Z', '#f0d7ad', I, 1.3)
        group(c, look * 2, 0, 1, () => {
          for (let d of [-1, 1]) {
            let E = d * 3.5 + look * 2.3,
              h = 2 - 0.8 * Math.abs(look)
            line(c, E - h, -4, E + h, -4.1, hair, 1.02)
            oval(c, E + 0.6 * look, -2, 1.18, 0.91, hair)
          }
          path(c, 'M0 -2l' + 2.3 * look + ' 3l' + -1.9 * look + ' 1', null, I, 0.91)
          oval(c, look * 2, 4, 1.77, 0.51 + gesture, '#853d2b')
        })
        path(c, 'M-10 0Q-12 -14 0 -15Q13 -15 10 -2L6 -9Q0 -7 -6 -9Z', hair)
        if (i % 4 === 0) {
          oval(c, -3 * look, -13, 6.5, 5.6, hair)
          line(c, -11, -11, 7, -14, '#a16f3b', 1.2)
          oval(c, -9, -12, 2.7, 2.6, vermilion)
        } else if (i % 4 === 1) {
          path(c, 'M-19 -7L-1 -20L18 -7Q4 -4 -19 -7Z', '#bd9459', I, 1.1)
          for (let j = 0; j < 5; j++) line(c, -1, -19, -15 + j * 7, -7, I, 0.58)
        } else {
          path(c, 'M-11 -7 L-9 -16 Q1 -20 9 -16 L11 -7Z', hair)
          if (i % 4 === 3) path(c, 'M-9 -9L-21 -12L-24 -9L-9 -6 M10 -9L24 -12L22 -9L10 -6', hair)
        }
        if (i % 5 === 3) path(c, 'M-8 1q6 12 14 12l3 -13Q5 11 -8 1', hair)
      },
      look * (-0.12 - 0.13 * gesture),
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
      0.75 - 1.65 * gesture,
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
function junk(c, x, y, k, mast, t = 0) {
  group(c, x, y, k, () => {
    oval(c, 0, 5, 141, 10, '#5c4b3830')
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
    let sweep = 19 * sin(t * 4)
    line(c, 119, -87, 163 + sweep, 10, I, 2.5)
    line(c, 119, -87, 125, -62, pale, 0.6)
    for (let n = 0; n < 3; n++)
      oval(
        c,
        163 + sweep,
        10 + n * 1.8,
        6 + n * 5,
        1.4 + n * 0.6,
        null,
        n === 0 ? pale : '#65472d74',
        0.8,
      )
    if (mast) path(c, 'M11 -210q-16 -5 -36 ' + 7 * sin(t * 4) + 'l9 6l-12 8l39 -6Z', vermilion, I, 1)
    person(c, -122, -35, 0.71, 1, -1, 0.22)
  })
}
const arc = (x) => 565 + 0.0005 * x * x
function bridge(c) {
  let rng = rand(679)
  let pts = (h) => Array.from({ length: 215 }, (_, j) => [j * 8 - 856, arc(j * 8 - 856) + h])
  poly(
    c,
    [...pts(-61), ...pts(24).reverse()],
    grad(c, -90, 518, -91, 689, '#bfa67c', '#e2c79b', '#d6af76'),
    I,
    2,
  )
  for (let j = 0; j < 130; j++) {
    let x = j * 13 - 837
    line(c, x + 61, arc(x + 61) - 62, x, arc(x) + 20, '#6f503e90', 0.85)
    for (let i = 0; i < 8; i++) {
      let u = rng() * 0.85,
        X = x + u * 61 + 1 + rng() * 9,
        h = arc(X) + 17 - 82 * u
      line(c, X, h, X + 6, h - 8 + 0.006 * X, i % 2 ? '#5938274a' : '#f7e6b978', 0.64)
    }
    oval(c, x + 3, arc(x) + 18, 1.4, 0.8, I)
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
  poly(c, [...pts(48), ...pts(82).reverse()], '#734629', I, 1.2)
  poly(c, pts(70), null, '#d2a36a', 1, false)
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
// The bridge moves as a single layer. Keep its original vector paths for frame export.
function drawBridge(c) {
  if (!window.previewMode) return bridge(c)
  // Align the crop with the 1080p pixel grid and leave room for the gate zoom.
  const left = -875, top = 443.75, width = 1800, height = 350
  const deck = bake('06-bridge', (z) => {
    z.translate(-left, 0)
    bridge(z)
  }, width, height, 1.92, top)
  c.drawImage(deck, left, top, width, height)
}
function stall(c, x, y, k, cloth, merch, t) {
  group(c, x, y, k, () => {
    oval(c, 0, 0, 66, 5, '#6e341c58')
    let reaction = S(merch ? 1.43 : 4.42, merch ? 1.69 : 4.73, t)
    person(c, -4, -4, 0.77, merch ? 2 : 8, 1 - 2 * reaction, reaction)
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
    for (let j of [-43, -31, -19, -7, 5, 17, 29, 41]) line(c, j, -27, j, -6, '#d5a576', 0.7)
    for (let j of [-38, 40]) {
      oval(c, j, -52, 8, 11, '#903e27', I, 1.6)
      line(c, j, -38, j, -65, I, 1)
      line(c, j - 2, -59, j - 2, -45, pale, 1)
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
  junk(c, 163 + 25 * t, 462 + sin(t * 2) * 1.8, 0.48, false, t)
  junk(c, 1024 - 81 * t, 469 + sin(t * 2.3) * 1.7, 0.51, true, t)
  for (let j = 0; j < 3; j++) {
    let dx = 531 + 183 * j - t * 108,
      dy = 443 + 14 * sin(3 * t + j) + j * 22
    group(c, dx, dy, 0.51 + 0.11 * j, () => {
      path(c, 'M-23 4Q-6 -7 9 -3 L19 1 L8 2 Q2 6 -7 3 L-17 9 L-15 4Z', I)
      group(
        c,
        0,
        0,
        1,
        () => path(c, 'M3 -1Q-13 -36 -32 -33 Q-18 -29 -12 -4L0 3Z', I),
        0.88 * cos(t * TAU * 1.5 + j),
      )
    })
  }
  group(c, center, 0, 1, () => {
    drawBridge(c)
    stall(c, -307, arc(-307) - 44, 0.91, '#ba8756', true, t)
    stall(c, 332, arc(332) - 41, 0.98, '#63807a', false, t)
    let r = rand(314)
    for (let j = 0; j < 25; j++) {
      let X = j * 43 - 512 + r() * 10
      if (Math.abs(Math.abs(X) - 320) < 62 || Math.abs(X + 121) < 26 || Math.abs(X - 396) < 21) continue
      let reaction = S(0.56 + j * 0.174, 0.86 + j * 0.174, t)
      let sx = j % 2 ? 1 : -1
      person(
        c,
        X,
        arc(X) - 33 - r() * 17,
        0.74 + r() * 0.19,
        j,
        sx * (1 - reaction) + reaction * (1.9 * S(-25, 25, x - center - X) - 0.95),
        reaction * (j % 3 === 0 ? 0.9 : 0.32),
      )
    }
    // A boy on the far side tries to match the spinning wheels with a toy pinwheel.
    let look = 2 * S(-46, 46, x - center + 121) - 1
    group(c, -121, arc(-121) - 29, 0.88, () => {
      person(c, 0, 0, 0.83, 7, look, 0.72)
      line(c, 25, -28, 29, -75, I, 1.84)
      group(
        c,
        29,
        -75,
        1,
        () => {
          for (let j = 0; j < 4; j++)
            group(
              c,
              0,
              0,
              1,
              () => path(c, 'M0 0Q-17 -4 -14 -15L5 -11Z', j % 2 ? vermilion : pale, I, 1),
              (j * pi) / 2,
            )
          oval(c, 0, 0, 3, 3, clay, I, 1)
        },
        t * 0.7 + Math.PI * 8 * S(1.67, 4.32, t),
      )
    })
    person(c, 396, arc(396) - 51, 1.01, 6, 1 - 2 * S(3.88, 4.18, t), S(3.9, 4.15, t))
  })
  let u = S(0.17, 1.02, t) * S(5.83, 4.98, t)
  rider(c, x, mix(y, arc(x - center) - 8, u), k - 0.403 * u, q, {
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
    eyeStyle: false,
    headShift: 0,
    face(z) {
      path(z, 'M11 -260Q27 -276 44 -263 Q38 -253 25 -254 Z', '#ede6bb', I, 1.93)
      oval(z, 31, -260, 4.7, 4.7, '#201c14')
      oval(z, 32.8, -261, 1.6, 1.6, pale)
      line(z, 2, -273, 13, -231, I, 1.4)
      path(z, 'M13 -231Q16 -247 12 -271 M10 -231q4 4 7 -2', null, I, 1.15)
      path(z, 'M-24 -278 Q-4 -293 27 -313 L81 -276 Q21 -270 -24 -278Z', '#bb8748', I, 2)
      for (let i = -4; i < 6; i++) line(z, 26, -309, 22 + 10 * i, -277, I, 0.9)
      path(z, 'M-25 -278 Q25 -266 80 -276 L80 -271 Q22 -262 -25 -272Z', sand, I, 1.3)
    },
    bodyHatch(z) {
      for (let j = 0; j < 11; j++) path(z, 'M' + (-5 + j * 3) + ' -215 q5 11 1 25', null, '#876844', 0.83)
    },
    pouchHatch(z) {
      for (let j = 0; j < 17; j++) line(z, 65 + j * 6, -207, 78 + j * 6, -226, '#e99d5d', 1)
    },
    plumage(z) {
      group(
        z,
        -8,
        -217,
        1,
        () => {
          path(z, 'M1 -6Q-33 -18 -84 14L-49 2L-83 24Q-47 22 12 4Z', vermilion, I, 1.86)
          path(z, 'M-50 7L-22 0 M-66 20L-11 4', null, pale, 1)
        },
        0.126 * sin(t * 7),
      )
      path(z, 'M-8 -224 Q12 -216 28 -226 L29 -214 Q10 -204 -9 -215Z', vermilion, I, 1.8)
    },
  })
  junk(c, center * 0.62 + 32, 772 + sin(t * 2) * 2, 0.71, false, t)
  grain(c, 0.09)
  vignette(c, 0.15)
}

import {
  TAU,
  S,
  rand,
  sin,
  cos,
  group,
  alpha,
  rect,
  poly,
  path,
  line,
  oval,
  grad,
  grain,
  vignette,
  layer,
  bake,
  clamp,
  txt,
  kai,
} from '../kit/index.js'
import { paper, ink, wash } from '../kit/ink.js'
import { rider } from '../rig/bird.js'
const black = '#222b26',
  paperwhite = '#e7e0ca'
function pine(c, x, y, k, r, shade = black) {
  group(c, x, y, k, () => {
    let t = r() - 0.48
    ink(
      c,
      [
        [0, 0],
        [-3, -14],
        [4, -25],
        [4 + 9 * t, -42],
        [14 * t, -60],
      ],
      3,
      shade,
      17,
    )
    for (let j = 0; j < 9; j++) {
      let a = j * 4.3 + 21,
        f = j % 2 ? -1 : 1,
        X = f * (56 - a) * (0.4 + 0.46 * r()) + t * 10
      poly(
        c,
        [
          [4, -a + 4],
          [X * 0.7, -a - 5],
          [X, -a - 2],
        ],
        null,
        shade,
        1,
        false,
      )
      for (let i = 0; i < 32; i++)
        line(c, X, -a - 4, X + (r() - 0.5) * (57 - a) * 0.8, -a - r() * 9, shade, 0.54)
    }
  })
}
function mountain(c, x, y, w, h, s, seed) {
  let r = rand(seed),
    tone = (a) => 'rgba(37,49,42,' + a * s + ')'
  function summit(u) {
    return (
      y +
      h *
        (0.67 * Math.abs(u) ** 3 +
          0.028 * sin(11 * u + seed) +
          0.014 * sin(41 * u) +
          0.031 * sin(23 * u) +
          0.008 * sin(93 * u + 37) +
          0.13 * (u + 1) * 0.3)
    )
  }
  let top = Array.from({ length: 240 }, (_, i) => {
    let u = i / 120 - 1
    return [x + w * u, summit(u) + r() * 5]
  })
  c.save()
  poly(c, [...top, [x + w, y + h], [x - w, y + h]], paperwhite)
  c.clip()
  rect(c, x - w, y - 50, w * 2, h + 55, grad(c, 0, y, 0, y + h, tone(0.69), tone(0.29), tone(0.03)))
  for (let j = 0; j < 65; j++) {
    let u = r() * 2 - 1,
      px = x + w * u,
      py = summit(u),
      k = r(),
      l = h * (0.35 + 0.65 * r())
    let edge = [],
      dx = r() - 0.5
    for (let a = 0; a <= 20; a++)
      edge.push([px + dx * 1.2 * a + sin(a * 0.8) * 6 + r() * 5, py + (a * l) / 20])
    poly(
      c,
      [...edge, ...edge.map(([x, y], i) => [x + 5 + k * w * 0.16, y - i]).reverse()],
      grad(c, px, py, px + w * 0.13, py, tone(r() * 0.51), '#2b332100'),
    )
    ink(c, edge, 0.4 + r() * 2, tone(0.62), j, 1)
    for (let i = 0; i < 76; i++) {
      let [a, b] = edge[Math.floor(r() * 19)],
        X = a + r() ** 2 * 32,
        Y = b + r() * 21,
        dh = r() * r() * 13 + 1
      poly(
        c,
        [
          [X, Y],
          [X + r() * 2, Y + dh * 0.42],
          [X - r() * 3, Y + dh],
        ],
        null,
        tone(0.18 + r() * 0.65),
        0.3 + r() * 1.24,
        false,
      )
    }
  }
  rect(c, x - w, y, w * 2, h, grad(c, 0, y + 0.46 * h, 0, y + h, '#e7e0ca00', paperwhite))
  c.restore()
  ink(c, top, 2, tone(0.9), seed, 0.7)
  for (let j = 0; j < 110; j++) {
    let [a, b] = top[Math.floor(r() * 233)]
    if (j % 9 === 0) pine(c, a, b, 0.09 + r() * 0.14, r, tone(0.64))
    for (let i = 0; i < 17; i++) oval(c, a + r() * 9, b - r() * 8, 2 * r(), 2 * r(), tone(0.45))
  }
}
function world(c) {
  let r = rand(276)
  paper(c, paperwhite)
  mountain(c, 802, 305, 260, 280, 0.52, 77)
  mountain(c, 214, 363, 187, 224, 0.56, 2)
  mountain(c, 496, 235, 219, 367, 0.96, 19)
  mountain(c, 378, 310, 98, 252, 0.73, 31)
  mountain(c, 693, 419, 119, 173, 0.74, 11)
  path(c, 'M606 349 Q595 391 612 440 L603 485 Q594 528 589 542', null, '#fffce8cc', 2.4)
  path(c, 'M610 342 Q597 388 616 439 L612 482', null, '#fffce899', 0.85)
  for (let i = 0; i < 155; i++)
    wash(c, 1000 * r(), 516 + r() * 58, 56 + r() * 110, 5 + r() * 14, '#fcf7e5', i, 0.035)
  let bank = Array.from({ length: 302 }, (_, i) => [
    i * 3.4,
    599 + sin(i * 3.4 * 0.02) * 10 + sin(i * 0.3) * 2 + sin(i * 5) * 1.3,
  ])
  poly(c, [...bank, [1010, 631], [0, 633]], grad(c, 0, 586, 0, 627, '#4a5142', '#8e9381', '#ded7bd'))
  ink(c, bank, 1.6, black, 11)
  for (let i = 0; i < 1700; i++) {
    let [x, y] = bank[Math.floor(300 * r())]
    oval(c, x + r() * 4, y - 7 + r() * 11, r() * 5, 1.1 + r() * 2, '#212f262e')
  }
  for (let i = 0; i < 30; i++) {
    let x = r() * 1000
    pine(c, x, 604 + sin(x * 0.02) * 10, 0.2 + r() * 0.48, r, '#535c4b')
  }
  for (let i = 0; i < 180; i++) {
    let x = r() * 1050
    line(c, x, 610 + i * 0.65, x + r() * 60, 610 + i * 0.65, '#484e3939', r() * 0.8)
  }
  for (let [x, y, s] of [
    [785, 592, 0.81],
    [818, 600, 0.69],
    [179, 588, 0.82],
  ]) {
    group(c, x, y, s, () => {
      for (let j = 0; j < 3; j++)
        group(c, 0, -15 * j, 1 - 0.11 * j, () => {
          rect(c, -15, -16, 30, 17, '#bca782', black, 1)
          for (let i = -12; i < 15; i += 6) rect(c, i, -14, 2.5, 14, black)
          path(c, 'M-29 -13 Q-10 -14 0 -28 Q14 -12 29 -13 Q18 -9 -21 -9Z', black)
        })
    })
  }
  grain(c, 0.085)
}
function foreground(c) {
  let r = rand(824)
  rect(c, 0, 704, 1090, 70, '#323c33')
  for (let i = 0; i < 88; i++) {
    let x = r() * 1000,
      y = 674 + r() * 110,
      a = Math.abs(x - 500)
    if (a > 320) y -= 0.7 * (a - 320)
    let w = 20 + r() * 59,
      h = 22 + r() * 51
    let pts = [
      [x - w, y + h],
      [x - w * 0.62, y + 4],
      [x - w * 0.35, y],
      [x + w * 0.56, y + 6],
      [x + w, y + h],
      [x + w, 800],
      [x - w, 800],
    ]
    poly(c, pts, grad(c, x, y, x, y + h, '#777c67', '#202c28'), black, 1.5)
    for (let j = 0; j < 95; j++) {
      let u = r() * w * 1.1 - w * 0.6,
        v = r() * h * 0.6
      line(c, x + u, y + v + 5, x + u + r() * 9, y + v + r() * 17 + 6, '#151e1a6c', 0.65)
    }
    if (a > 270 && i % 4 === 0) pine(c, x, y + 2, 0.7 + r() * 1.25, r)
  }
  for (let x of [213, 249, 737, 775, 910, 90]) pine(c, x, 704, 1 + r() * 2.8, r)
}
export function draw(c, { t, x, y, q, k }) {
  let inView = S(-0.08, 0.51, t) * S(6.08, 5.44, t),
    zoom = S(1.46, 3.64, t) * S(5.4, 4.5, t)
  let z = 1 + zoom * 3.38,
    down = zoom * 145
  group(c, 500, 500, z, () => {
    c.translate(-500, -500 - down)
    layer(c, 'song-peaks', world)
    let r = rand(842)
    for (let i = 0; i < 6; i++)
      path(
        c,
        'M' +
          (670 + i * 18 - 11 * t) +
          ' ' +
          (326 + sin(i * 0.93) * 14) +
          ' q5 ' +
          (-3 + sin(t * 4 + i) * 3) +
          ' 7 1 q3 -6 8 -5',
        null,
        black,
        0.85,
      )
    let X = 500 + (x - 500) * (1 - 0.78 * inView),
      Y = 660
    group(c, -t * 12, 0, 1, () => {
      let a = []
      for (let j = 0; j < 120; j++) {
        a.push([j * 10, 661 + 1.4 * sin(j * 0.25) + r() * 0.9])
      }
      poly(c, [...a, [1200, 686], [0, 687]], '#cfc5a7')
      ink(c, a, 1.8, black, 44)
      for (let j = 0; j < 320; j++) {
        let X = r() * 1200,
          Y = 664 + r() * 10
        line(c, X, Y, X + r() * 8, Y + r() * 2, '#4d4c3f80', 0.4)
      }
    })
    rider(c, X, Y, k * (1 - 0.895 * inView + 0.038 * zoom), q, {
      ink: '#1a231e',
      shade: '#77745c',
      body: '#f6edd3',
      beak: '#c3ad82',
      sac: '#928056',
      bike: '#503a24',
      metal: '#ded4b6',
      spokes: 9,
      lw: 3,
      shadow: '#392c1e55',
    })
    layer(c, 'song-pines', foreground, -t * 7, 1060)
  })
  grain(c, 0.11)
  vignette(c, 0.18)
}

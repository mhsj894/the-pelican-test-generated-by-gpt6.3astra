import {
  back,
  layer,
  group,
  alpha,
  rect,
  path,
  grad,
  grain,
  vignette,
  rand,
  S,
  sin,
  cos,
  line,
  oval,
  poly,
  TAU,
} from '../kit/index.js'
import { stencil, electric } from '../rig/light.js'
function wall(c) {
  back(c, '#2e2b27')
  let r = rand(83)
  rect(
    c,
    0,
    215,
    1430,
    570,
    grad(c, 100, 245, 925, 690, '#3a3732', '#87857a', '#ebe3c7', '#625f56', '#2f2e2d'),
  )
  for (let i = 0; i < 3500; i++)
    oval(c, r() * 1430, 219 + r() * 565, 25 * r(), r() * 7, i % 2 ? '#09070508' : '#fff8db08')
  for (let i = 0; i < 9; i++) {
    let x = i * 212
    poly(
      c,
      [
        [x, 215],
        [x + 33, 215],
        [x - 125, 790],
        [x - 158, 790],
      ],
      '#12141468',
    )
  }
  path(c, 'M0 580 L1240 186 L1247 202 L0 630Z', '#1715146e')
  path(c, 'M40 780 L1227 340 L1245 373 L170 780Z', '#1715145e')
  for (let i = 0; i < 17; i++) {
    let x = r() * 1420,
      y = r() * 566 + 215
    for (let j = 0; j < 19; j++) {
      let a = x + r() * 20 - 8,
        b = y + r() * 6
      line(c, x, y, a, b, '#1d161526', r() * 1.6)
      x = a
      y = b
    }
  }
  grain(c, 0.18)
}
export function draw(c, { x, t, q, k }) {
  let u = S(-0.01, 1.2, t) * S(5.66, 4.5, t),
    p = 50 + t * 49,
    Y = 660 + ((3 - t) * 33 - 8) * u,
    rot = -0.25 * u,
    X = x - 120 * u + u * 50 * t
  layer(c, '14wall', wall, -p, 1430)
  let r = rand(59)
  for (let j = -5; j < 23; j++) {
    let a = j * 82 - p,
      b = 860 - j * 24 + (p - 112) * 0.29
    rect(c, a, b, 83, 530, '#1a1917')
    rect(c, a - 4, b, 87, 5, '#0d0c0a')
    rect(c, a - 4, b + 1, 84, 1, '#afa392')
    if (j % 2 === 0) {
      group(c, a, b, 1, () => {
        path(c, 'M-4 0 L-4 -39 Q-17 -49 -6 -55 L-5 -78 H6 L7 -55 Q17 -49 4 -39 L5 0Z', '#181714')
      })
    }
  }
  path(c, 'M0 747 L1000 455 L1000 467 L0 760Z', '#171615')
  line(c, 0, 746, 1000, 454, '#a69a83', 1.7)
  let scale = k * (1 + 0.15 * u)
  group(c, 0, 0, 1, () => {
    c.shadowBlur = 9
    c.shadowColor = '#0c0b09'
    stencil(c, X, Y, scale, q, '#0c0b0b', false, rot)
  })
  alpha(c, 0.14 + 0.04 * sin(80 * t), () => back(c, '#ffffed'))
  grain(c, 0.18, 300 + (Math.floor((t + 10) * 19) % 5))
  for (let j = 0; j < 5; j++) {
    let x = j * 275 + 24 * sin(j + t * 2) + sin(t * 94) * 2
    line(c, x, 219, x + 3, 781, '#fff9df35', r())
  }
  vignette(c, 0.95)
  let v = S(5.79, 6, t)
  alpha(c, v, () => {
    c.save()
    c.beginPath()
    c.rect(0, 665 - 310 * v, 1000, 390)
    c.clip()
    electric(c, X, Y, scale, q, rot)
    c.restore()
  })
}

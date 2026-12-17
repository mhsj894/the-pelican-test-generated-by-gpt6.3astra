import {
  back,
  layer,
  group,
  alpha,
  rect,
  path,
  grad,
  grain,
  grainTile,
  vignette,
  rand,
  S,
  sin,
  cos,
  line,
  oval,
  poly,
  TAU,
  mix,
} from '../kit/index.js'
import { stencil, electric } from '../rig/light.js'

const black = '#0b0a0b'
function wall(c) {
  // The film cycles five different grain patterns, including during the gates.
  if (window.previewMode) for (let i = 0; i < 5; i++) grainTile(300 + i)
  let r = rand(83)
  rect(c, 0, 210, 1600, 580, grad(c, 0, 215, 0, 782, '#0a0b0d', '#514d47', '#161413'))
  // A canted lancet of light cast by a window outside the frame.
  group(c, 740, 253, 1, () => {
    c.transform(1, -0.21, -0.27, 1, 0, 0)
    let opening = 'M-644 875 V324 Q-626 17 0 -123 Q633 -2 644 324 V875Z'
    c.shadowColor = '#ffeeba'
    c.shadowBlur = 52
    path(c, opening, '#fff5de')
    c.shadowBlur = 0
    c.save()
    c.clip(new Path2D(opening))
    let g = c.createRadialGradient(10, 264, 96, 10, 264, 708)
    g.addColorStop(0, '#fff6d9')
    g.addColorStop(0.48, '#e6dbbd')
    g.addColorStop(0.84, '#948973')
    g.addColorStop(1, '#6e6655')
    rect(c, -654, -150, 1320, 1050, g)
    for (let d of [-1, 1])
      group(
        c,
        0,
        0,
        d,
        () => {
          const pen = '#201e1cd9'
          path(c, 'M123 784V305 Q123 138 322 32 Q526 151 526 315V791', null, pen, 24)
          path(
            c,
            'M124 339 Q127 199 218 164 Q312 208 322 336 Q329 206 415 165 Q515 217 526 333 M322 318 V784',
            null,
            pen,
            12,
          )
          oval(c, 322, 168, 40, 40, null, pen, 11)
          for (let i = 0; i < 4; i++)
            oval(c, 322 + 19 * cos((i * TAU) / 4), 168 + 19 * sin((i * TAU) / 4), 15, 15, null, pen, 6)
          for (let i = 0; i < 5; i++) line(c, 112, 337 + i * 103, 526, 337 + i * 103, '#25211e90', 4)
        },
        0,
        1,
      )
    c.restore()
  })
  for (let i = 0; i < 4600; i++)
    oval(c, r() * 1600, 219 + r() * 565, 16 * r(), r() * 5, i % 2 ? '#0907050c' : '#fff8db0b')
  for (let j = 0; j < 52; j++) {
    let x = r() * 1550,
      y = 214 + r() * 532
    for (let i = 0; i < 27; i++) {
      let a = x + r() * 17 - 10,
        b = y + r() * 8
      line(c, x, y, a, b, '#21191236', r() * 1.36)
      if (r() > 0.8) line(c, x, y, x + 15, y + 8, '#21191239', 0.73)
      x = a
      y = b
    }
  }
  grain(c, 0.16)
}
function stairs(c, X, Y, tilt, p) {
  let slope = Math.tan(tilt),
    at = (x) => Y + (x - X) * slope
  for (let i = -4; i <= 44; i++) {
    let x = i * 63 - p,
      b = at(x) + 100
    if (x < -99 || x > 1010) continue
    rect(c, x, b, 64, 510, grad(c, x, b, x, b + 86, '#110f0e', '#28241f', '#0e0e0e'))
    rect(c, x - 3, b, 68, 8, black)
    line(c, x - 3, b, x + 61, b, '#d6c9ae', 1.6)
    if (i % 2 === 0) {
      group(c, x, b, 1, () => {
        path(
          c,
          'M-11 1 L-7 -11 L-4 -18 L-5 -36 Q-19 -49 -6 -56 L-4 -71 L-9 -78 L-5 -92 H6 L11 -78 L5 -71 L7 -56 Q21 -49 6 -36 L6 -18 L10 -12 L13 1Z',
          black,
        )
        path(c, 'M-8 -43 Q-13 -50 -5 -54 L-4 -72 M-8 -8 L-5 -17', null, '#b3a78e', 1)
        for (let b of [-72, -54, -39, -18]) rect(c, -9, b, 20, 4, black)
      })
    }
  }
  group(
    c,
    X,
    Y,
    1,
    () => {
      rect(c, -1150, 0, 2300, 14, grad(c, 0, 0, 0, 14, '#050504', '#302a22', '#050504'))
      line(c, -1150, 2, 1150, 2, '#c4b89f', 1.24)
      line(c, -1150, 15, 1150, 15, black, 3.6)
    },
    tilt,
  )
}
function cat(c, t) {
  const jump = S(2.48, 3.23, t),
    squat = S(2.02, 2.39, t) * S(2.67, 2.49, t)
  // The startled cat tucks its forepaws, stretches out and clears the rail.
  const air = sin(jump * Math.PI)
  group(
    c,
    0,
    -122 * air,
    1,
    () => {
      path(c, 'M29 -13 C80 -82 72 ' + (-113 + 14 * sin(5 * t)) + ' 56 -93 Q51 -85 58 -78', null, black, 8)
      if (air > 0) {
        path(
          c,
          'M17 -31 Q' + (18 + air * 27) + ' -9 ' + (25 + air * 45) + ' ' + (-8 - air * 13) + ' l8 1',
          null,
          black,
          9 * air,
        )
        path(
          c,
          'M15 -28 Q' + (25 + air * 12) + ' -5 ' + (24 + air * 34) + ' ' + (-3 - air * 3) + ' l7 -1',
          null,
          black,
          7 * air,
        )
        path(
          c,
          'M-13 -37 Q' + (-10 - air * 31) + ' -2 ' + (-21 + air * 27) + ' ' + (-3 - air * 8),
          null,
          black,
          8 * air,
        )
      }
      group(
        c,
        0,
        0,
        1,
        () => {
          path(
            c,
            'M-22 0 Q-34 -3 -19 -11 L-16 -49 Q-36 -58 -35 -70 L-32 -90 L-21 -79 L-8 -80 L4 -90 L3 -67 Q8 -48 25 -40 Q57 -26 43 -4 L36 0 L8 0 Q-6 -6 18 -9 Q4 -18 -6 -37 L-7 0Z',
            black,
            black,
            2,
          )
          for (let x of [-24, -11]) {
            oval(c, x, -65, 4 + air, 2.8 + air * 2, '#fff2c3', null, 0, x === -24 ? 0.23 : -0.23)
            oval(c, x - 1, -65, 1.1, 2.9, black)
          }
          for (let h of [-2, 2]) line(c, -26, -58, -48, -58 + h, black, 1.1)
        },
        0.1 * jump,
        1 - 0.32 * squat,
      )
    },
    0.32 * air,
  )
}
export function draw(c, { x, t, q, k }) {
  let u = S(0.08, 1.32, t) * S(5.74, 4.43, t)
  let X = x + (t - 3) * 51 * u,
    Y = 660 + (625 - 660 - (t - 3) * 34) * u
  let rot = -0.302 * u,
    scale = k * (1 + 0.085 * u),
    p = 53 * (t + 0.5)
  layer(c, '14wall', wall, -p, 1600)
  const travel = 199 * (t + 0.5) + 500 - X
  stairs(c, X, Y, rot, travel)
  if (t < 3.26) {
    let a = 1360 - travel + 498 * S(2.44, 3.24, t)
    group(c, a, Y + (a - X) * Math.tan(rot), 1, () => cat(c, t), rot)
  }
  // Both tyre envelopes touch the top of the handrail.
  group(c, 0, 0, 1, () => {
    c.shadowBlur = 0
    alpha(c, 0.19, () => stencil(c, X - 1.8, Y + 1.8, scale, q, black, false, rot))
    stencil(c, X, Y, scale, q, black, false, rot)
  })
  let r = rand(83)
  alpha(c, 0.063 + 0.031 * sin(80 * t), () => back(c, '#fff7d8'))
  grain(c, 0.16, 300 + (Math.floor((t + 10) * 19) % 5))
  for (let j = 0; j < 5; j++) {
    let x = j * 275 + 24 * sin(j + t * 2) + sin(t * 94) * 2
    line(c, x, 219, x + 3, 781, '#fff9df35', r())
  }
  vignette(c, 0.84)
  let v = S(5.57, 5.93, t)
  alpha(c, 0.62 * v, () => back(c, '#0c1814'))
  alpha(c, S(5.57, 5.73, t), () => {
    c.beginPath()
    c.rect(0, 673 - 332 * v, 1000, 400)
    c.clip()
    electric(c, X, Y, scale, q, rot)
    line(c, X - 160, 673 - 332 * v, X + 165, 673 - 332 * v, 'rgba(99,255,158,' + 0.74 * (1 - v) + ')', 1)
  })
}

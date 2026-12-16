import { scenes, frame, clock, start } from '../beat/timeline.js'
import {
  TAU,
  clamp,
  alpha,
  group,
  back,
  canvas,
  ctx,
  grad,
  rect,
  oval,
  txt,
  path,
  line,
  S,
  TOP,
  BOT,
  pi,
  sin,
  cos,
} from '../kit/index.js'
import { rider } from '../rig/bird.js'
import { card } from './cards.js'
import { draw as intro } from '../scenes/00.js'
import { draw as end } from '../scenes/21.js'
import { list } from 'scene-list'
function sample(c, f) {
  back(c, 'hsl(' + f.i * 38 + ' 23% 75%)')
  for (let j = 0; j < 16; j++) {
    let x = j * 85 - (((f.pan % 85) + 85) % 85)
    rect(c, x, 565, 7, 90, '#161f2444')
    oval(c, x, 505, 32, 74, '#17272b33')
  }
  line(c, 0, 661, 1000, 661, '#594031', 4)
  rider(c, f.x, f.y, f.k, f.q)
}
const gallery = []
function scene(c, i, t, titles = true) {
  c.save()
  c.lineCap = c.lineJoin = 'round'
  if (i === 0) intro(c, { t })
  else if (i === 21) {
    while (gallery.length < 20) {
      let j = gallery.length + 1,
        b = j === 20 ? canvas(1920, 1080) : canvas(480, 270),
        z = ctx(b)
      z.scale(b.width / 1000, b.width / 1000)
      z.translate(0, -TOP)
      scene(z, j, { 2: 3.2, 5: 4.23, 15: 3.83, 16: 2.91, 19: 3.1, 20: 6 }[j] || 3, false)
      gallery.push(b)
    }
    end(c, { t }, gallery)
  } else {
    let f = frame(i, t)
    ;(list[i] || sample)(c, f)
    if (titles) card(c, f)
  }
  c.restore()
}
function gate(c, x, i, u) {
  let electric = i === 15,
    a = electric ? '#66ffae' : '#f5d289',
    h = electric ? '#0d392d' : '#48301b'
  group(c, x, 500, 1, () => {
    for (let d of [-1, 1]) {
      rect(
        c,
        d < 0 ? -70 : 16,
        -320,
        54,
        640,
        grad(c, d * 16, 0, d * 70, 0, electric ? '#76fda137' : '#1a060881', '#10080000'),
      )
    }
    c.shadowBlur = 22
    c.shadowColor = electric ? a : '#150901ab'
    rect(c, -19, -316, 38, 632, grad(c, -18, 0, 18, 0, h, a, h, a, h))
    c.shadowBlur = 0
    for (let d of [-1, 1]) {
      line(c, d * 14, -310, d * 14, 310, a, 1.6)
      path(c, 'M' + d * 17 + ' -245 l' + d * 105 + ' -62 H0 Z', h, a, 3)
      path(c, 'M' + d * 17 + ' 245 l' + d * 105 + ' 62 H0 Z', h, a, 3)
    }
    for (let d of [-1, 1])
      for (let v of [-1, 1])
        group(
          c,
          0,
          0,
          d,
          () => {
            path(
              c,
              'M17 259Q24 276 60 263Q43 267 41 280 M17 242 Q31 265 71 269 M16 235 L25 242 L22 248',
              null,
              a,
              1.3,
            )
            path(c, 'M19 237 Q24 264 55 266 Q30 251 19 237', a)
            oval(c, 27, 256, 2.6, 2.6, a)
            if (electric)
              for (let j = 0; j < 5; j++) line(c, 19, 230 - 6 * j, 26 + 3 * j, 230 - 6 * j, a, 1.21)
          },
          0,
          v,
        )
    rect(c, -8, -300, 16, 600, h, a, 1)
    for (let j = -12; j < 13; j++) {
      let y = j * 23
      if (electric) {
        let k = 0.5 + 0.5 * sin(u * 29 + j)
        oval(c, 0, y, 1 + k * 2, 1 + k * 2, a)
        path(c, 'M0 ' + y + 'l4 7 -8 8 4 8', null, a, 0.96)
      } else {
        path(c, 'M0 ' + (y - 10) + 'q10 10 0 20q-10 -10 0 -20Z', j % 2 ? a : null, a, 1.1)
        oval(c, 0, y, 1.6, 2.6, j % 2 ? h : a)
        for (let d of [-1, 1]) oval(c, d * 11.6, y, 1.3, 1.3, '#fff4c8')
      }
    }
    let y = u * 810
    let x = electric ? 0 : -14
    rect(
      c,
      x - 2,
      y - 110,
      4,
      220,
      grad(c, 0, y - 110, 0, y + 110, '#ffeed100', '#ffffffbf', '#fff4e000'),
    )
    path(c, 'M' + x + ' ' + y + 'm-23 0l21 -2 2 -39 2 39 22 2 -22 2 -2 29 -2 -29Z', '#fffadae5')
  })
}
export function renderAt(c, t) {
  t = clamp(t, 0, 137)
  let { i, t: d } = clock(t),
    next = i + (d > (i === 0 ? 2.5 : 3) ? 1 : 0),
    dt = t - start(next)
  c.save()
  c.setTransform(c.canvas.width / 1000, 0, 0, c.canvas.width / 1000, 0, (-TOP * c.canvas.width) / 1000)
  let transition = next > 0 && next <= 20 && Math.abs(dt) < 0.42
  if (transition) {
    let x = 500 - (552 * dt) / 0.42,
      scale = 1 + 0.047 * (1 - S(0, 0.42, Math.abs(dt)))
    group(c, 500, 500, scale, () => {
      c.translate(-500, -500)
      for (let side of [0, 1]) {
        c.save()
        c.beginPath()
        c.rect(side ? x : 0, TOP, side ? 1000 - x : x, 562.5)
        c.clip()
        scene(c, next - 1 + side, side ? dt : (next === 1 ? 5 : 6) + dt)
        c.restore()
      }
      gate(c, x, next, dt)
    })
  } else scene(c, i, d)
  c.restore()
}

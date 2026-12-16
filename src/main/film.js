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
    c.shadowBlur = 22
    c.shadowColor = electric ? a : '#150901ab'
    rect(c, -19, -316, 38, 632, grad(c, -18, 0, 18, 0, h, a, h, a, h))
    c.shadowBlur = 0
    for (let d of [-1, 1]) {
      line(c, d * 14, -310, d * 14, 310, a, 1.6)
      path(c, 'M' + d * 17 + ' -245 l' + d * 105 + ' -62 H0 Z', h, a, 3)
      path(c, 'M' + d * 17 + ' 245 l' + d * 105 + ' 62 H0 Z', h, a, 3)
    }
    rect(c, -8, -300, 16, 600, h, a, 1)
    for (let j = -12; j < 13; j++)
      group(c, 0, j * 23, 1, () => rect(c, -4, -4, 8, 8, j % 2 ? a : null, a, 1), pi / 4)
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

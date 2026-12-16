import { pose, neck, pouch, bill, wing, frameD } from './bird.js'
import { path, oval, line, poly, group, sin, cos, TAU, alpha } from '../kit/index.js'
// Single stencil drives both the cut-paper shadow and the phosphor.
export function stencil(c, x, y, k, t, color, light = false, turn = 0) {
  let m = pose(t)
  group(
    c,
    x,
    y,
    k,
    () => {
      const b = new Path2D()
      for (let X of [-90, 96]) {
        for (let r of [52, 48]) {
          b.moveTo(X + r, -55)
          b.arc(X, -55, r, 0, TAU)
        }
        for (let i = 0; i < 11; i++) {
          let a = (i * TAU) / 11 + m.wheel
          b.moveTo(X, -55)
          b.lineTo(X + 48 * cos(a), -55 + 48 * sin(a))
        }
      }
      b.addPath(new Path2D(frameD))
      b.moveTo(11, -65)
      b.arc(0, -65, 11, 0, TAU)
      b.moveTo(-65, -145)
      b.lineTo(-27, -145)
      for (let [a, d, e] of m.legs) {
        b.moveTo(...a)
        b.lineTo(...d)
        b.lineTo(...e)
        b.lineTo(e[0] + 13, e[1])
        b.moveTo(...e)
        b.lineTo(0, -65)
      }
      c.save()
      c.translate(0, m.bob)
      let bird = new Path2D(neck)
      let mat = new DOMMatrix().translate(m.head[0] - 30, 0)
      for (let s of [pouch, bill]) bird.addPath(new Path2D(s), mat)
      let details = new Path2D(wing)
      details.moveTo(m.head[0] + 11, -260)
      details.arc(m.head[0] + 4, -260, 7, 0, TAU)
      if (!light) {
        for (let d of [neck, pouch, bill, wing]) path(c, d, color, color, 3)
      }
      c.restore()
      if (light) {
        b.addPath(bird, new DOMMatrix().translate(0, m.bob))
        b.addPath(details, new DOMMatrix().translate(0, m.bob))
        path(c, b, null, color, 1.85)
      } else {
        path(c, b, null, color, 3.3)
        path(c, frameD, null, color, 6)
      }
    },
    turn,
  )
}
export function electric(c, x, y, k, t, turn = 0) {
  c.save()
  c.globalCompositeOperation = 'lighter'
  for (let i = 3; i >= 1; i--)
    alpha(c, 0.14 / i, () =>
      stencil(c, x - i * 2.5, y + i * 0.6, k, t - 0.025 * i, '#31ff86', true, turn),
    )
  c.shadowBlur = 14
  c.shadowColor = '#30ff5d'
  stencil(c, x, y, k, t, '#26d771', true, turn)
  c.shadowBlur = 3
  stencil(c, x, y, k, t, '#93ffd5', true, turn)
  c.restore()
}

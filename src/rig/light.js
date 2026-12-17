import { pose, neck, pouch, bill, wing, frameD } from './bird.js'
import { path, group, sin, cos, TAU, alpha, clamp, mix } from '../kit/index.js'

// The oscilloscope beam follows the same geometry that cast the shadow.
// During phase overload the two deflection voltages take over progressively.
const outlines = new Map()
function plot(d) {
  if (!outlines.has(d)) {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    p.setAttribute('d', d)
    const L = p.getTotalLength(),
      n = Math.ceil(L / 3)
    outlines.set(
      d,
      Array.from({ length: n + 1 }, (_, i) => {
        const q = p.getPointAtLength((i * L) / n)
        return [q.x, q.y]
      }),
    )
  }
  return outlines.get(d)
}
function arc(x, y, r, n = 72) {
  return Array.from({ length: n + 1 }, (_, i) => [x + r * cos((TAU * i) / n), y + r * sin((TAU * i) / n)])
}
function vectors(t) {
  const m = pose(t),
    segments = []
  for (const X of [-90, 96]) {
    segments.push(arc(X, -55, 53.4), arc(X, -55, 48.8), arc(X, -55, 4, 12))
    for (let j = 0; j < 10; j++) {
      const a = (TAU * j) / 10 + m.wheel
      segments.push(
        Array.from({ length: 10 }, (_, i) => [X + 5.38 * i * cos(a), -55 + 5.38 * i * sin(a)]),
      )
    }
    segments.push(arc(X + 45 * cos(m.wheel), -55 + 45 * sin(m.wheel), 2.6, 12))
  }
  for (const piece of frameD.split(/(?=M)/)) segments.push(plot(piece))
  segments.push(arc(0, -65, 11, 28), plot('M-61 -146 Q-36 -151 -23 -144 L-42 -139Z'))
  for (const [A, B, C] of m.legs) {
    const pts = [A, B, C, [C[0] + 14, C[1]], C, [0, -65]]
    segments.push(
      pts
        .slice(1)
        .flatMap(([x, y], i) =>
          Array.from({ length: 13 }, (_, j) => [mix(pts[i][0], x, j / 12), mix(pts[i][1], y, j / 12)]),
        ),
    )
  }
  for (const shape of [neck, pouch, bill, wing])
    segments.push(plot(shape).map(([x, y]) => [x, y + m.bob]))
  segments.push(arc(34, -260 + m.bob, 7, 20), arc(36, -260 + m.bob, 2, 12))
  return { segments }
}
function trace(lines) {
  const p = new Path2D()
  for (const points of lines) {
    p.moveTo(...points[0])
    for (let j = 1; j < points.length; j++) p.lineTo(...points[j])
  }
  return p
}
export function stencil(c, x, y, k, t, color, light = false, turn = 0) {
  group(
    c,
    x,
    y,
    k,
    () => {
      if (light) return path(c, trace(vectors(t).segments), null, color, 1.85)
      const p = new Path2D(),
        m = pose(t)
      for (let X of [-90, 96]) {
        for (let radius of [53.4, 48.8, 4]) {
          p.moveTo(X + radius, -55)
          p.arc(X, -55, radius, 0, TAU)
        }
        for (let j = 0; j < 10; j++) {
          let a = (TAU * j) / 10 + m.wheel
          p.moveTo(X, -55)
          p.lineTo(X + 48.8 * cos(a), -55 + 48.8 * sin(a))
        }
        const rx = X + 45 * cos(m.wheel),
          ry = -55 + 45 * sin(m.wheel)
        p.moveTo(rx + 2.6, ry)
        p.arc(rx, ry, 2.6, 0, TAU)
      }
      p.moveTo(11, -65)
      p.arc(0, -65, 11, 0, TAU)
      p.addPath(new Path2D('M-61 -146 Q-36 -151 -23 -144 L-42 -139Z'))
      path(c, p, null, color, 3.2)
      path(c, frameD, null, color, 6)
      const legs = m.legs.map(([A, B, C]) => [A, B, C, [C[0] + 14, C[1]], C, [0, -65]])
      path(c, trace(legs), null, color, 7.5)
      c.translate(0, m.bob)
      for (const d of [neck, pouch, bill, wing]) path(c, d, color, color, 3)
    },
    turn,
  )
}
// The ordinary beam and its three afterimages share the same rigid outlines.
// Only the Lissajous deformation needs every intermediate point on each spoke.
let chassis, plumage
function rigidBeam(t, x, y, k, turn) {
  if (!chassis) {
    const rims = [-90, 96].flatMap((X) => [
      arc(X, -55, 53.4), arc(X, -55, 48.8), arc(X, -55, 4, 12),
    ])
    chassis = trace([
      ...rims, ...frameD.split(/(?=M)/).map(plot),
      arc(0, -65, 11, 28), plot('M-61 -146 Q-36 -151 -23 -144 L-42 -139Z'),
    ])
    plumage = trace([
      ...[neck, pouch, bill, wing].map(plot), arc(34, -260, 7, 20), arc(36, -260, 2, 12),
    ])
  }
  const m = pose(t), p = new Path2D(chassis)
  p.addPath(plumage, { f: m.bob })
  for (const X of [-90, 96]) {
    for (let j = 0; j < 10; j++) {
      const a = (TAU * j) / 10 + m.wheel
      p.moveTo(X, -55)
      p.lineTo(X + 5.38 * 9 * cos(a), -55 + 5.38 * 9 * sin(a))
    }
    p.addPath(trace([arc(X + 45 * cos(m.wheel), -55 + 45 * sin(m.wheel), 2.6, 12)]))
  }
  for (const [A, B, C] of m.legs) {
    p.moveTo(...A)
    p.lineTo(...B)
    p.lineTo(...C)
    p.lineTo(C[0] + 14, C[1])
    p.lineTo(...C)
    p.lineTo(0, -65)
  }
  const world = new Path2D(), a = k * cos(turn), b = k * sin(turn)
  world.addPath(p, { a, b, c: -b, d: a, e: x, f: y })
  return world
}
function beam(t, x, y, k, turn, bend) {
  if (window.previewMode && !bend) return rigidBeam(t, x, y, k, turn)
  const { segments } = vectors(t)
  let n = 0,
    N = segments.reduce((sum, l) => sum + l.length - 1, 0)
  const p = new Path2D()
  for (const points of segments) {
    for (let j = 0; j < points.length; j++) {
      let [u, v] = points[j],
        a = (TAU * n) / N
      let X = x + k * (cos(turn) * u - sin(turn) * v)
      let Y = y + k * (sin(turn) * u + cos(turn) * v)
      if (bend > 0) {
        let b = clamp(bend * (1 + 0.45 * (1 - bend) * cos(a * 3 + t * 19)))
        X = mix(X, 500 + 172 * sin(3 * a + 16 * t), b)
        Y = mix(Y, 500 + 139 * sin(4 * a + 0.8 * t), b)
      }
      if (j === 0) p.moveTo(X, Y)
      else p.lineTo(X, Y)
      if (j < points.length - 1) n++
    }
  }
  return p
}
export function electric(c, x, y, k, t, turn = 0, bend = 0) {
  c.save()
  c.globalCompositeOperation = 'lighter'
  for (let i = 3; i > 0; i--)
    alpha(c, 0.16 / i, () => {
      const p = beam(t - i * 0.025, x - i * 2.7, y + i * 0.6, k, turn, bend)
      path(c, p, null, '#30ff8b', 2.3)
    })
  const main = beam(t, x, y, k, turn, bend)
  path(c, main, null, '#13fc431d', 9)
  path(c, main, null, '#22ff763e', 4.8)
  c.shadowBlur = 11
  c.shadowColor = '#17f872'
  path(c, main, null, '#2be680', 2.05)
  c.shadowBlur = 2
  path(c, main, null, '#b6ffdd', 1)
  c.restore()
}

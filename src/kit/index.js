export const TAU = 2 * Math.PI,
  TOP = 218.75,
  BOT = 781.25,
  sin = Math.sin,
  cos = Math.cos,
  pi = Math.PI
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  mix = (x, y, u) => x + (y - x) * u
export function S(a, b, v) {
  let x = clamp((v - a) / (b - a))
  return x * x * (3 - 2 * x)
}
export function rand(seed = 1) {
  let a = seed | 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export function group(c, x, y, s, fn, rot = 0, sy = s) {
  if (typeof s === 'function') {
    rot = fn || 0
    fn = s
    s = sy = 1
  }
  c.save()
  c.translate(x, y)
  c.rotate(rot)
  c.scale(s, sy)
  fn(c)
  c.restore()
}
export function alpha(c, a, fn) {
  if (a <= 0) return
  c.save()
  c.globalAlpha *= clamp(a)
  fn(c)
  c.restore()
}
export function rect(c, x, y, w, h, f, l, d = 1, r = 0) {
  if (!l && !r) {
    c.fillStyle = f
    c.fillRect(x, y, w, h)
    return
  }
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  paint(c, f, l, d)
}
export function paint(c, f, l, d = 1, p = null) {
  if (f) {
    c.fillStyle = f
    p ? c.fill(p) : c.fill()
  }
  if (l && d > 0) {
    c.strokeStyle = l
    c.lineWidth = d
    p ? c.stroke(p) : c.stroke()
  }
}
export function path(c, s, f, l, d = 1) {
  paint(c, f, l, d, typeof s === 'string' ? new Path2D(s) : s)
}
export function oval(c, x, y, rx, ry, f, l, d = 1, a = 0) {
  c.beginPath()
  c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU)
  paint(c, f, l, d)
}
export function line(c, x, y, X, Y, l, d = 1) {
  c.beginPath()
  c.moveTo(x, y)
  c.lineTo(X, Y)
  paint(c, null, l, d)
}
export function poly(c, points, f, l, d = 1, closed = true) {
  c.beginPath()
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  if (closed) c.closePath()
  paint(c, f, l, d)
}
export function grad(c, x, y, X, Y, ...colors) {
  let g = c.createLinearGradient(x, y, X, Y)
  colors.forEach((v, i) =>
    Array.isArray(v) ? g.addColorStop(...v) : g.addColorStop(i / (colors.length - 1), v),
  )
  return g
}
export const song = '"STSong","SimSun",serif',
  kai = '"STKaiti","KaiTi",serif',
  sans = '"Microsoft YaHei",sans-serif',
  mono = 'Consolas,monospace'
export function txt(c, s, x, y, size, f, font = sans, align = 'left', weight = 400, max = 2000) {
  c.fillStyle = f
  c.font = weight + ' ' + size + 'px ' + font
  c.textAlign = align
  c.textBaseline = 'middle'
  c.fillText(s, x, y, max)
}
export function canvas(w, h) {
  let b = document.createElement('canvas')
  b.width = w
  b.height = h
  return b
}
export function ctx(b) {
  let c = b.getContext('2d')
  c.lineJoin = c.lineCap = 'round'
  return c
}
const cache = new Map()
export function bake(key, fn, w = 1000, h = 562.5, scale = 1.92, top = TOP) {
  if (cache.has(key)) {
    let b = cache.get(key)
    cache.delete(key)
    cache.set(key, b)
    return b
  }
  let b = canvas(Math.round(w * scale), Math.round(h * scale)),
    c = ctx(b)
  c.scale(scale, scale)
  c.translate(0, -top)
  fn(c)
  cache.set(key, b)
  if (cache.size > (window.previewMode ? 96 : 30)) cache.delete(cache.keys().next().value)
  return b
}
// Trim empty rows from scrolling layers. Coordinates stay in scene units, with
// the edges rounded out to whole 1080p pixels to keep hairlines on the same grid.
export function layer(c, key, fn, dx = 0, w = 1000, minY = TOP, maxY = BOT) {
  if (window.previewMode && (minY > TOP || maxY < BOT)) {
    const top = Math.floor(minY * 1.92) / 1.92
    const height = Math.ceil(maxY * 1.92) / 1.92 - top
    const strip = bake(key + '-strip', fn, w, height, 1.92, top)
    c.drawImage(strip, dx, top, w, height)
    return
  }
  c.drawImage(bake(key, fn, w), dx, TOP, w, 562.5)
}
// Small, rigid details move with their parent's transform. Frame export keeps the
// original paths. Keys identify artwork, never a time or a position on screen.
export function previewLayer(c, key, x, y, w, h, paint, scale = 2) {
  if (!window.previewMode) return paint(c)
  const tile = bake(
    key,
    (z) => {
      z.translate(-x, 0)
      paint(z)
    },
    w,
    h,
    scale,
    y,
  )
  c.drawImage(tile, x, y, w, h)
}
export function grainTile(seed) {
  return bake(
    'grain' + seed,
    (z) => {
      let r = rand(seed),
        p = z.createImageData(1024, 1024),
        d = p.data
      for (let i = 0; i < d.length; i += 4) {
        d[i] = d[i + 1] = d[i + 2] = r() > 0.5 ? 255 : 0
        d[i + 3] = r() * 210
      }
      z.putImageData(p, 0, 0)
    },
    1024,
    1024,
    1,
    0,
  )
}
export function grain(c, strength = 0.13, seed = 7) {
  const b = grainTile(seed)
  alpha(c, strength, () => {
    c.scale(0.55, 0.55)
    c.fillStyle = c.createPattern(b, 'repeat')
    c.fillRect(-1000, 0, 5000, 1600)
  })
}
export function vignette(c, a = 0.4) {
  let g = c.createRadialGradient(500, 500, 180, 500, 500, 625)
  g.addColorStop(0, '#10090000')
  g.addColorStop(1, 'rgba(14,8,3,' + a + ')')
  rect(c, 0, TOP, 1000, 563, g)
}
export function back(c, f) {
  rect(c, -5, 215, 1010, 570, f)
}
export function seedLine(c, pts, col, d, seed = 22, jitter = 1) {
  let r = rand(seed)
  poly(
    c,
    pts.map(([x, y]) => [x + (r() - 0.5) * jitter, y + (r() - 0.5) * jitter]),
    null,
    col,
    d,
    false,
  )
}

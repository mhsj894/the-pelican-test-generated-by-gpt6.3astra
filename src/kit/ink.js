import { S, TAU, rand, oval, poly, line, rect, grain, alpha, layer, cos, sin } from './index.js'
export function paper(c, color = '#eee5ce', key = '') {
  layer(c, 'paper' + color + key, (z) => {
    let r = rand(730)
    rect(z, 0, 210, 1000, 600, color)
    if (window.brushSheet)
      alpha(z, 0.19, () => {
        z.globalCompositeOperation = 'multiply'
        z.drawImage(window.brushSheet, 0, 218.75, 1000, 562.5)
      })
    for (let i = 0; i < 9600; i++) {
      let x = r() * 1000,
        y = 215 + r() * 570
      line(z, x, y, x + r() * 12, y + 2 - r() * 5, i % 2 ? '#efe9d82c' : '#685a3c10', r() * 0.7)
    }
    grain(z, 0.14)
  })
}
export function ink(c, points, w = 3, col = '#24251f', seed = 7, dry = 0.4) {
  let r = rand(seed),
    n = points.length - 1
  let A = [],
    B = []
  points.forEach(([x, y], i) => {
    let a = points[Math.max(i - 1, 0)],
      b = points[Math.min(i + 1, n)],
      t = Math.atan2(b[1] - a[1], b[0] - a[0]),
      k = w * (0.14 + 0.56 * Math.pow(sin((i / n) * Math.PI), 0.6)) * (0.7 + r() * 0.54),
      u = sin(t) * k,
      v = -cos(t) * k
    A.push([x + u, y + v])
    B.push([x - u, y - v])
  })
  alpha(c, 0.13, () => poly(c, A.concat([...B].reverse()), col, col, w * 0.5))
  alpha(c, 1 - dry * 0.85, () => poly(c, A.concat([...B].reverse()), col))
  for (let j = 0; j < Math.min(12, w * 2); j++) {
    let h = r()
    poly(
      c,
      A.map(([x, y], i) => [x + (B[i][0] - x) * h + r() * 0.6, y + (B[i][1] - y) * h + r() * 0.6]),
      null,
      col,
      0.2 + r() * 0.6,
      false,
    )
  }
}
export function wash(c, x, y, w, h, col, seed = 44, a = 0.07) {
  let r = rand(seed)
  alpha(c, a, () => {
    for (let j = 0; j < 6; j++) {
      let p = []
      for (let i = 0; i < 40; i++) {
        let k = (i * TAU) / 40,
          u = 0.7 + r() * 0.45
        p.push([x + cos(k) * u * w, y + sin(k) * u * h])
      }
      poly(c, p, col)
    }
  })
}

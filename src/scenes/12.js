import {
  TAU,
  S,
  rand,
  sin,
  cos,
  mix,
  clamp,
  rect,
  oval,
  poly,
  path,
  line,
  alpha,
  grad,
  grain,
  group,
  layer,
  previewLayer,
  bake,
  vignette,
} from '../kit/index.js'
import { rider, wing, neck, pouch } from '../rig/bird.js'
import { stencil } from '../rig/light.js'
const deep = '#0a1f36',
  yellow = '#ffcf36',
  light = '#fff79a',
  navy = '#143374'
const brush = ['#8bc2d9', '#6597bc', '#bee0df', '#2a67a4', '#194583', '#5a8eb9', '#173a88']
const sky = ['#0e2c62', '#214991', '#1f4885', '#2872af', '#3266a4', '#072958', '#1d3a7d']
const meadow = ['#1d4757', '#55674c', '#a49938', '#0e3437', '#27485f', '#8d8a3c']
function hue(r, p) {
  return p[Math.floor(r() * p.length)]
}
function dab(c, x, y, a, w, h, col) {
  let u = cos(a),
    v = sin(a),
    L = w * 0.5
  c.beginPath()
  c.moveTo(x - L * u, y - L * v)
  c.quadraticCurveTo(x - h * v, y + h * u, x + L * u, y + L * v)
  c.quadraticCurveTo(x + h * v * 0.74, y - h * u * 0.74, x - L * u, y - L * v)
  c.fillStyle = col
  c.fill()
}
function halo(c, x, y, R, color, opacity = 1) {
  const glow = c.createRadialGradient(x, y, 0, x, y, R)
  glow.addColorStop(0, color)
  glow.addColorStop(1, '#ffbc2d00')
  alpha(c, opacity, () => rect(c, x - R, y - R, 2 * R, 2 * R, glow))
}
function star(c, x, y, R, r, moon = false) {
  for (let j = 0; j < 7; j++) {
    let rad = R * (1.26 - j * 0.145)
    oval(
      c,
      x,
      y,
      rad,
      rad,
      ['#2462bb66', '#447fcb88', '#76b9d595', '#a8cfe1c0', '#ffe859cb', '#ffd530', '#fff69d'][j],
    )
    for (let i = 0; i < rad * 2.8; i++) {
      let a = r() * TAU,
        u = rad * (1 - r() * 0.2)
      dab(
        c,
        x + u * cos(a),
        y + u * sin(a),
        a + 1.55,
        r() * 0.4 * R + 3,
        1 + r() * 3,
        j < 3 ? hue(r, brush) : hue(r, [yellow, '#f39d16', light, '#ffffdb']),
      )
    }
  }
  if (moon) {
    oval(c, 904, 302, 44, 44, '#ffc820', '#f7941d', 2)
    oval(c, 920, 288, 35, 35, '#245797')
    for (let j = 0; j < 136; j++) {
      let a = r() * TAU,
        v = r() * 31
      dab(c, 920 + v * cos(a), 288 + v * sin(a), a + 1.57, 9, 2, hue(r, sky))
    }
    for (let i = 0; i < 230; i++) {
      let a = 0.6 + r() * 3.8,
        u = 22 + r() * 18
      dab(c, 906 + u * cos(a), 300 + u * sin(a), a + 1.57, 10, 2, hue(r, [light, yellow, '#fff6ce']))
    }
  }
}
function firmament(c) {
  let r = rand(274)
  rect(c, 0, 210, 1100, 580, grad(c, 0, 230, 0, 554, '#0a2860', '#134f97', '#5a8ab2'))
  for (let j = 0; j < 124; j++) {
    let y = 202 + j * 3.16
    for (let x = -30; x < 1120; x += 5 + r() * 6) {
      let slope = 0.39 * cos(x * 0.014 + y * 0.003) + 0.31 * sin(x * 0.024 - y * 0.011)
      let Y = y + 28 * sin(x * 0.014 + y * 0.003) - 13 * cos(x * 0.024 - y * 0.011)
      dab(
        c,
        x,
        Y + r() * 3,
        slope + r() * 0.15,
        11 + r() * 31,
        2 + r() * 6,
        hue(r, j % 26 < 7 ? brush : sky),
      )
      if (j % 3 === 1) dab(c, x + 2, Y - 1, slope, 17 + r() * 12, 0.5 + r(), hue(r, brush))
    }
  }
  for (let [x, y, R] of [
    [53, 350, 30],
    [136, 298, 18],
    [244, 264, 34],
    [452, 244, 26],
    [579, 249, 14],
    [768, 250, 16],
    [1016, 378, 20],
    [222, 420, 12],
    [482, 440, 15],
    [901, 300, 86],
  ])
    star(c, x, y, R, r, R > 80)
  for (let j = 0; j < 20; j++) {
    let a = r() * TM,
      b = r() * 160 + 240
    if (a < 780 || a > 1000) oval(c, a, b, 2, 2, light)
  }
}
const TM = 1100
function vortex(c) {
  let r = rand(156)
  for (let j = 0; j < 64; j++) {
    let R = 128 - j * 1.95
    for (let n = 0; n < Math.max(9, R * 0.92); n++) {
      let a = TAU * r(),
        v = R + 3 * r(),
        shift = a * 2 - R * 0.074
      let pale = cos(shift) + 0.18 * r()
      let col =
        pale > 0.85
          ? hue(r, ['#c9ebdb', '#99d2df', '#eee49b', '#5398c5'])
          : pale > 0.14
            ? hue(r, brush)
            : hue(r, sky)
      alpha(c, clamp((128 - v) / 29), () =>
        dab(
          c,
          128 + v * cos(a),
          128 + v * sin(a),
          a + 1.56 - 0.22,
          Math.min(1.7 * v, 8 + r() * 27),
          2 + r() * 6,
          col,
        ),
      )
    }
  }
  for (let j = 0; j < 96; j++) {
    let a = r() * TAU,
      v = r() * 9
    dab(
      c,
      128 + v * cos(a),
      128 + v * sin(a),
      a,
      4 + r() * 5,
      2,
      hue(r, [light, yellow, '#fff', '#66a5d5']),
    )
  }
}
function cypress(c, x, y, k, r) {
  group(c, x, y, k, () => {
    for (let j = 0; j < 12; j++) {
      let X = (r() - 0.5) * 111,
        H = 410 - j * 20,
        w = 14 + r() * 32
      group(c, X, 0, 1, () => {
        path(
          c,
          'M-' +
            w +
            ' 0 q-8 -89 12 -124 C-21 -195 22 ' +
            -H * 0.76 +
            ' 5 ' +
            -H +
            ' C56 ' +
            -H * 0.59 +
            ' 6 -190 ' +
            (w + 9) +
            ' -139 Q' +
            (w + 22) +
            ' -31 ' +
            w +
            ' 0Z',
          j % 3 ? '#0b202a' : '#102b2a',
          deep,
          3,
        )
        for (let v = 0; v < 330; v++) {
          let h = r() * 0.98,
            Hx = -h * H,
            offset = sin(h * 12 + j) * 9 + (r() - 0.5) * w * (1 - h) * 2
          dab(
            c,
            offset + 6,
            Hx,
            1.55 - 0.26 * cos(h * 15 + j),
            8 + r() * 38,
            r() * 5 + 0.7,
            hue(r, ['#12342c', '#193835', '#0a1924', '#101e1d', '#12252b', '#395047', '#4c552e']),
          )
        }
      })
    }
  })
}
function landscape(c) {
  const tiles = rand(824)
  let r = rand(193)
  for (let j = 0; j < 3; j++) {
    let horizon = (x) =>
      427 + 39 * j + 34 * sin(x * 0.008 + j * 0.9) + 12 * cos(x * 0.026 + j) + 5 * sin(x * 0.05 + j)
    let p = Array.from({ length: 301 }, (_, i) => [4 * i, horizon(i * 4)])
    poly(c, [...p, [1200, 802], [0, 802]], ['#296492', '#123266', '#132944'][j], deep, 3)
    for (let i = 0; i < 2450; i++) {
      let x = r() * 1200,
        y = horizon(x),
        dy = r() ** 1.55 * 95
      dab(
        c,
        x,
        y + dy,
        Math.atan((horizon(x + 11) - y) / 11),
        r() * 18 + 5,
        1 + r() * 5,
        hue(r, [brush, sky, meadow][j]),
      )
    }
  }
  const mist = grad(c, 0, 382, 0, 525, '#acdbff00', '#81c6ea48', '#668db34d')
  rect(c, 0, 382, 1200, 143, mist)
  for (let i = 0; i < 39; i++) cypress(c, 1200 * r(), 554 + r() * 35, 0.11 + r() * 0.15, r)
  function house(x, y, k, steeple = false) {
    group(
      c,
      x,
      y,
      k,
      () => {
        let h = steeple ? 125 : 36
        rect(c, -27, -h, 58, h, '#7092a2', deep, 3)
        rect(c, 6, -h, 25, h, '#273a4b', deep, 2)
        for (let i = 0; i < 97; i++)
          dab(
            c,
            r() * 46 - 21,
            -r() * h,
            1.46,
            8 + r() * 16,
            2,
            hue(r, ['#b2afa4', '#67879a', '#446482']),
          )
        let Y = steeple ? -249 : -63
        poly(
          c,
          [
            [-35, -h],
            [-9, Y],
            [17, -h],
          ],
          '#152640',
          deep,
          3,
        )
        poly(
          c,
          [
            [-9, Y],
            [20, Y + 18],
            [39, -h],
            [14, -h],
          ],
          steeple ? '#244572' : hue(r, ['#7f4d31', '#315370', '#935537']),
          deep,
          3,
        )
        for (let j = 0; j < (steeple ? 15 : 5); j++) {
          let u = (j + 0.3) / (steeple ? 15 : 5)
          line(c, -9 + 25 * u, Y + (-h - Y) * u, 20 + 19 * u, Y + 18 + (-h - Y - 18) * u, '#6384a7', 0.74)
          for (let v = 0; v < 6; v++)
            dab(
              c,
              -10 + (tiles() - 0.5) * 42 * u,
              Y + (-h - Y) * u,
              1.42,
              4 + tiles() * 6,
              0.8,
              hue(tiles, brush),
            )
        }
        line(c, -9, Y, 18, Y + 17, '#ffd478', 1.3)
        line(c, 18, Y + 17, 37, -h, '#ffc255', 1.3)
        if (steeple) {
          line(c, -9, Y - 24, -9, Y, deep, 3)
          line(c, -17, Y - 17, -1, Y - 17, deep, 3)
          rect(c, -28, -120, 61, 6, navy)
          rect(c, -29, -118, 62, 1, '#ffdc8e')
          oval(c, -7, -96, 14, 14, '#edbc4c', deep, 2)
          oval(c, -7, -96, 11, 11, '#ffe8a1', '#835b30', 0.8)
          for (let i = 0; i < 12; i++)
            oval(c, -7 + 9 * cos((TAU * i) / 12), -96 + 9 * sin((TAU * i) / 12), 0.76, 0.93, deep)
          line(c, -7, -96, -11, -103, deep, 1.55)
          line(c, -7, -96, -1, -98, deep, 1.55)
          halo(c, -7, -96, 27, '#ffc45052')
          for (let d of [-1, 1]) {
            group(c, d * 12, -56, 1, () => {
              path(
                c,
                'M-7 12V-7 Q-7 -14 0 -18 Q7 -14 7 -7V12Z',
                grad(c, 0, -15, 0, 12, '#f38514', '#ffda44', '#fffba9'),
                deep,
                2,
              )
              line(c, 0, -15, 0, 11, deep, 1)
              line(c, -7, 1, 7, 1, deep, 1)
              halo(c, 0, -2, 20, '#ffbd4359')
            })
          }
        }
        for (let j = 0; j < (steeple ? 0 : 1); j++)
          for (let i = -1; i < 2; i++) {
            let x = i * 16 + 1,
              y = -23 - 36 * j
            let lit = r() > 0.4
            rect(c, x - 5, y - 2, 10, 16, '#102739', deep, 1.3)
            if (lit) {
              rect(c, x - 3.75, y, 7.5, 12, grad(c, x, y, x, y + 12, '#f69b16', '#fff48c'))
              line(c, x, y, x, y + 12, '#9b5f24', 1)
              line(c, x - 4, y + 5, x + 4, y + 5, '#7f4e2f', 1)
              halo(c, x, y + 6, 20, '#ffbf3f78')
            }
            line(c, x - 5, y + 14, x + 5, y + 14, '#e2d198', 0.86)
          }
      },
      r() * 0.09 - 0.045,
    )
  }
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 19; i++) house(i * 72 + r() * 46, 560 + 23 * j + r() * 16, 0.6 + r() * 0.51)
    if (j === 0) house(868, 582, 1.04, true)
  }
  rect(c, 0, 378, 1200, 280, grad(c, 0, 378, 0, 646, '#00143e00', '#001c4539', '#09133391'))
  cypress(c, 199, 655, 0.94, r)
  cypress(c, 1050, 655, 0.5, r)
  cypress(c, 95, 667, 0.48, r)
}
function road(c) {
  let r = rand(5294)
  for (let j = 0; j < 76; j++) {
    let y = 596 + j * 2.7
    for (let x = -10; x < 1460; x += 5 + r() * 9) {
      let h = y + 7 * sin(0.018 * x + j * 0.04) + 5 * sin(0.031 * x + j * 0.08)
      dab(
        c,
        x,
        h,
        0.15 * cos(0.018 * x + j * 0.04) + 0.16 * cos(0.031 * x + j * 0.08),
        21 + 24 * r(),
        5 + 7 * r(),
        hue(r, j > 14 && j < 39 ? ['#bb9d40', '#a57932', '#e6c55c', '#527b78', '#9b9a56'] : meadow),
      )
    }
  }
}
function verge(c) {
  // Irises catch the low, warm light along the near bank.
  let r = rand(103)
  for (let i = 0; i < 44; i++) {
    let x = r() * 2020,
      y = 782 + 15 * r()
    const height = 24 + 51 * r()
    for (let h = 0; h < 21; h++) {
      let dx = r() * 49 - 20,
        u = height * (0.5 + r() * 0.55)
      path(
        c,
        'M' +
          x +
          ' ' +
          y +
          ' q' +
          dx * 0.27 +
          ' ' +
          -u * 0.5 +
          ' ' +
          dx +
          ' ' +
          -u +
          ' q' +
          -dx * 0.55 +
          ' 9 ' +
          (-dx + 4) +
          ' ' +
          u,
        hue(r, ['#103530', '#122c39', '#284f46', '#203941', '#447464']),
      )
      if (h % 3 === 0) line(c, x, y, x + dx, y - u, '#a2bd6a', 0.85)
    }
    if (i % 3 !== 0)
      group(c, x, y - height, 1, () => {
        for (let j = 0; j < 23; j++) {
          let a = r() * TAU,
            rad = r() * 13
          dab(
            c,
            cos(a) * rad,
            sin(a) * rad,
            a + 0.2,
            r() * 16 + 7,
            4,
            hue(r, ['#173d9c', '#6385da', '#739ddd', '#3d47ae', '#a1b4fd']),
          )
        }
        dab(c, 1, -1, 0.8, 7, 3, '#fde683')
      })
  }
}
function feather(c, outline, palette, seed) {
  previewLayer(c, '12-feathers-' + seed, -146, -296, 328, 170, (z) => {
    brushFeathers(z, outline, palette, seed)
  }, 3)
}
function brushFeathers(c, outline, palette, seed) {
  let r = rand(seed)
  c.save()
  c.clip(new Path2D(outline))
  for (let j = 0; j < 360; j++) {
    let x = r() * 310 - 137,
      y = r() * 155 - 287
    let theta = x > 45 ? 0.19 : y < -210 ? 1.3 : 0.35 * sin(x * 0.04)
    dab(c, x, y, theta, 7 + 17 * r(), 0.8 + r() * 3, hue(r, palette))
  }
  c.restore()
}
export function draw(c, { t, q, x, y, k }) {
  let v = S(1.92, 2.3, t) * S(4.26, 3.88, t)
  layer(c, '12sky', firmament, -7 * (t + 0.5), 1100)
  halo(c, 895 - 7 * t, 302, 167, '#ffb92748', 0.9 + 0.1 * sin(t * TAU))
  let spin = bake('12spin', vortex, 256, 256, 1.92, 0)
  for (let [X, Y, s] of [
    [370, 348, 1],
    [668, 362, 0.82],
  ]) {
    const xx = mix(X - 7 * t, x + (X > 500 ? 97 : -90), v * 0.83)
    group(
      c,
      xx,
      Y - 19 * v,
      s * (1 - 0.14 * v),
      () => {
        c.drawImage(spin, -128, -128, 256, 256)
        halo(c, 0, 0, 43, '#ffd4319a')
      },
      TAU * (q * 0.13 + 0.87 * (ramp(q - 2) - ramp(q - 3.65))) + (X > 500 ? 1.1 : 0),
    )
  }
  function ramp(x) {
    return x < 0 ? 0 : x < 0.35 ? (x * x) / 0.7 : x - 0.175
  }
  layer(c, '12ridge', landscape, -19 * (t + 0.5), 1200)
  for (let i = 0; i < 11; i++) {
    let lampX = 277 + 76 * i - 19 * (t + 0.5),
      lampY = 566 + 8 * cos(24 * i)
    halo(c, lampX, lampY, 42, '#ffb5367d', 0.38 + 0.62 * S(0, 1, 1 - Math.abs(x - lampX) / 198))
  }
  halo(c, 864 - 19 * (t + 0.5), 498, 48, '#ffba2b80', 0.46 + 0.41 * sin(t * TAU))
  layer(c, '12road', road, -58 * (t + 0.5), 1440, 565)
  // The moon is high to the right. Project the moving spokes into the ochre.
  group(c, x, y, 1, () => {
    c.transform(1, 0, 0.48, -0.215, 0, 0)
    alpha(c, 0.43, () => stencil(c, 0, 0, k, q, '#102439'))
  })
  halo(c, x + 100, y - 125, 154, '#ffcc4b41')
  rider(c, x, y, k, q, {
    headShift: 0,
    nod: -0.115 * v,
    lookY: -2.5 * v,
    body: grad(c, 0, -286, -29, -145, '#fffacb', '#ffea96', '#99bfbe', '#6e959e'),
    shade: '#779fab',
    metal: yellow,
    ink: deep,
    sac: '#e88615',
    bike: '#82ced9',
    beak: yellow,
    lw: 3.6,
    spokes: 12,
    shadow: '#08254299',
    eye: light,
    wheel(z, m) {
      for (let i = 0; i < 41; i++) {
        let a = m.wheel + (TAU * i) / 41
        dab(z, 49 * cos(a), 49 * sin(a), a + 1.57, 10, 2.5, i % 3 ? light : '#e39a13')
      }
    },
    face(z) {
      path(z, 'M52 -267 Q104 -257 164 -237', null, '#fff9b3', 2)
    },
    pouchHatch(z) {
      feather(z, pouch, [yellow, light, '#de6110'], 12)
    },
    bodyHatch(z) {
      feather(z, neck, [light, '#f7eea5', '#668da4', '#dfbd45'], 19)
    },
    wingHatch(z) {
      feather(z, wing, ['#437783', '#eff5c4', light, '#8db5c1'], 67)
    },
  })
  layer(c, '12irises', verge, -136 * (t + 0.5), 2000, 675)
  grain(c, 0.13)
  vignette(c, 0.19)
}

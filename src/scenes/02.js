import {
  S,
  sin,
  cos,
  pi,
  TAU,
  group,
  rect,
  oval,
  path,
  line,
  poly,
  grad,
  grain,
  alpha,
  layer,
  txt,
  rand,
  vignette,
  song,
} from '../kit/index.js'
import { rider } from '../rig/bird.js'

const I = '#332d25',
  A = '#ab472a',
  G = '#e6ac3b',
  L = '#21606c',
  B = '#263d57',
  P = '#f5e9c9',
  T = '#52a79c'
// Panel ornaments are fictional marks, cut from the same visual alphabet as the rider.
function sign(c, j) {
  switch (j % 8) {
    case 0:
      oval(c, 0, -6, 5, 7, null, I, 2.4)
      path(c, 'M0 1V16 M-9 2H9', null, I, 2.8)
      break
    case 1:
      path(
        c,
        'M-12 6 Q-4 11 2 5 Q8 2 6 -3 Q3 -9 7 -10 L14 -8 L7 -7 Q15 10 2 10 H-3 L-5 15 M3 10L2 15',
        L,
        I,
        1.4,
      )
      break
    case 2:
      for (let i = -1; i < 2; i++)
        poly(
          c,
          [
            [-13, i * 5],
            [-8, -3 + i * 5],
            [-4, i * 5],
            [0, -3 + i * 5],
            [4, i * 5],
            [8, -3 + i * 5],
            [12, i * 5],
          ],
          null,
          L,
          1.9,
          false,
        )
      break
    case 3:
      oval(c, 0, 0, 10, 10, A, I, 1.3)
      oval(c, 0, 0, 3, 3, G)
      break
    case 4:
      path(c, 'M-13 1 Q0 -10 12 0 Q1 8 -13 1 M-1 5L-5 12 M-11 -6 Q-2 -11 11 -6', P, I, 1.7)
      oval(c, 0, 0, 4, 4, I)
      break
    case 5:
      path(c, 'M-11 9 Q-9 -14 9 -9 L10 -5 Q-3 -10 -2 9 L11 9 L9 12 L-12 12Z', G, I, 1.5)
      break
    case 6:
      path(c, 'M-13 3H11Q-1 19 -13 3 M-7 -4 L-7 -11 M0 -4L0 -11 M7 -4L7 -11', T, I, 2)
      break
    case 7:
      path(c, 'M-9 11V-8L-3 -11L4 -9L4 6L11 10L9 12H-10Z', B, I, 1.4)
      break
  }
}
function lotus(c, x, y, k) {
  group(c, x, y, k, () => {
    for (let j = -3; j <= 3; j++)
      group(c, 0, 0, 1, () => path(c, 'M0 1 Q-11 -8 0 -26 Q11 -9 0 1', j % 2 ? P : T, I, 1), 0.36 * j)
    path(c, 'M-15 -6 Q0 0 15 -6 L4 5 H-4Z', L, I, 1.4)
    line(c, -5, 1, 5, 1, G, 2)
  })
}
function band(c, y) {
  rect(c, -10, y, 1200, 27, B, I, 1.5)
  for (let j = 0; j < 42; j++) {
    let x = 29 * j
    rect(c, x, y + 4, 21, 19, [T, A, G, L][j % 4], I, 1.4)
    rect(c, x + 22, y + 4, 6, 19, P, I, 1.4)
    line(c, x + 25, y + 5, x + 25, y + 22, I, 1.2)
  }
  for (let yy of [y + 1, y + 26]) line(c, 0, yy, 1200, yy, G, 1.9)
}
function collar(c, x, y, k) {
  group(c, x, y, k, () => {
    for (let j = 0; j < 5; j++) {
      let rr = 38 - j * 4.9
      c.beginPath()
      c.arc(0, 0, rr, 0.18, pi - 0.18)
      c.fillStyle = [B, G, T, A, G][j]
      c.fill()
      c.lineWidth = 1.3
      c.strokeStyle = I
      c.stroke()
    }
    for (let i = 0; i < 15; i++) {
      let a = 0.28 + i * 0.184
      line(c, 23 * cos(a), 23 * sin(a), 37 * cos(a), 37 * sin(a), I, 1.1)
      oval(c, 30 * cos(a), 30 * sin(a), 1.2, 1.2, P)
    }
  })
}
function attendant(c, x, y, d) {
  group(
    c,
    x,
    y,
    d,
    () => {
      path(
        c,
        'M16 -219L44 -176 53 -215Q52 -222 57 -233Q67 -245 62 -234L62 -215L55 -159Q52 -151 44 -157L10 -188Z',
        A,
        I,
        1.9,
      )
      path(
        c,
        'M-29 -14L-29 -110L-2 -132L-13 -15Q-11 -7 13 -6L19 0H-32Z M-1 -109L25 -120L34 -65 L58 -10L80 -3L80 0H49L14 -52Z',
        A,
        I,
        2,
      )
      path(
        c,
        'M-32 -118L-20 -157 Q-22 -185 -38 -211 L-19 -226L-15 -248H9V-226 L29 -212Q27 -181 13 -161L21 -120Z',
        A,
        I,
        1.9,
      )
      path(c, 'M-22 -151L17 -159L58 -85L-37 -91Z', P, I, 1.8)
      for (let j = 0; j < 7; j++) line(c, -6 + j * 3, -149, -21 + j * 11, -92, L, 0.7)
      path(c, 'M-23 -153 L17 -161 L22 -151 L-25 -142Z', G, I, 1.4)
      path(
        c,
        'M-18 -219L-20 -272Q6 -307 23 -268L32 -255 L24 -254L23 -239Q21 -235 4 -238L7 -219Z',
        A,
        I,
        1.7,
      )
      path(
        c,
        'M6 -263Q13 -271 22 -263Q16 -260 6 -263 M4 -271Q10 -277 21 -272 M18 -248L25 -248',
        P,
        I,
        1.5,
      )
      oval(c, 15, -264, 2.8, 2.8, I)
      path(c, 'M-3 -276L19 -274Q18 -295 -17 -289Q-38 -288 -38 -251L-51 -218L2 -216Z', B, I, 2)
      for (let j = 0; j < 8; j++) line(c, -34 + 4 * j, -268, -46 + 6 * j, -222, T, 1)
      path(c, 'M-36 -272Q-12 -280 21 -274L20 -281Q-3 -287 -36 -279Z', G, I, 1.4)
      oval(c, -4, -248, 4, 6, G, I)
      collar(c, -4, -228, 0.85)
      path(
        c,
        'M-32 -211Q-42 -210 -37 -196L-11 -149L62 -174Q73 -173 85 -184Q88 -190 78 -185L60 -185L-3 -166L-19 -206',
        A,
        I,
        2,
      )
      path(c, 'M38 -178L49 -181L52 -171L42 -167Z M52 -217L63 -217L63 -207L51 -206Z', G, I, 1.5)
      path(c, 'M27 -191 L89 -191 Q79 -179 56 -183Q40 -182 27 -191Z', L, I, 1.4)
      lotus(c, 60, -195, 0.85)
    },
    0,
    1,
  )
}
function plaster(c) {
  let r = rand(802)
  rect(c, 0, 215, 1180, 580, grad(c, 0, 220, 135, 782, '#dcad74', '#efd296', '#e6bf81', '#cf9859'))
  for (let j = 0; j < 850; j++)
    oval(
      c,
      1120 * r(),
      219 + r() * 568,
      r() * 41,
      r() * 25,
      j % 2 ? '#fff3bb12' : '#8846110e',
      null,
      0,
      r(),
    )
  for (let x = 0; x < 1180; x += 32) line(c, x, 232, x, 661, '#a1432b38', 1.05)
  for (let y = 243; y < 660; y += 32) line(c, 0, y, 1170, y, '#a1432b38', 1.05)
  band(c, 222)
  band(c, 665)
  for (let x = 0; x < 1200; x += 37) group(c, x, 273, 0.86, () => sign(c, x))
  line(c, 0, 297, 1200, 297, I, 2)
  for (let j of [0, 1]) {
    let X = j ? 1010 : 112
    group(
      c,
      X,
      0,
      j ? -1 : 1,
      () => {
        for (let x of [18, 130, 170]) {
          rect(c, x - 19, 300, 39, x === 18 ? 358 : 120, '#ffefb322', I, 1.3)
          for (let i = 0; i < (x === 18 ? 11 : 3); i++)
            group(c, x, 318 + i * 32, 1, () => sign(c, i + x + j))
        }
        for (let a = 0; a < 3; a++) {
          line(c, 46 + a * 12, 660, 50 + a * 8, 461 + a * 32, L, 4)
          lotus(c, 50 + a * 8, 461 + a * 32, 1)
        }
        for (let x = 252; x < 310; x += 34) {
          for (let i = 0; i < 2; i++) group(c, x, 321 + i * 32, 1, () => sign(c, x + i))
        }
      },
      0,
      1,
    )
  }
  attendant(c, 242, 658, 1)
  attendant(c, 884, 658, -1)
  rect(c, 0, 658, 1200, 8, I)
  // A painted stretch of the Nile under the baseline.
  rect(c, 0, 699, 1180, 86, L, I, 2)
  for (let k = 0; k < 4; k++)
    for (let a = 0; a < 50; a++)
      poly(
        c,
        [
          [a * 24, 713 + 17 * k],
          [a * 24 + 12, 706 + k * 17],
          [a * 24 + 24, 713 + k * 17],
        ],
        null,
        T,
        2,
        false,
      )
  for (let i = 0; i < 13; i++) {
    let x = i * 99 + 25
    line(c, x, 793, x, 735, G, 2.4)
    lotus(c, x, 736, 1.29)
    path(c, 'M' + (x + 25) + ' 750 q16 -16 35 -2 l11 -6 -1 14 -10 -5 q-16 12 -35 -1', G, I, 1)
    oval(c, x + 31, 749, 2, 2, B)
  }
  for (let x of [20, 1095]) {
    line(c, x, 250, x, 659, B, 8)
    line(c, x + 5, 250, x + 5, 659, G, 3)
  }
  grain(c, 0.095)
}
function wear(c) {
  let r = rand(6352)
  for (let j = 0; j < 235; j++) {
    let x = 1130 * r(),
      y = 214 + 580 * r(),
      w = r() ** 3 * 15
    let chain = []
    for (let i = 0; i < 11; i++) chain.push([x + w * r() * cos(i * 0.57), y + w * r() * sin(i * 0.57)])
    poly(c, chain, j % 3 ? '#f9dfb352' : '#a77b4c40')
  }
  for (let j = 0; j < 29; j++) {
    let x = r() * 1160,
      y = r() * 580 + 218
    for (let i = 0; i < 13; i++) {
      let u = x + r() * 21 - 13,
        v = y + r() * 8
      line(c, x, y, u, v, '#7a4e2b61', 0.8)
      line(c, x + 1, y, u + 1, v, '#f7d29e60', 0.8)
      x = u
      y = v
    }
  }
  grain(c, 0.19)
}
function cartouche(c, x, y) {
  group(c, x, y, 1, () => {
    rect(c, -105, -23, 210, 46, G, I, 2, 23)
    rect(c, -101, -19, 202, 38, P, L, 2, 19)
    for (let j = 0; j < 4; j++) txt(c, '鹈鹕测试'[j], j * 28 - 42, 0, 25, B, song, 'center', 700)
    group(c, -78, 0, 1, () => sign(c, 1))
    group(c, 78, 0, 1, () => sign(c, 4))
    for (let i = 0; i < 2; i++) line(c, 105 + i * 4, -25, 105 + i * 4, 25, I, 2)
  })
}
export function draw(c, { t, x, y, k }) {
  // Ease into a profile pose, hold it for a complete two-beat pair, return to phase.
  let h = S(1.56, 2.28, t) * S(4.44, 3.72, t)
  let q = t + (t < 3 ? (2.19 - t) * h : -2 + (4.19 - t) * h),
    dx = -60 - (q - 2.19) * 10
  layer(c, '02-wall', plaster, dx, 1130)
  cartouche(c, 560 + dx, 325)
  rider(c, (500 + (x - 500) * 0.8) * (1 - h) + (560 + dx) * h, y, k, q, {
    body: P,
    shade: '#d6bf83',
    ink: I,
    bike: L,
    beak: G,
    sac: A,
    metal: G,
    spokes: 8,
    lw: 2.9,
    nod: -0.24 * h,
    face(z) {
      path(z, 'M-26 -256 Q-21 -307 37 -284 L49 -276L22 -269L8 -233L-31 -211Z', B, I, 2.3)
      for (let j = 0; j < 8; j++)
        line(z, -23 + j * 5.8, -262, -26 + j * 4.9, -219 - j * 2.3, j % 2 ? T : G, 2)
      path(z, 'M-26 -263 Q-7 -278 45 -277 L44 -285 Q-12 -288 -25 -271Z', G, I, 1.5)
      oval(z, 21, -293, 16, 16, A, I, 2.1)
      oval(z, 21, -293, 13, 13, null, G, 1.6)
      path(z, 'M12 -261Q29 -268 37 -268Q46 -268 50 -261 Q41 -250 30 -255Z', P, I, 2.7)
      oval(z, 37, -261, 5, 5, I)
      oval(z, 38, -262, 1.15, 1.15, G)
      path(z, 'M30 -254L19 -245 M44 -256L31 -246 Q26 -241 31 -241', null, I, 2.8)
    },
    plumage(z) {
      collar(z, 6, -232, 0.85)
    },
    detail(z) {
      for (let j = 0; j < 8; j++)
        group(
          z,
          -87 + j * 8,
          -172 + j * 0.8,
          0.82,
          () => path(z, 'M0 0L25 -9Q35 -12 29 1L3 8Z', [L, G, B, T][j % 4], I, 1.7),
          0.24,
        )
      path(z, 'M-18 -174 Q9 -146 44 -156 L45 -145Q0 -139 -18 -174', L, I, 1.6)
    },
    wheel(z, m) {
      for (let j = 0; j < 8; j++)
        group(
          z,
          0,
          0,
          1,
          () => {
            path(z, 'M6 0L40 -4L47 0L40 4Z', j % 2 ? L : G, I, 1.3)
          },
          m.wheel + (j * pi) / 4,
        )
      oval(z, 0, 0, 6, 6, A, I, 1.3)
    },
  })
  layer(c, '02-wear', wear, dx, 1130)
  vignette(c, 0.16)
}

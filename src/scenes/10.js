import {
  pi,
  TAU,
  sin,
  cos,
  group,
  ctx,
  canvas,
  rect,
  oval,
  path,
  line,
  poly,
  alpha,
  layer,
  grad,
  grain,
  rand,
  vignette,
  S,
} from '../kit/index.js'
import { rider } from '../rig/bird.js'

const I = '#221517',
  D = '#421b18',
  R = '#9e3318',
  G = '#eb9d39',
  T = '#29554a'
function petal(c, x, y, k, p) {
  group(c, x, y, k, () => {
    for (let j = 0; j < 8; j++)
      group(
        c,
        0,
        0,
        1,
        () => {
          path(c, 'M-1 2Q-7 11 0 15Q7 11 1 2Z', p, I, 1.1)
          oval(c, 0, 10, 1.3, 2.6, I)
        },
        (j * pi) / 4,
      )
    oval(c, 0, 0, 5, 5, G, I, 1.2)
    oval(c, 0, 0, 2, 2, I)
  })
}
function frond(c, x, y, k, a, col) {
  group(
    c,
    x,
    y,
    k,
    () => {
      path(
        c,
        'M0 4C7 -34 -59 -57 -11 -115Q-21 -98 2 -77Q15 -60 10 -31Q25 -65 57 -55 C75 -38 52 -7 36 -26Q32 -45 49 -40Q54 -36 47 -31 Q48 -40 43 -32 Q39 -22 52 -28Q68 -43 46 -49Q25 -50 17 -8L0 4Z',
        col,
        I,
        2,
      )
      path(c, 'M0 0Q13 -48 -17 -82M-3 -23Q-35 -50 -20 -81', null, G, 1.3)
      for (let j = 0; j < 8; j++) oval(c, -11 - j * 1.5, -32 - j * 6, 1.6, 2.4, G)
    },
    a,
  )
}
function wing(c) {
  // Perforated verge of the leather mountain-piece.
  path(c, 'M-112 662L-140 390L-75 290L0 223Q25 337 97 430Q129 479 137 557Q163 649 82 672Z', I, I, 4)
  for (let j = 0; j < 8; j++) {
    let x = [11, 27, 51, 80, 101, 116, 122, 122][j],
      y = 306 + j * 44
    frond(c, x - 35, y + 54, 0.64, -0.38, R)
    petal(c, x, y, 0.88, G)
    path(c, 'M' + (x - 9) + ' ' + y + 'q-20 26 -11 48', null, G, 1.6)
  }
  for (let j = 0; j < 5; j++) frond(c, -71 + j * 6, 432 + j * 53, 0.85, -0.18, T)
  for (let j = 0; j < 11; j++) petal(c, -41 + j * 5, 350 + j * 28, 0.61, R)
  path(c, 'M-38 656Q33 609 21 486Q3 366 -14 286 M61 653Q95 590 74 500', null, G, 2.5)
  for (let j = 0; j < 6; j++) petal(c, 19 + j * 7, 477 + j * 29, 0.64, j % 2 ? G : R)
  rect(c, -29, 664, 20, 124, I)
}
function screen(c) {
  let glow = c.createRadialGradient(550, 483, 60, 550, 475, 600)
  glow.addColorStop(0, '#ffeb9e')
  glow.addColorStop(0.52, '#f5b347')
  glow.addColorStop(0.8, '#a64b19')
  glow.addColorStop(1, '#551f18')
  rect(c, 0, 215, 1100, 580, glow)
  let r = rand(113)
  for (let j = 0; j < 1150; j++) line(c, j, 217, j, 782, j % 2 ? '#ffdfa028' : '#7e371018', r() * 0.8)
  for (let j = 0; j < 560; j++)
    line(c, 0, 219 + j, 1100, 219 + j, j % 2 ? '#ffdfa022' : '#7e371024', r() * 0.8)
  for (let j = 0; j < 220; j++) {
    let x = r() * 1180,
      y = 219 + r() * 560
    oval(c, x, y, r() * 68, r() * 33, j % 2 ? '#fffbc708' : '#51290b09')
  }
  for (let d of [-1, 1]) group(c, 550 - 395 * d, 0, d, () => wing(c), 0, 1)
  for (let x = 0; x < 1200; x += 45) {
    path(c, 'M' + x + ' 223 q22 66 45 0Z', I, I, 2)
    petal(c, x + 23, 234, 0.78, G)
  }
  rect(c, 0, 660, 1200, 10, I)
  rect(c, 0, 673, 1200, 117, D)
  for (let j = 0; j < 35; j++) {
    let x = 38 * j
    group(c, x, 684, 1, () => {
      path(c, 'M0 0Q-35 33 -1 60Q32 33 0 0', I, R, 1.9)
      path(c, 'M1 4Q25 37 0 56Q-27 38 1 4', null, G, 1.2)
      petal(c, 0, 32, 0.81, R)
      if (j % 2) petal(c, 19, 2, 0.42, G)
    })
  }
  rect(c, 0, 746, 1200, 35, I)
  line(c, 0, 748, 1200, 748, G, 2)
  grain(c, 0.085)
}
// The punch is applied to a transparent leather sheet. Every perforation reveals
// the animated backlight and anything behind the puppet at that position.
function punch(c, fn) {
  c.save()
  c.globalCompositeOperation = 'destination-out'
  fn(c)
  c.restore()
}
function puppet(c, t) {
  rider(c, 0, 0, 1, t, {
    body: I,
    ink: I,
    beak: R,
    sac: D,
    shade: I,
    metal: G,
    bike: R,
    spokes: 0,
    wheelFill: I,
    simple: true,
    lw: 3,
    behind(z) {
      path(
        z,
        'M-117 -174 Q-150 -194 -157 -237 Q-148 -224 -129 -227 Q-139 -234 -133 -263 Q-92 -239 -68 -186Z',
        I,
        G,
        1.4,
      )
      for (let j = 0; j < 2; j++) frond(z, -89 + j * 25, -190, 0.64, -0.51 + j * 0.5, j ? R : T)
      punch(z, () => {
        for (let j = 0; j < 6; j++) oval(z, -149 + j * 7, -221 + j * 6, 1.8, 2.4, I)
      })
    },
    wheel(z, m) {
      for (let j = 0; j < 12; j++)
        group(
          z,
          0,
          0,
          1,
          () => {
            path(z, 'M8 0Q15 -4 34 -7L42 -1L33 6Q17 6 8 0Z', j % 3 ? R : T, G, 0.9)
            punch(z, () => {
              oval(z, 28, 0, 9, 3, I)
              oval(z, 45, 0, 2, 2, I)
              oval(z, 42, 7, 1.8, 1.8, I)
            })
          },
          m.wheel + (pi * j) / 6,
        )
      petal(z, 0, 0, 0.83, G)
    },
    face(z) {
      path(
        z,
        'M-7 -239Q-27 -256 -15 -283Q-36 -306 -7 -325Q7 -343 -9 -356Q26 -355 31 -321Q72 -309 47 -272Q22 -243 -7 -239Z',
        I,
        G,
        1.1,
      )
      path(z, 'M-13 -282 Q-3 -307 22 -299 Q42 -293 40 -311Q57 -277 42 -273Q17 -287 6 -260Z', R, G, 1.8)
      frond(z, -4, -283, 0.57, 0.17, T)
      petal(z, 17, -303, 0.91, R)
      petal(z, -3, -262, 0.76, G)
      path(z, 'M11 -259 Q31 -283 52 -261 Q31 -244 11 -259Z', R, G, 2)
      path(z, 'M52 -248Q91 -243 144 -233Q75 -193 52 -248Z', R, G, 1.6)
      path(z, 'M68 -257 Q121 -250 165 -234', null, G, 1.7)
      punch(z, () => {
        path(z, 'M18 -261Q32 -274 46 -261Q32 -249 18 -261Z', I)
        for (let j = 0; j < 11; j++) {
          oval(z, 56 + 9 * j, -259 + 2.3 * j, 2, 1.5, I)
          oval(z, 59 + 8 * j, -234 + sin(j * 0.28) * 24, 1.6, 1.9, I)
        }
        for (let j = 0; j < 7; j++) oval(z, 15 + j * 4, -337 + j * 6, 1.55, 2.32, I)
        for (let j = 0; j < 6; j++) oval(z, 71 + j * 9, -236 + 1.3 * j, 3.3, 5.5, I, null, 1, 0.3)
        for (let j = 0; j < 9; j++) oval(z, 1 + j * 4, -280 - sin(j * 0.25) * 8, 1.4, 1.8, I)
      })
      oval(z, 35, -262, 5, 6, I)
      oval(z, 36, -263, 1.5, 1.5, G)
    },
    plumage(z) {
      path(z, 'M-5 -239Q25 -217 35 -230L41 -208Q27 -198 -7 -222Z', T, G, 1)
      for (let i = 0; i < 8; i++) {
        let x = i * 5
        punch(z, () => oval(z, x, -224 + sin(i * 0.29) * 11, 1.6, 3.9, I, null, 1, -0.38))
      }
      petal(z, 6, -207, 0.8, R)
    },
    detail(z) {
      path(z, 'M-106 -173Q-44 -203 -7 -174Q18 -153 60 -157Q18 -130 -52 -160Z', R, G, 1.3)
      for (let i = 0; i < 4; i++) petal(z, -87 + i * 21, -174 + sin(i * 2) * 3, 0.68, i % 2 ? T : G)
      punch(z, () => {
        for (let j = 0; j < 13; j++) oval(z, -107 + j * 8, -191 + 3 * cos(j * 0.64), 2.2, 2.7, I)
        for (let j = 0; j < 13; j++)
          oval(z, -76 + j * 10, -166 + 18 * sin(j * 0.16), 2.1, 3.6, I, null, 1, -0.74)
      })
      petal(z, 3, -166, 0.87, G)
      petal(z, 66, -158, 0.45, G)
    },
    front(z, m) {
      for (let [x, y] of m.legs[1]) oval(z, x, y, 3.6, 3.6, R, G, 0.8)
      oval(z, 0, -65, 5, 5, I, G, 1.3)
    },
  })
}
let leather
export function draw(c, { x, y, t, q, k }) {
  let flicker = 0.5 + 0.31 * sin(t * 9) + 0.19 * cos(t * 17),
    dx = -50 - 12 * (t - 3)
  layer(c, '10-screen', screen, dx, 1100)
  alpha(c, 0.08 * flicker, () => rect(c, 0, 219, 1000, 563, '#ffefa4'))
  if (!leather) leather = canvas(800, 800)
  let z = ctx(leather)
  z.clearRect(0, 0, 800, 800)
  group(z, 400, 770, 2, () => puppet(z, q))
  group(c, x, y, k, () => {
    for (let [a, b, X] of [
      [-25, -181, -28],
      [67, -158, 151 + 21 * sin(q * pi)],
      [-7, -66, -132 + 26 * cos(q * TAU)],
    ]) {
      line(c, a, b, X, 181, I, 5)
      line(c, a + 0.6, b, X + 0.6, 181, '#b8662f', 1)
    }
    alpha(c, 0.21, () => c.drawImage(leather, -193, -381, 400, 400))
    c.drawImage(leather, -200, -385, 400, 400)
    // A slight tug reveals the puppeteer's hand on the downbeat.
    let h = S(1.55, 2.12, q) * S(4.43, 3.75, q)
    group(
      c,
      132 + 14 * sin(q * pi),
      191 - 116 * h,
      0.94,
      () => {
        path(
          c,
          'M23 86L6 29Q-17 16 -14 -4Q-14 -22 2 -19L11 -8L21 -14Q29 -13 23 -6L16 1Q44 11 48 26L81 74Z',
          I,
          I,
          3,
        )
        for (let j = 0; j < 3; j++) line(c, -12, -10 + j * 7, 5, -14 + j * 7, D, 2)
      },
      -0.19,
    )
  })
  vignette(c, 0.43)
}

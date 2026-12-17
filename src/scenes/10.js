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
  // Side leather cut-outs. Burnished pinpricks describe the tree on the screen.
  for (let d of [-1, 1])
    group(
      c,
      550 - 421 * d,
      0,
      d,
      () => {
        wing(c)
        for (let i = 0; i < 74; i++) {
          let t = i / 73,
            x = -6 + 133 * (1 - (1 - t) ** 1.9),
            y = 275 + 363 * t
          if (i > 34) oval(c, x, y, 1.5, 1.85, i % 3 ? '#f6c261' : '#f7e3a7')
        }
        for (let i = 0; i < 5; i++) {
          let x = -60 + i * 9,
            y = 414 + i * 46
          for (let j = 0; j < 9; j++) {
            let a = (j * TAU) / 9
            oval(c, x + 14 * cos(a), y + 14 * sin(a), 1.1, 2.1, G, null, 1, a)
          }
        }
      },
      0,
      1,
    )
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
function puppet(c, t, lift) {
  rider(c, 0, 0, 1, t, {
    eyeStyle: false,
    headShift: 0,
    nod: -0.047 * lift + 0.018 * cos(t * TAU),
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
      // One eccentric jewel keeps the stepped wheel rotation perceptible.
      group(
        z,
        0,
        0,
        1,
        () => {
          path(z, 'M9 0Q18 -11 41 -4L44 2Q22 12 9 0', G, I, 1.7)
          punch(z, () => oval(z, 28, 0, 8.4, 3.2, I))
          oval(z, 45, 0, 3.4, 3.4, R, I, 1)
        },
        m.wheel,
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
      oval(z, 35, -262, 4.7, 5.35, I)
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
      path(z, 'M-101 -174Q-50 -198 -19 -180 M-100 -166Q-52 -158 -31 -149', null, G, 0.92)
      petal(z, 3, -166, 0.87, G)
      petal(z, 66, -158, 0.45, G)
    },
    front(z, m) {
      let [knee, foot] = m.legs[1].slice(1)
      for (let [x, y] of [knee, foot]) {
        oval(z, x, y, 3.5, 3.5, I, G, 1.05)
        oval(z, x, y, 1.5, 1.5, R)
      }
      for (let [x, y] of [
        [-44, -174],
        [67, -158],
        [0, -65],
      ]) {
        oval(z, x, y, 4, 4, D, G, 0.9)
        oval(z, x - 1, y - 1, 1.5, 1.5, G)
      }
      oval(z, 0, -65, 5, 5, I, G, 1.3)
    },
  })
}
let leather, shadow, puppetTime
function fingers(c, x, y, tilt, d) {
  // Back of the hand stays behind the stick. Three curled fingers and the thumb
  // cross in front of it. The wrist extends below the edge of the screen.
  group(
    c,
    x,
    y,
    d,
    () => {
      // Follow the stick with the fingers, but keep each forearm reaching from
      // below the curtain rather than rotating the entire arm with the grip.
      const ex = (cos(tilt) * d * 108 + sin(tilt) * 199) * d
      const ey = -sin(tilt) * d * 108 + cos(tilt) * 199
      path(
        c,
        'M' +
          (ex - 18) +
          ' ' +
          (ey + 54) +
          ' Q-4 76 9 41Q6 33 -4 24Q-14 17 -9 -4L1 -18Q8 -24 19 -13L25 7L31 21Q41 30 44 43Q53 70 ' +
          (ex + 53) +
          ' ' +
          (ey + 29) +
          'Z',
        I,
        '#9d5222',
        1.35,
      )
      path(c, 'M15 -9Q21 -26 11 -29Q8 -29 6 -22L1 -12L0 0L14 12L21 1Z', I, I, 1.6)
      line(c, -1, -38, 0, 32, '#9a582d', 5.4)
      line(c, -1, -38, 0, 32, I, 3.7)
      for (let i = 0; i < 4; i++)
        group(
          c,
          -2 + i * 0.72,
          -13 + i * 8,
          1 - 0.06 * i,
          () => {
            path(c, 'M13 0Q5 -4 -9 -3Q-16 -3 -14 4Q-10 10 9 7L13 4Z', I, '#bc7834', 1.05)
            line(c, -10, 6, -4, 6, '#57281d', 0.7)
          },
          -0.17,
        )
      path(c, 'M21 24Q4 18 6 6Q9 1 1 -6Q-4 -12 0 -15Q4 -20 13 -12L23 -3L30 19', I, '#aa602e', 1.25)
      path(c, 'M11 49L36 31L44 43L20 64Z', D, I, 2.5)
      line(c, 14, 49, 36, 34, '#bd7636', 1)
      line(c, 21, 60, 42, 43, '#bd7636', 1)
      for (let i = 0; i < 4; i++) oval(c, 20 + 5 * i, 54 - 3.5 * i, 1.45, 1.6, G)
    },
    tilt,
    1,
  )
}
function fringe(c, x, y, t, d) {
  let angle = 0.085 * sin(t * 3.5 + d)
  group(
    c,
    x,
    y,
    0.95,
    () => {
      line(c, 0, 0, 0, 38, I, 2.3)
      oval(c, 0, 32, 4.5, 4.5, R, I, 1.65)
      path(c, 'M0 34Q-31 66 0 80Q31 66 0 34', D, I, 2.5)
      petal(c, 0, 60, 0.95, G)
      for (let i = -3; i <= 3; i++)
        line(c, 0, 78, i * 2.1 + d * 5 * sin(t * 4), 103 - 1.4 * Math.abs(i), i % 2 ? D : I, 1.7)
      oval(c, 0, 79, 4, 3, G, I, 1.5)
    },
    angle,
  )
}
export function draw(c, { x, y, t, q, k }) {
  let flicker = 0.5 + 0.31 * sin(t * 9) + 0.19 * cos(t * 17),
    dx = -50 - 12 * (t - 3)
  layer(c, '10-screen', screen, dx, 1100)
  let cx = x + 32 * sin(t * 4),
    cy = 448 + 47 * sin(t * 2.2)
  let light = c.createRadialGradient(cx, cy, 18, cx, cy, 236 + 40 * flicker)
  light.addColorStop(0, '#fffce676')
  light.addColorStop(1, '#ffb73600')
  rect(c, cx - 293, 219, 590, 441, light)
  for (let i = 0; i < 35; i++) {
    let X = dx + 294 + ((i * 179.1 + t * (8 + 5 * cos(i))) % 513),
      Y = 624 - ((13.7 * i + t * 12) % 323)
    oval(c, X, Y, 0.5 + (i % 3) * 0.32, 0.6 + (i % 3) * 0.54, '#fff9b4ac')
  }
  for (let d of [-1, 1])
    for (let j = 0; j < 2; j++) fringe(c, 550 + dx + (250 + j * 52) * d, 239 - 26 * j, t + j, d)
  if (!leather) {
    leather = canvas(800, 800)
    shadow = canvas(260, 260)
  }
  // One brief wheelie, held by the rod under the handlebar.
  let h = S(1.28, 1.98, q) * S(4.58, 3.81, q)
  let lift = S(2, 2.45, q) * S(3.66, 3.13, q)
  let angle = -0.156 * lift
  if (q !== puppetTime) {
    const z = ctx(leather), s = ctx(shadow)
    z.clearRect(0, 0, 800, 800)
    group(z, 400, 770, 2, () => puppet(z, q, lift))
    s.clearRect(0, 0, 260, 260)
    s.drawImage(leather, 0, 0, 260, 260)
    s.save()
    s.globalCompositeOperation = 'source-in'
    rect(s, 0, 0, 260, 260, '#56240b')
    s.restore()
    puppetTime = q
  }
  for (let d of [-1, 1]) {
    let cx = x + d * 189
    let fire = c.createRadialGradient(cx, 691, 0, cx, 691, 114)
    fire.addColorStop(0, '#ffad4d92')
    fire.addColorStop(1, '#ffad4d00')
    alpha(c, h, () => rect(c, cx - 119, 576, 238, 204, fire))
  }
  group(c, x, y, k, () => {
    let bars = [
      [-44, -174, -90 + 9 * sin(q * pi), 196, 0],
      [67, -158, 193 + 11 * sin(q * pi), 196 - 168 * h, 1],
      [0, -65, -196 + 8 * cos(q * TAU), 205 - 161 * h, -1],
    ]
    for (let [a, b, X, Y, d] of bars) {
      let ax = -90 + (a + 90) * cos(angle) - (b + 55) * sin(angle)
      let ay = -55 + (a + 90) * sin(angle) + (b + 55) * cos(angle)
      let theta = -Math.atan2(X - ax, Y - ay)
      line(c, ax, ay, X, Y, I, d ? 5.7 : 7.6)
      line(c, ax + 1, ay, X + 1, Y, '#bd743a', 1.18)
      if (d) fingers(c, X, Y, theta, d)
    }
    // Pivot about the axle; the rear tire stays on the shelf throughout.
    group(
      c,
      -90,
      -55,
      1,
      () => {
        c.translate(90, 55)
        alpha(c, 0.24, () => c.drawImage(shadow, -194 + 4 * sin(t * 2), -381, 400, 400))
        c.drawImage(leather, -200, -385, 400, 400)
      },
      angle,
    )
  })
  vignette(c, 0.45)
}

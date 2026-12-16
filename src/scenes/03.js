import {
  S,
  TAU,
  sin,
  cos,
  pi,
  grad,
  group,
  oval,
  rect,
  line,
  poly,
  path,
  alpha,
  rand,
  layer,
  grain,
  vignette,
  txt,
  kai,
} from '../kit/index.js'
import { paper, ink, wash } from '../kit/ink.js'
import { rider } from '../rig/bird.js'

const white = '#e8e3ce',
  stone = '#191a19',
  bone = '#d5ccaf',
  rock = '#262621'
function cart(c, x, y, t, turn, flag) {
  group(c, x, y, 1, () => {
    // A double-lipped silk canopy and people in the cab
    path(c, 'M-130 -207 Q-49 -229 -23 -257 Q4 -228 86 -207 L59 -205 Z', white)
    path(c, 'M-124 -200 Q-24 -210 84 -200 M-23 -270 V-83', null, white, 4.8)
    oval(c, -23, -263, 4.5, 7, white)
    for (let j = -5; j < 6; j++)
      path(c, 'M-23 -247 q' + j * 5 + ' 24 ' + j * 17 + ' 37', null, stone, 1.6)
    for (let j = 0; j < 18; j++) line(c, -120 + 11.8 * j, -202, -121 + 11.8 * j, -192, white, 1.8)
    path(c, 'M-97 -208 Q-93 -152 -85 -87 L-114 -87Z', white)
    for (let [j, h] of [[-54, 1]]) {
      group(c, j, -94, h, () => {
        path(c, 'M-26 -5 Q-29 -27 -21 -47 L-11 -76 L2 -76 Q12 -68 14 -48 L31 -8Z', white)
        path(c, 'M-14 -60 Q8 -37 27 -35 Q-4 -35 -12 -47 M-24 -9 Q-12 -17 11 -19', null, stone, 2)
        group(
          c,
          0,
          -78,
          1,
          () => {
            path(c, 'M-14 -4 Q-20 -25 -4 -27 L8 -25 L16 -12 L11 -11 L10 -4 L3 1 L-3 10Z', white)
            path(
              c,
              'M-29 -24 L-31 -30 L-13 -30 L-13 -39 L-2 -40 L1 -30 L14 -29 L10 -22 L-12 -21 L-26 -8Z',
              white,
            )
            oval(c, 5, -16, 2.3, 1.6, stone)
            path(c, 'M-8 -22 Q-9 -10 9 -5 L5 7 Q-13 1 -13 -20', stone)
          },
          0,
          1,
        )
      })
    }
    // Reins, pole and cab

    path(c, 'M-90 -114 L54 -114 L67 -62 L-74 -60 L-96 -103 Z', stone, white, 4.5)
    rect(c, -78, -107, 127, 10, white)
    for (let i = -68; i < 57; i += 11) line(c, i, -96, i + 7, -68, white, 2.5)
    path(c, 'M0 -61 Q93 -75 176 -123 L198 -116 M177 -128 Q197 -123 218 -125', null, white, 5)
    // Wheel and axle bosses
    group(
      c,
      -9,
      -56,
      1,
      () => {
        oval(c, 0, 0, 52.5, 52.5, stone, white, 6)
        oval(c, 0, 0, 45, 45, null, white, 1.3)
        for (let i = 0; i < 24; i++)
          line(c, 0, 0, 46 * cos((i * TAU) / 24), 46 * sin((i * TAU) / 24), white, 2.3)
        oval(c, 0, 0, 12, 12, white, stone, 2)
        oval(c, 0, 0, 6, 6, stone)
        oval(c, 0, 0, 3, 3, white)
        oval(c, 0, -38, 3, 3, white)
      },
      (t * marchSpeed) / 55.5,
    )
    // Figure at the prow turns, pointing out the strange arrival
    group(c, 40, -103, 0.84, () => {
      path(c, 'M-19 -4 L-11 -51 L4 -59 L11 -36 L28 -11 Z M-14 -40 Q-42 -28 -35 -12 L-7 -22Z', white)
      group(
        c,
        0,
        -59,
        turn < 0.5 ? 1 : -1,
        () => {
          path(
            c,
            'M-9 6 Q-19 -10 -8 -17 L8 -16 L15 -5 L9 -4 L8 4 L2 8 M-18 -20 L9 -21 L13 -13 L-7 -13 L-11 -4 L-16 -6Z',
            white,
          )
          oval(c, 5, -8, 1.8, 1.5, stone)
        },
        0,
        1,
      )
      group(
        c,
        -5,
        -43,
        1,
        () => path(c, 'M-4 -3 L25 -7 L49 -3 L55 -7 L53 0 L44 0 L19 4 L1 11Z', white),
        -turn * 0.83,
      )
    })
    path(c, 'M34 -140 Q58 -124 78 -137 L81 -142 L83 -135 Q63 -113 35 -117Z', white, stone, 1.25)
    oval(c, 82, -138, 4, 4, white)
    if (flag) {
      line(c, -92, -79, -144, -257, white, 4)
      path(c, 'M-140 -252 q-32 -13 -73 4 t-53 -9 q12 28 67 21 l-36 18 q41 3 99 -9Z', white)
      path(c, 'M-143 -241 Q-196 -246 -214 -237', null, stone, 3)
    }
  })
}
// One stride per second. All four feet travel backwards relative to the
// torso during stance. At lift-off and touchdown the horizontal speed
// matches the ground, including its camera motion.
export const marchSpeed = 134
export function hoof(t, hind, near) {
  const contact = 0.595,
    phase = (hind ? 0 : 0.25) + (near ? 0.5 : 0)
  const u = t - phase - Math.floor(t - phase),
    swing = Math.max(0, (u - contact) / (1 - contact))
  const reach = marchSpeed * (contact / 2 - u + swing * swing * (3 - 2 * swing))
  const lift = sin(pi * swing) ** 2
  return {
    u,
    reach,
    lift,
    x: (hind ? -42 : 42) + reach,
    y: -0.8 - (hind ? 25 : 29) * lift,
    grounded: u <= contact,
  }
}
function horse(c, x, y, t, u) {
  let q = t * TAU
  group(c, x, y, 1, () => {
    function legs(near) {
      for (let hind of [true, false]) {
        let { x: X, y: Y, lift, reach, u: phase } = hoof(t, hind, near)
        let hip = hind ? -41 : 41,
          h = -97 - 2.4 * cos(q * 2)
        const colour = near ? white : '#ada892'
        const knee = hip + (hind ? 15 : 4) + reach * 0.37 + lift * (hind ? 4 : 14)
        const jointY = h + (Y - h) * (hind ? 0.36 : 0.53)
        const heel = hind ? hip - 11 + reach * 0.58 - 7 * lift : knee + (X - knee) * 0.52 - 8 * lift
        const ankleX = X - 6 - 3.5 * lift
        const ankleY = Y - 11
        const flex = hind ? Y - 34 - lift * 6 : jointY + (ankleY - jointY) * 0.43
        let contour = [
          [hip - 15, h - 10],
          [hip + 13, h - 11],
          [knee + 6, jointY - 5],
          [knee + 4, jointY + 3],
          [heel + 3.5, flex],
          [ankleX + 3.5, ankleY],
          [X + 3, Y - 5],
          [X - 5, Y - 3],
          [ankleX - 4, ankleY],
          [heel - 4, flex + 2],
          [knee - 6, jointY],
          [hip - 11, h + 12],
        ]
        poly(c, contour, colour, stone, near ? 1.15 : 1.8)
        // Maintain a solid silhouette at the hock even when the leg folds back.
        poly(
          c,
          [
            [hip, h],
            [knee, jointY],
            [heel, flex],
            [ankleX, ankleY],
            [X - 2, Y - 5],
          ],
          null,
          colour,
          6.65,
          false,
        )
        group(
          c,
          X,
          Y,
          1,
          () => {
            path(c, 'M-8 -7 L2 -7 Q7 -6 9 0 H-6 L-10 -2Z', colour, stone, 1)
            line(c, -6, -2, 5, -2, stone, 1)
          },
          lift * 0.3 * sin(phase * TAU),
        )
        if (near) {
          oval(c, hip, h - 4, hind ? 16 : 14, 17, white)
          path(
            c,
            'M' + (hip - 7) + ' ' + (h + 1) + ' q3 10 ' + (knee - hip + 2) + ' ' + (jointY - h - 7),
            null,
            stone,
            1.35,
          )
          line(c, heel - 2, flex + 2, ankleX - 1, ankleY - 1, stone, 1)
          oval(c, knee, jointY, 3, 2.2, stone)
        }
      }
    }
    legs(false)
    group(c, 0, -5 - 4 * cos(q * 2), 1, () => {
      path(
        c,
        'M-48 -115 C-99 -160 -72 -45 -132 -80 Q-116 -64 -103 -66 Q-112 -62 -125 -65 C-80 -36 -85 -99 -56 -91Z',
        white,
      )
      path(c, 'M-64 -113 Q-84 -115 -92 -82 L-108 -71 M-69 -102 Q-85 -67 -94 -63', null, stone, 1.4)
      path(
        c,
        'M-65 -96 C-74 -133 -43 -136 -16 -121 Q24 -112 34 -151 Q38 -170 60 -183 L64 -199 L73 -184 L78 -197 L79 -180 L105 -155 L101 -146 L93 -147 L76 -157 Q70 -143 70 -117 Q68 -90 47 -84 Q20 -86 -7 -82 Q-18 -88 -34 -79 L-57 -83Z',
        white,
      )
      path(c, 'M60 -186 Q25 -187 2 -139 L19 -147 L15 -134 Q25 -134 31 -145 Q46 -180 60 -186', white)
      for (let i = 0; i < 9; i++)
        line(c, 50 - i * 2, -179 + i * 3.9, 34 - i * 2.7, -178 + i * 5, stone, 1.3)
      path(
        c,
        'M-55 -122 Q-26 -110 -44 -84 M-3 -111 Q14 -108 21 -130 M45 -152 Q51 -125 39 -111 Q30 -98 47 -94 M62 -174 Q57 -153 70 -138 M91 -161 L84 -151 M63 -174 L86 -154',
        null,
        stone,
        2.7,
      )
      oval(c, 77, -171, 3, 2.5, stone)
      oval(c, 99, -153, 1.7, 1.7, stone)
      path(c, 'M-43 -125 L-15 -80 M-32 -125 L-6 -82 M16 -118 Q42 -105 73 -123', null, stone, 4)
      for (let j = 0; j < 5; j++) oval(c, -38 + j * 5, -116 + j * 7, 1.8, 1.9, white)
      for (let j = 0; j < 7; j++) oval(c, 19 + j * 8, -113 + sin(j * 0.55) * 4, 1.6, 1.6, white)

      if (u > 0)
        group(
          c,
          69,
          -184,
          u,
          () => {
            path(c, 'M0 0 Q-6 -22 -35 -20 Q-22 -32 -10 -27 Q-19 -33 -28 -34 Q1 -38 2 -3Z', white)
            path(c, 'M0 -6 Q-2 -24 -20 -25', null, stone, 1.5)
            oval(c, 0, 0.5, 6, 5.5, white, stone, 1.3)
            oval(c, 0, 0.5, 2.6, 2.5, stone)
          },
          0.19 * sin(q),
        )
    })
    legs(true)
    const bit = -157 - 4 * cos(q * 2)
    for (let j = 0; j < 2; j++) {
      const d = 'M-101 -138 Q-26 ' + (-114 + j * 15) + ' 92 ' + (bit + j * 2)
      path(c, d, null, stone, 4.75)
      path(c, d, null, white, 2.1)
    }
    oval(c, 92, bit, 4, 4, stone, white, 1.6)
    oval(c, -101, -138, 4, 4, white, stone, 1.3)
  })
}
function relief(c) {
  for (let y of [227, 235, 303, 311, 661, 670, 747, 754, 769])
    line(c, 0, y, 2040, y, bone, y % 2 ? 2.3 : 5.5)
  for (let i = 0; i < 25; i++) {
    let p = 87 * i
    group(c, p, 269, 1, () => {
      path(
        c,
        'M-44 0 L-23 -24 L23 -24 L44 0 L24 24 L-24 24Z M-36 0 L-17 -17 L15 -17 L36 0 L16 17 L-17 17Z',
        null,
        bone,
        3,
      )
      path(c, 'M-28 0 Q-4 -22 24 0 Q0 21 -28 0', bone)
      oval(c, 0, 0, 8, 8, stone)
      oval(c, 0, 0, 4, 4, bone)
    })
    group(c, p, 709, 1, () => {
      path(
        c,
        'M-44 -26L0 26L44 -26 M-44 26L0 -26L44 26 M-46 -15L-1 32L46 -15 M-46 15L-1 -32L46 15',
        null,
        bone,
        3,
      )
      for (let x of [-22, 22]) oval(c, x, 0, 10, 10, bone, stone, 1)
      for (let x of [-22, 22]) oval(c, x, 0, 4, 4, stone)
    })
  }
  for (let k = 0; k < 8; k++)
    group(c, k * 302, 350, 1, () => {
      path(
        c,
        'M-16 -2 Q55 -35 82 1 C95 25 50 42 51 15 A11 10 0 1 1 70 21 C81 12 76 -12 26 -1 L-16 3 Q-54 13 -64 -2 C-27 2 -29 0 -16 -2Z',
        bone,
      )
      path(
        c,
        'M-47 -9 Q48 -46 94 -10 Q112 3 139 -2 M12 17 Q25 11 42 7 Q49 47 100 22 Q116 9 110 -1',
        null,
        bone,
        2.8,
      )
      path(
        c,
        'M131 14 Q166 18 159 -4 C154 -20 116 -1 129 -23 L132 -13 Q175 -25 183 -6 Q192 -20 232 -15 Q212 -7 175 2 Q164 28 131 14Z',
        bone,
      )
      line(c, 163, 13, 115, 27, bone, 2)
    })
}
function weather(c) {
  let r = rand(93)
  for (let i = 0; i < 430; i++)
    wash(c, r() * 1980, 214 + r() * 570, r() * 32, 2 + r() * 22, i % 2 ? stone : white, i, 0.014)
  for (let j = 0; j < 13; j++) {
    let x = r() * 1980,
      y = r() * 500 + 217,
      pts = []
    for (let i = 0; i < 26; i++) pts.push([(x += r() * 16 - 7), (y += r() * 11)])
    ink(c, pts, 1.8, '#d8d0bf60', j, 0.7)
  }
  for (let j = 0; j < 32500; j++) {
    let x = r() * 1980,
      y = r() * 567 + 218
    oval(
      c,
      x,
      y,
      0.33 + r() ** 7 * 3,
      0.23 + r() ** 2 * 1.6,
      j % 2 ? '#e9e1cd6c' : '#1a181cb0',
      null,
      1,
      r() * 0.7,
    )
  }
}
export function draw(c, { x, y, t, q, k }) {
  paper(c, '#222321', 'han')
  const scroll = x - 500 - marchSpeed * (t + 0.6)
  layer(c, '03-carving', relief, scroll, 1980)
  let a = x
  // Pale, worn intaglio ridges along the road. Track the actual contacts.
  let r = rand(361)
  for (let j = 0; j < 396; j++) {
    let xx = 5 * j + scroll,
      delta = r(),
      dy = r(),
      w = r()
    if (xx < -15 || xx > 1010) continue
    line(c, xx, 665, xx + delta * 11, 664 + dy * 3, '#d3ccb38b', 0.5 + w)
  }
  cart(c, a - 467, 659, t, S(2, 2.28, t), true)
  horse(c, a - 284, 659, t, S(2.1, 2.38, t))
  cart(c, a + 329, 659, t, S(2.35, 2.6, t), false)
  horse(c, a + 512, 659, t, S(2.58, 2.93, t))
  rider(c, x, y, k, q, {
    ink: white,
    shade: stone,
    body: '#cbc9b8',
    beak: stone,
    sac: stone,
    bike: stone,
    metal: white,
    eye: stone,
    lw: 3.6,
    simple: true,
    spokes: 17,
    face(z) {
      for (let j = 0; j < 10; j++)
        line(z, 55 + j * 9, -242 + j * 0.65, 72 + j * 7, -213 + sin(j * 0.38) * 6, white, 2.2)
      path(z, 'M-13 -240 Q-28 -268 0 -282 Q12 -291 -7 -303 Q32 -300 10 -280 Q-7 -264 -13 -240', white)
      path(z, 'M-7 -269 Q-24 -290 -49 -276 Q-35 -304 -11 -286 Q-1 -283 -7 -269', white)
    },
    detail(z) {
      path(z, 'M-87 -172 Q-27 -210 14 -158 Q-48 -143 -87 -172', stone)
      path(
        z,
        'M-82 -173 Q-28 -191 -25 -169 C-24 -155 -43 -153 -43 -166 Q-43 -174 -34 -169 M-11 -161 Q-20 -173 -3 -174',
        null,
        white,
        3,
      )
      for (let i = 0; i < 7; i++) line(z, -117 + i * 10, -194, -95 + i * 10, -185, stone, 1.9)
    },
    wheel(z, m) {
      group(
        z,
        0,
        0,
        1,
        () => {
          for (let i = 0; i < 8; i++)
            oval(z, 42 * cos(i * pi * 0.25), 42 * sin(i * pi * 0.25), 3, 3, white)
        },
        m.wheel,
      )
    },
  })
  layer(c, '03-wear', weather, scroll, 1980)
  const X = 140 * t
  rect(
    c,
    0,
    218,
    1000,
    564,
    grad(c, X - 240, 220, X + 160, 450, '#c2ac7100', '#dac29115', '#edd39d04', '#8abbd000'),
  )
  grain(c, 0.26)
  vignette(c, 0.23)
  group(
    c,
    923,
    396,
    1,
    () => {
      rect(c, -17, -24, 34, 48, '#902715', bone, 1.1, 1)
      txt(c, '车', 0, -10, 21, white, kai, 'center')
      txt(c, '骑', 0, 11, 21, white, kai, 'center')
    },
    0.04,
  )
}

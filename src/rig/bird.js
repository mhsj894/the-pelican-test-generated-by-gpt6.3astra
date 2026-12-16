import {
  group,
  oval,
  line,
  rect,
  path,
  poly,
  alpha,
  grad,
  sin,
  cos,
  pi,
  TAU,
  clamp,
} from '../kit/index.js'
// Origin on the road under the bottom bracket. Positive rotations are clockwise.
export function pose(t) {
  let a = t * TAU,
    bob = -2.3 * cos(a * 2)
  function leg(phase) {
    let px = 23 * cos(phase),
      py = -65 + 23 * sin(phase),
      hx = -31,
      hy = -149 + bob,
      dx = px - hx,
      dy = py - hy,
      d = Math.hypot(dx, dy),
      h = Math.sqrt(Math.max(0, 59 ** 2 - (d / 2) ** 2))
    return [
      [hx, hy],
      [hx + dx * 0.5 + (dy / d) * h, hy + dy * 0.5 - (dx / d) * h],
      [px, py],
    ]
  }
  // One wheel turn per crank turn. This also keeps 24-spoke wheels below
  // the 30 Hz aliasing threshold in the 60 fps master and matches at cuts.
  return { a, bob, legs: [leg(a + pi), leg(a)], wheel: a, head: [30 + sin(a) * 2, -260 + bob] }
}
// At (9, -277) the neck and crown share the tangent (23, -21).
export const neck =
  'M-128 -200 Q-103 -193 -80 -199 C-58 -216 -22 -190 -6 -204 C7 -217 -25.5 -245.5 9 -277 Q32 -298 53 -278 Q65 -267 55 -248 Q46 -236 28 -238 C29 -217 57 -199 31 -168 Q10 -139 -47 -144 C-75 -147 -93 -164 -103 -179 L-136 -187 L-108 -190 Z'
export const pouch =
  'M45 -265 C76 -263 128 -245 169 -233 Q165 -222 142 -213 C107 -193 64 -194 51 -225 L40 -248 Z'
export const bill =
  'M43 -263 Q45 -272 55 -270 Q97 -263 164 -239 Q179 -235 169 -222 L165 -230 Q95 -244 41 -250 Z'
export const wing =
  'M-101 -174 Q-65 -181 -45 -190 Q-27 -195 -2 -175 C21 -157 43 -158 76 -166 Q79 -155 65 -149 Q41 -136 5 -141 Q-40 -139 -69 -157 L-111 -165 L-78 -168 Z'
export const frameD =
  'M-90 -55 L-42 -140 L0 -65 L-90 -55 M0 -65 L65 -133 L-36 -130 M96 -55 L61 -151 Q56 -167 77 -164 Q92 -159 78 -151'
export const defaults = {
  ink: '#233337',
  body: '#fff9e6',
  shade: '#b6ced0',
  beak: '#ffc05b',
  sac: '#ee7848',
  bike: '#b4412b',
  metal: '#ffdb85',
  lw: 2.7,
  spokes: 14,
}
// Only the interior marks belong in these masks. Hats, ribbons and crests
// are drawn by the scene after the mask has been released.
function interior(c, outline, draw) {
  c.save()
  c.clip(new Path2D(outline))
  draw()
  c.restore()
}
export function rider(c, x, y, k, t, options = {}) {
  const p = { ...defaults, ...options },
    m = pose(t),
    { ink: I, body: B, shade: D, beak: E, sac: P, bike: R, metal: M, lw: w } = p
  if (p.headShift !== undefined) m.head[0] = 30 + p.headShift
  if (p.wheelAngle !== undefined) m.wheel = p.wheelAngle
  group(
    c,
    x,
    y,
    k,
    () => {
      if (p.shadow) oval(c, 1, 1, 166, 6, p.shadow)
      p.behind?.(c, m, p)
      for (let X of [-90, 96]) {
        group(c, X, -55, () => {
          oval(c, 0, 0, 52.5, 52.5, p.wheelFill, I, w * 1.9)
          oval(c, 0, 0, 49, 49, null, M, w * 0.65)
          for (let i = 0; i < p.spokes; i++) {
            let a = m.wheel + (i * TAU) / p.spokes
            line(c, 0, 0, 49 * cos(a), 49 * sin(a), I, w * 0.34)
          }
          oval(c, 0, 0, 6, 6, M, I, w * 0.65)
          if (!p.simple) {
            group(
              c,
              0,
              0,
              1,
              () => {
                path(c, 'M37 -1.4 L46 -2 L47 2 L37 1.4Z', M, I, 0.65)
                line(c, 43, -1, 43, 1, I, 0.62)
              },
              m.wheel + (0.5 * pi) / Math.max(1, p.spokes),
            )
          }
          p.wheel?.(c, m, p)
        })
      }
      function leg(i) {
        let [a, b, [x, y]] = m.legs[i],
          feet = i ? E : P
        line(c, 0, -65, x, y, I, 4)
        let tilt = -0.14 * cos(m.a + pi * (1 - i))
        group(
          c,
          x,
          y,
          1,
          () => {
            rect(c, -10, -2.25, 22, 4.5, I, null, 0, 1)
            if (!p.simple) line(c, -6, 0, 8, 0, M, 1.2)
          },
          tilt,
        )
        const ankle = [x - 5 * cos(tilt) + 8 * sin(tilt), y - 5 * sin(tilt) - 8 * cos(tilt)]
        poly(c, [a, b, ankle], null, I, w * 3.35, false)
        poly(c, [a, b, ankle], null, feet, w * 1.9, false)
        group(
          c,
          x,
          y - 3,
          () =>
            path(c, 'M-10 -9 Q-8 -12 -3 -10 L18 -5 L14 -3 L19 1 L-6 1 Q-12 1 -10 -9', feet, I, w * 0.72),
          tilt,
        )
      }
      leg(0)
      path(c, 'M-91 -62 L-2 -78 A13 13 0 1 1 0 -52 L-90 -48 A7 7 0 0 1 -91 -62Z', null, I, w * 0.7)
      path(c, frameD, null, I, w * 2.7)
      path(c, frameD, null, R, w * 1.35)
      path(c, 'M-62 -143 Q-70 -154 -54 -152 L-20 -148 Q-16 -141 -29 -140 L-53 -137Z', I, I, w)
      oval(c, 0, -65, 12, 12, null, I, w)
      oval(c, 0, -65, 7, 7, M, I, 1)
      leg(1)
      group(c, 0, m.bob, () => {
        path(c, neck, B, I, w)
        interior(c, neck, () => {
          path(
            c,
            'M-113 -193 Q-65 -179 -42 -180 C19 -180 16 -201 16 -229 Q43 -194 22 -175 Q-1 -141 -52 -149Z',
            D,
          )
          p.bodyHatch?.(c, m, p)
        })
        group(
          c,
          m.head[0],
          -260,
          () => {
            c.translate(-30, 260)
            path(c, pouch, P, I, w)
            interior(c, pouch, () => {
              p.pouchHatch?.(c, m, p)
              if (!p.simple) {
                path(c, 'M55 -241 Q66 -201 114 -207', null, B, w * 0.57)
                for (let j = 0; j < 4; j++)
                  path(
                    c,
                    'M' + (54 + j * 4) + ' -243 q15 38 ' + (59 + 5 * j) + ' ' + (38 - j * 1.3),
                    null,
                    I,
                    0.55,
                  )
              }
            })
            path(c, bill, E, I, w * 0.9)
            if (!p.simple) path(c, 'M55 -259 Q88 -256 157 -235', null, B, w * 0.57)
            if (p.eyeStyle !== false) {
              path(c, 'M19 -261 Q32 -276 50 -264 L42 -249 Q32 -244 19 -261', E, I, w * 0.5)
              const cx = 36 + (p.lookX || 0),
                cy = -260 + (p.lookY || 0)
              const ry = p.eyeSize || 8.2
              oval(c, 34, -260, ry, ry, p.eye || B, I, w * 0.75)
              oval(c, cx, cy, p.pupil || 4, p.pupil || 4, I)
              if (!p.simple) oval(c, cx + 1, cy - 1.7, 1.15, 1.15, B)
            }
            p.face?.(c, m, p)
          },
          p.nod || 0,
        )
        p.plumage?.(c, m, p)
        path(c, wing, B, I, w)
        interior(c, wing, () => {
          path(c, 'M-97 -166 Q-49 -174 -19 -161 Q15 -141 54 -152 Q30 -133 -28 -147 L-74 -162Z', D)
          if (!p.simple)
            for (let j = 0; j < 5; j++)
              group(c, -84 + j * 11, -173 + j * 3.25, () =>
                path(c, 'M-6 3 Q14 -1 24 -8 Q20 0 13 2 Q25 1 30 -4', null, I, w * 0.43),
              )
          path(c, 'M58 -152 Q74 -155 77 -162 M48 -148 Q65 -149 72 -155', null, I, w * 0.47)
          p.wingHatch?.(c, m, p)
        })
        p.detail?.(c, m, p)
      })
      p.front?.(c, m, p)
    },
    p.rot || 0,
  )
}

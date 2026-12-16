import { scenes } from '../beat/timeline.js'
import {
  alpha,
  grad,
  rand,
  group,
  rect,
  txt,
  line,
  oval,
  path,
  kai,
  song,
  sans,
  mono,
  S,
  sin,
  cos,
  pi,
} from '../kit/index.js'
export function card(c, { i, t }) {
  if (i === 19) return
  const [zh, en, date] = scenes[i],
    dark = [3, 10, 12, 14, 15, 16, 18, 20].includes(i),
    modern = i >= 15,
    ink = [3, 4, 5, 6, 9].includes(i)
  let fg = dark ? '#fff1c9' : '#31231b',
    a = [
      '',
      '#862e11',
      '#0a6461',
      '#c89362',
      '#9a3520',
      '#a62a1f',
      '#96331d',
      '#963618',
      '#c4a05a',
      '#a52e21',
      '#d8a45b',
      '#b83624',
      '#f5cb58',
      '#c44a1d',
      '#e1c787',
      '#63ffad',
      '#ffe667',
      '#3b60a0',
      '#5ff5fd',
      '#fff',
      '#e5b789',
    ][i],
    f = ink ? kai : modern ? sans : song
  alpha(c, S(0.18, 0.52, t) * S(2.62, 2.15, t), () =>
    group(
      c,
      (i === 20 ? 699 : 40) - 22 * (1 - S(0.18, 0.57, t)),
      i === 20 ? 276 : 251,
      i === 20 ? 0.885 : 1,
      () => {
        let w = Math.max(238, Math.min(330, en.length * 8.6 + 100))
        if (ink) {
          group(c, 0, 0, 1, () => {
            rect(c, 0, 0, 39, zh.length * 26 + 18, i === 3 ? '#191815ef' : '#f6efd9eb', fg, 0.85)
            rect(c, 2.5, 2.5, 34, zh.length * 26 + 13, null, i === 3 ? '#e9c18388' : '#875e4285', 0.71)
            Array.from(zh).forEach((s, j) => txt(c, s, 19.5, 21 + j * 26, 25, fg, kai, 'center', 600))
            let h = zh.length * 26 + 25
            rect(c, 4, h, 30, 31, a)
            txt(c, '行', 19, h + 15, 24, '#f7ead5', kai, 'center')
            rect(c, 6, h + 2, 26, 27, null, '#f7ead5', 0.77)
            c.translate(49, 0)
            c.rotate(pi / 2)
            rect(c, 0, -28, 262, 30, i === 3 ? '#171612ed' : '#f6efd9ec')
            txt(c, en + '   ·   ' + date, 6, -12, 16, fg, 'Georgia,' + song, 'left', 500, 250)
          })
          return
        }
        if (i === 11) {
          rect(c, 0, 0, 54, 151, '#b63825', '#f9edce', 2)
          rect(c, 3, 3, 48, 145, null, '#ffe9a3', 0.98)
          Array.from(zh).forEach((s, j) => txt(c, s, 27, 32 + 43 * j, 32, '#fff1cd', kai, 'center', 600))
          group(
            c,
            73,
            0,
            1,
            () => {
              rect(c, 0, -15, 219, 30, '#fff1cd', '#282921', 1)
              txt(c, en + '  /  ' + date, 12, 0, 16, '#192e41', 'Georgia', 'left', 400, 196)
            },
            pi / 2,
          )
          return
        }
        let fill = dark ? '#131525d9' : i === 17 ? '#e9f5ff' : '#fff0cddf'
        if (i === 8) ((fill = '#103b39f5'), (fg = '#ffeec0'))
        if (i === 15) ((fill = '#091511ee'), (fg = '#9afcbd'))
        if (i === 18) fill = '#3c205fdf'
        if (i === 14) fill = '#141414e6'
        if (i === 20) fill = '#0b1728f2'
        w = Math.max(246, Math.min(296, en.length * 8.5 + 63))
        if ([1, 12, 13].includes(i)) {
          let r = rand(456 + i)
          fill = i === 1 ? '#ffe8b6' : i === 12 ? '#122654' : '#ffe0b8'
          for (let j = 0; j < 16; j++) {
            let x = -11 * r(),
              y = j * 4.55 - 6,
              h = 3 * sin(j * 0.49)
            path(
              c,
              'M' + x + ' ' + y + ' q' + 0.55 * w + ' ' + h + ' ' + (w + 7 + 11 * r()) + ' 0',
              null,
              fill,
              8 + r() * 3,
            )
          }
          for (let j = 0; j < 58; j++) {
            let x = r() * w,
              y = j % 2 ? -4 - r() * 6 : 62 + r() * 6
            path(
              c,
              'M' + x + ' ' + y + 'q15 ' + 3 * sin(j) + ' 27 0',
              null,
              [a + '83', fill + '96'][j % 2],
              0.64 + r() * 0.96,
            )
          }
        } else if (i === 16) {
          rect(c, -4, -6, w + 13, 76, '#261735')
          rect(c, -9, -11, w + 14, 76, '#101532', a, 2.7)
          for (let x of [-9, w - 2]) for (let y of [-11, 58]) rect(c, x, y, 7, 7, '#fc6254')
          for (let j = 0; j < 5; j++)
            rect(c, w - 71 + j * 13, 49, 8, 8, ['#f05d44', '#ffd35f', '#e7f5ae', '#5ee1d8', '#4896f0'][j])
        } else if (i === 17) {
          rect(c, -6, -8, w + 12, 74, grad(c, 0, -8, 0, 68, '#efffff', '#b6dcf1'), a, 1.5, 6)
          rect(c, -3, -5, w + 6, 41, grad(c, 0, -3, 0, 36, '#5297e0', '#28539f'), null, 0, 5)
          rect(c, -3, 29, w + 6, 7, '#28539f')
          fg = 'white'
        } else if (i === 18) {
          path(c, 'M-10 -7H265L245 65H-22Z', '#371449ed', '#ec7ddb', 1.7)
          for (let j = 0; j < 3; j++) line(c, 256 + j * 6, 66, 275 + j * 6, -7, j % 2 ? a : '#f683c9', 2)
          line(c, -6, 70, 164, 70, a, 1.25)
        } else if (i === 15) {
          rect(c, -9, -9, w + 12, 78, fill, a, 1.3, 9)
          c.shadowBlur = 6
          c.shadowColor = '#66ffc687'
          path(c, 'M146 50H162L168 45L175 57 L189 40L197 56L205 46 L210 50H236', null, a, 1.4)
        } else if (i === 20) {
          rect(c, -5, -5, w + 9, 68, '#0a1523f7', '#648787', 1.1, 4)
          for (let d of [0, w])
            for (let y of [-5, 63]) rect(c, d - 3, y - 3, 6, 6, '#081622', '#b0f6d9', 0.93)
        } else {
          if (i === 2) {
            fill = '#fff1cb'
            a = '#154f57'
          }
          if (i === 7) {
            fill = '#f4d8a6'
            fg = '#391e17'
          }
          if (i === 10) fill = '#341427ed'
          rect(c, -7, -8, w + 14, 74, fill, a, 1.45, i === 2 ? 18 : 0)
          rect(c, -2, -3, w + 4, 64, null, a, 0.9, i === 2 ? 14 : 0)
          for (let b of [0, w])
            for (let d of [-3, 61]) {
              if (i === 2) continue
              group(c, b, d, 1, () => {
                if (i === 8 || i === 10) {
                  for (let j = 0; j < 6; j++)
                    oval(
                      c,
                      4 * cos((j * pi) / 3),
                      4 * sin((j * pi) / 3),
                      2.7,
                      1.65,
                      a,
                      null,
                      0,
                      (j * pi) / 3,
                    )
                  oval(c, 0, 0, 2.7, 2.7, '#a63925')
                } else if (i === 7) {
                  rect(c, -5, -5, 10, 10, '#ac3e18', fg, 1.2)
                  oval(c, 0, 0, 2, 2, fill)
                } else {
                  path(c, 'M-10 0L0 -5L10 0L0 5Z', a)
                  oval(c, 0, 0, 1.8, 1.8, fill)
                }
              })
            }
          if (i === 14)
            for (let j = 0; j < 3; j++)
              path(c, 'M' + (186 + j * 17) + ' 43 l7 7 -7 7 -7 -7Z', null, a, 0.95)
        }
        line(c, 9, 36, w - 9, 36, a, 1.1)
        txt(c, (i === 20 ? '<>  ' : '') + zh, 10, 17, i === 16 ? 23 : 25, fg, f, 'left', 600, w - 107)
        txt(
          c,
          date,
          w - 10,
          19,
          15,
          i === 17 ? fg : modern ? a : fg,
          modern ? mono : song,
          'right',
          600,
          95,
        )
        txt(
          c,
          en.toUpperCase(),
          11,
          49,
          14.6,
          i === 17 ? '#143f70' : fg,
          modern ? mono : 'Georgia',
          'left',
          500,
          w - 20,
        )
      },
    ),
  )
}

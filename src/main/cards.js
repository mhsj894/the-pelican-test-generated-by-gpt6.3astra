import { scenes } from '../beat/timeline.js'
import {
  alpha,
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
    group(c, 40 - 22 * (1 - S(0.18, 0.57, t)), 251, 1, () => {
      let w = Math.max(238, Math.min(330, en.length * 8.6 + 100))
      if (ink) {
        group(c, 0, 0, 1, () => {
          rect(c, 0, 0, 39, zh.length * 26 + 18, i === 3 ? '#191815ef' : '#f6efd9eb', fg, 0.85)
          Array.from(zh).forEach((s, j) => txt(c, s, 19.5, 21 + j * 26, 25, fg, kai, 'center', 600))
          let h = zh.length * 26 + 25
          rect(c, 4, h, 30, 31, a)
          txt(c, '行', 19, h + 15, 24, '#f7ead5', kai, 'center')
          c.translate(54, 0)
          c.rotate(pi / 2)
          rect(c, -2, -28, 250, 30, i === 3 ? '#171612ed' : '#f6efd9ec')
          txt(c, en + '   ·   ' + date, 3, -11, 15, fg, 'Georgia,' + song, 'left', 500, 238)
        })
        return
      }
      if (i === 11) {
        rect(c, 0, 0, 54, 151, '#b63825', '#f9edce', 2)
        Array.from(zh).forEach((s, j) => txt(c, s, 27, 32 + 43 * j, 32, '#fff1cd', kai, 'center', 600))
        group(
          c,
          73,
          0,
          1,
          () => {
            rect(c, 0, -15, 219, 30, '#fff1cd', '#282921', 1)
            txt(c, en + '  /  ' + date, 12, 0, 16, '#192e41', 'Georgia')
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
      if ([1, 12, 13].includes(i)) {
        for (let j = 0; j < 6; j++)
          path(c, 'M-4 ' + j * 11 + ' q' + w * 0.6 + ' -3 ' + (w + 6) + ' 0', null, fill, 15)
      } else rect(c, -6, -7, w + 12, 72, fill, a, 1.6, i === 17 ? 7 : 0)
      if ([2, 7, 8, 10, 14].includes(i)) rect(c, -1, -2, w + 2, 62, null, a, 0.8)
      line(c, 9, 36, w - 9, 36, a, 1.1)
      txt(c, (i === 20 ? '<>  ' : '') + zh, 10, 17, i === 16 ? 23 : 25, fg, f, 'left', 600, w - 107)
      txt(c, date, w - 10, 19, 15, modern ? a : fg, modern ? mono : song, 'right', 600, 95)
      txt(c, en.toUpperCase(), 11, 49, 14, fg, modern ? mono : 'Georgia', 'left', 500, w - 20)
    }),
  )
}

import { execFileSync } from 'node:child_process'
import { ffmpeg, launch, decode } from './chrome.mjs'
import fs from 'node:fs'
const film = process.argv[2] || 'out/Pelican.mp4'
const earlier = process.argv[3] || 'review/v2-original/Pelican.mp4'
const old = fs.existsSync(earlier)
function sample(file, time, x, y, w, h) {
  const buf = execFileSync(
    ffmpeg,
    [
      '-v',
      'error',
      '-ss',
      String(time),
      '-i',
      file,
      '-frames:v',
      '1',
      '-vf',
      'crop=' + [w, h, x, y].join(':'),
      '-c:v',
      'png',
      '-f',
      'image2pipe',
      '-',
    ],
    { windowsHide: true, maxBuffer: 8e6 },
  )
  return 'data:image/png;base64,' + buf.toString('base64')
}
let plates = [
  sample(old ? earlier : film, old ? 14 : 12.95, 732, 216, 806, 424),
  sample(film, 14, 732, 216, 806, 424),
]
for (let j = 0; j < 5; j++) {
  let t = 13.5 + j * 0.25
  let X = 500 - 85 * Math.sin(((t - 11) * Math.PI) / 3) * 0.39
  plates.push(sample(film, t, Math.round(X * 1.92) - 150, 616, 300, 254))
}
for (let j = 0; j < 5; j++) {
  let t = 20 + j * 0.2
  let X = 216 - 85 * Math.sin(((t - 17) * Math.PI) / 3)
  plates.push(sample(film, t, Math.round(X * 1.92) - 260, 418, 484, 452))
}
const browser = await launch()
try {
  const p = await browser.newPage()
  const jpg = await p.evaluate(
    async (plates, old) => {
      const canvas = document.createElement('canvas')
      canvas.width = 1760
      canvas.height = 1462
      const c = canvas.getContext('2d')
      const ink = '#29231c',
        red = '#993d25'
      const text = (s, x, y, n, color = ink, face = '"Microsoft YaHei"', bold = 400) => {
        c.font = bold + ' ' + n + 'px ' + face
        c.fillStyle = color
        c.fillText(s, x, y)
      }
      c.fillStyle = '#eee8db'
      c.fillRect(0, 0, 1760, 1462)
      for (let y of [38, 43, 120, 651, 1042, 1416, 1421]) {
        c.fillStyle = '#7c694f'
        c.fillRect(56, y, 1648, 1.15)
      }
      text('鹈鹕测试   /   动作校样', 56, 98, 39, ink, 'SimSun', 700)
      text('THE PELICAN TEST     ·     60 FPS     /     III', 1150, 95, 25, red, 'Georgia')
      text(old ? '修订前    00:14.00' : '侧脸    00:12.95', 56, 168, 26)
      text('修订后    00:14.00', 890, 168, 26, red)
      text('02    埃及壁画     /     持续踩踏，侧脸保持壁画姿态', 56, 704, 29, red, 'SimSun', 700)
      text(
        '03    汉画像石     /     四蹄交替承重，蹄下刻痕随路面向后移动',
        56,
        1096,
        29,
        red,
        'SimSun',
        700,
      )
      for (let [i, data] of plates.entries()) {
        const img = new Image()
        img.src = data
        await img.decode()
        if (i < 2) c.drawImage(img, 56 + 834 * i, 191, 814, 428)
        else {
          const j = (i - 2) % 5,
            x = 56 + 332 * j
          const a = i < 7
          c.drawImage(img, x, a ? 726 : 1116, 318, a ? 269 : 252)
          text(
            (a ? 13.5 + j * 0.25 : 20 + j * 0.2).toFixed(2) + ' s',
            x + 115,
            a ? 1026 : 1399,
            22,
            ink,
            'Consolas',
          )
        }
      }
      return canvas.toDataURL('image/jpeg', 0.978)
    },
    plates,
    old,
  )
  fs.writeFileSync('out/Motion.jpg', decode(jpg))
} finally {
  await browser.close()
}

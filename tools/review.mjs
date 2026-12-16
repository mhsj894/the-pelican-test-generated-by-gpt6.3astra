import { launch, page, decode } from './chrome.mjs'
import { pack } from './build.mjs'
import fs from 'node:fs'
let [key = 'sheet', width = '960', ...times] = process.argv.slice(2),
  w = Number(width)
if (!times.length) times = [3, ...Array.from({ length: 20 }, (_, j) => 8 + 6 * j), 127, 133.5, 135.55]
let file = await pack('review/' + key + '.html'),
  browser = await launch()
try {
  let p = await page(browser, w, file)
  let n = 0
  let result = await p.evaluate(
    (times, w) => {
      let b = document.createElement('canvas'),
        cols = Math.min(4, times.length),
        sw = times.length < 4 ? Math.min(w, 800) : 440
      b.width = cols * sw
      b.height = (Math.ceil(times.length / cols) * sw * 9) / 16
      let z = b.getContext('2d'),
        imgs = [],
        perf = []
      for (let j = 0; j < times.length; j++) {
        let t = performance.now(),
          cv = renderAt(+times[j])
        perf.push(Math.round(performance.now() - t))
        z.drawImage(cv, (j % cols) * sw, (Math.floor(j / cols) * sw * 9) / 16, sw, (sw * 9) / 16)
        imgs.push(cv.toDataURL('image/jpeg', 0.97))
      }
      return { imgs, perf, contact: b.toDataURL('image/jpeg', 0.95) }
    },
    times,
    w,
  )
  for (let [j, s] of result.imgs.entries())
    fs.writeFileSync('review/' + key + '-' + times[j] + '.jpg', decode(s))
  fs.writeFileSync('review/' + key + '.jpg', decode(result.contact))
  console.log(key, result.perf)
} finally {
  await browser.close()
}

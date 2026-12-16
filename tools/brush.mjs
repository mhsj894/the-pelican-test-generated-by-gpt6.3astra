import { launch, decode } from './chrome.mjs'
import fs from 'node:fs'
let b = await launch(true)
try {
  let p = await b.newPage()
  p.on('console', (m) => console.log(m.text().slice(0, 250)))
  await p.addScriptTag({ path: 'node_modules/p5.brush/dist/brush.js' })
  let data = await p.evaluate(async () => {
    const surface = await brush.createCanvas(1280, 720)
    brush.seed(214)
    brush.noiseSeed(214)
    brush.clear('#ffffff')
    let s = 21,
      r = () => (s = (48271 * s) % 2147483647) / 2147483647
    for (let i = 0; i < 550; i++) {
      let x = r() * 2000 - 720,
        y = r() * 1220 - 440
      brush.set(i % 3 ? 'HB' : 'charcoal', i % 3 ? '#a08c68' : '#c2b697', 0.5 + 3 * r())
      brush.line(x, y, x + r() * 380, y + 60 - r() * 120)
    }
    brush.render()
    let el = surface?.canvas || surface || document.querySelector('canvas')
    return el.toDataURL('image/jpeg', 0.96)
  })
  fs.writeFileSync('src/kit/brush.jpg', decode(data))
  console.log(data.length)
} finally {
  await b.close()
}

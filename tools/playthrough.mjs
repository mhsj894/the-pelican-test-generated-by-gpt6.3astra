import { launch } from './chrome.mjs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
let browser = await launch()
try {
  let p = await browser.newPage(),
    errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.goto(pathToFileURL(path.resolve('out/Pelican.html')).href)
  await p.waitForFunction(() => window.warmed, { timeout: 90000 })
  await p.click('#play')
  let data = await p.evaluate(
    () =>
      new Promise((resolve, reject) => {
        let results = {},
          start = performance.now(),
          max = 0,
          frames = 0
        function f() {
          const { current, part, running, sound, offset } = window.progress()
          if (!results[part]) results[part] = { first: current, frames: 0, maxGap: 0, previous: current }
          let s = results[part]
          s.maxGap = Math.max(s.maxGap, current - s.previous)
          s.previous = current
          s.frames++
          frames++
          if (sound !== 'running') return reject(Error('audio stopped'))
          if (offset != null) max = Math.max(max, offset - current)
          if (!running)
            return resolve({ current, elapsed: (performance.now() - start) / 1000, max, frames, results })
          requestAnimationFrame(f)
        }
        f()
      }),
  )
  data.errors = errors
  console.log(
    'Completed',
    data.current,
    'seconds, chapters',
    Object.keys(data.results).length,
    'screen updates',
    data.frames,
    'errors',
    errors,
  )
  fs.writeFileSync('review/playthrough.json', JSON.stringify(data, null, 2))
  if (data.current !== 137 || Object.keys(data.results).length !== 22 || errors.length)
    process.exitCode = 1
} finally {
  await browser.close()
}

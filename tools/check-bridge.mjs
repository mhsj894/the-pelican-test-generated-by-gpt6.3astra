import fs from 'node:fs'
import { createHash } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const player = 'out/Pelican.html'
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-first-run', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'],
})
try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1512, height: 945 })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(pathToFileURL(player).href)
  await page.waitForFunction(() => window.warmed, { timeout: 90000 })
  const result = await page.evaluate(async () => {
    const seek = document.querySelector('#seek'), play = document.querySelector('#play')
    const canvas = window.renderAt(38)
    const runs = []
    // Compare both paths on the same warm player and Web Audio clock, excluding the gates.
    for (const cached of [false, true, true, false]) {
      window.previewMode = cached
      seek.value = 35.08
      seek.dispatchEvent(new Event('input'))
      seek.dispatchEvent(new Event('change'))
      play.click()
      const ticks = [], start = performance.now()
      while (true) {
        await new Promise(requestAnimationFrame)
        const { current, running, sound } = window.progress()
        if (!running || performance.now() - start > 15000) throw Error('Playback stalled')
        if (current >= 40.58) break
        if (current > 35.42 && current !== ticks.at(-1)) {
          if (sound !== 'running') throw Error('Audio stopped')
          ticks.push(current)
        }
      }
      play.click()
      const gaps = ticks.slice(1).map((t, i) => 1000 * (t - ticks[i])).sort((a, b) => a - b)
      if (!gaps.length) throw Error('No updates in the sampling window')
      runs.push({
        cached,
        updates: ticks.length,
        updatesPerSecond: +(gaps.length / (ticks.at(-1) - ticks[0])).toFixed(1),
        p95GapMs: +gaps[Math.floor(0.95 * gaps.length)].toFixed(1),
      })
    }

    // Count only main-canvas calls, after timing, to avoid instrumenting the benchmark.
    const ctx = canvas.getContext('2d')
    const calls = {}
    for (const mode of ['vector', 'cached']) {
      window.previewMode = mode === 'cached'
      const counts = calls[mode] = { stroke: 0, fill: 0, drawImage: 0 }
      for (const name of Object.keys(counts)) {
        const draw = ctx[name].bind(ctx)
        ctx[name] = (...args) => {
          counts[name]++
          return draw(...args)
        }
      }
      window.renderAt(38)
      for (const name of Object.keys(counts)) delete ctx[name]
    }
    return { size: [canvas.width, canvas.height], runs, calls }
  })
  const report = {
    browser: await browser.version(),
    sha256: createHash('sha256').update(fs.readFileSync(player)).digest('hex'),
    ...result,
    errors,
  }
  console.log(report)
  fs.mkdirSync('review', { recursive: true })
  fs.writeFileSync('review/bridge.json', JSON.stringify(report, null, 2) + '\n')
  const { vector, cached } = result.calls
  // One bridge, two shop fronts and three boats replace their individual brush strokes.
  if (errors.length || cached.stroke >= vector.stroke || cached.drawImage !== vector.drawImage + 6)
    process.exitCode = 1
} finally {
  await browser.close()
}

// Run after build.mjs. An optional v3.0.1 HTML path can be used for a baseline run.
import fs from 'node:fs'
import { createHash } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const [file = 'out/Pelican.html', report = 'review/profile.json'] = process.argv.slice(2)
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  protocolTimeout: 240000,
  args: ['--no-first-run', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'],
})
try {
  let gpuExits = 0
  browser.process().stderr.on('data', (chunk) => {
    if (chunk.toString().includes('GPU process exited unexpectedly')) gpuExits++
  })
  const page = await browser.newPage()
  await page.setViewport({ width: 1512, height: 945 })
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  const start = Date.now()
  const response = await page.goto(/^https?:/.test(file) ? file : pathToFileURL(file).href)
  const sha256 = createHash('sha256').update(await response.buffer()).digest('hex')
  await page.waitForFunction(() => window.warmed, { timeout: 90000 })
  const warmMs = Date.now() - start
  page.on('console', (m) => { if (m.text().startsWith('part ')) console.log(m.text()) })
  await page.click('#play')
  const data = await page.evaluate(async () => {
    const canvas = document.querySelector('#view canvas')
    const scenes = {}, gates = {}, all = []
    const summarize = (dt) => {
      const sorted = dt.slice().sort((a,b) => a-b)
      const mean = dt.reduce((a,b) => a+b, 0) / dt.length
      return {
        intervals: dt.length, hz: +(1000/mean).toFixed(1),
        p95Ms: +sorted[Math.floor(dt.length * .95)].toFixed(1),
        maxMs: +sorted.at(-1).toFixed(1), over50ms: dt.filter(x => x > 50).length,
      }
    }
    let previous = 0, lastPart = -1, firstUpdateMs
    for (;;) {
      await new Promise(requestAnimationFrame)
      const { current, part, running, sound } = window.progress()
      if (sound !== 'running') throw Error('Audio stopped')
      if (current > 0 && firstUpdateMs == null) firstUpdateMs = Math.round(current * 1000)
      if (current > previous && previous > 0) {
        const dt = 1000 * (current - previous)
        const t = (current + previous) / 2
        const gate = Math.round((t-5)/6)+1
        if (gate > 0 && gate <= 20 && Math.abs(t-(6*gate-1)) < .42) {
          ;(gates[gate] ??= []).push(dt)
        } else {
          ;(scenes[part] ??= []).push(dt)
          if (part !== lastPart && lastPart !== -1) {
            const row = summarize(scenes[lastPart])
            console.log('part '+lastPart+' '+row.hz+' Hz p95 '+row.p95Ms+' ms')
          }
          lastPart = part
        }
        all.push(dt)
      }
      previous = current
      if (!running) break
    }
    for (const rows of [scenes, gates]) {
      for (const key of Object.keys(rows)) rows[key] = summarize(rows[key])
    }
    return {
      size: [canvas.width, canvas.height], end: previous, firstUpdateMs,
      overall: summarize(all), scenes, gates,
    }
  })
  const result = { browser: await browser.version(), sha256, warmMs, ...data, errors, gpuExits }
  console.log('overall', result.overall, { warmMs, firstUpdateMs: data.firstUpdateMs, gpuExits, errors })
  fs.mkdirSync('review', { recursive: true })
  fs.writeFileSync(report, JSON.stringify(result, null, 2)+'\n')
  if (data.end !== 137 || Object.keys(data.scenes).length !== 22 ||
      Object.keys(data.gates).length !== 20 || errors.length || gpuExits) process.exitCode = 1
} finally {
  await browser.close()
}

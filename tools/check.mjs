import fs from 'node:fs'
import { launch, page } from './chrome.mjs'
import { pack } from './build.mjs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
const html = await pack(),
  b = await launch(),
  errors = []
try {
  let p = await b.newPage()
  await p.setViewport({ width: 1360, height: 860 })
  p.on('pageerror', (err) => errors.push(String(err)))
  let requests = []
  p.on('request', (r) => {
    if (/^https?:/.test(r.url())) requests.push(r.url())
  })
  let tic = Date.now()
  await p.goto(pathToFileURL(path.resolve(html)).href)
  await p.waitForFunction(() => window.warmed, { timeout: 120000 })
  let warm = Date.now() - tic
  await p.screenshot({ path: 'review/player.png' })
  let data = { warm, requests, errors }
  let sleep = (ms) => new Promise((r) => setTimeout(r, ms))
  await p.click('#play')
  await sleep(1300)
  data.play = await p.evaluate(() => progress())
  await p.click('#play')
  let first = await p.evaluate(() => progress())
  await sleep(360)
  data.pause = await p.evaluate(() => progress())
  if (data.pause.current !== first.current) errors.push('pause')
  await p.click('#next')
  data.next = await p.evaluate(() => progress())
  await p.keyboard.press('ArrowRight')
  data.frame = await p.evaluate(() => progress())
  await p.click('#prev')
  const seek = (v) =>
    p.evaluate((v) => {
      let s = document.getElementById('seek')
      s.value = v
      s.dispatchEvent(new Event('input'))
      s.dispatchEvent(new Event('change'))
    }, v)
  await seek(88.62)
  await p.click('#play')
  await sleep(1050)
  data.power = await p.evaluate(() => progress())
  await seek(109.1)
  await sleep(460)
  data.jazz = await p.evaluate(() => progress())
  await seek(136.52)
  await sleep(1020)
  data.end = await p.evaluate(() => progress())
  if (
    data.play.current <= 0.5 ||
    data.pause.running ||
    data.next.part !== 1 ||
    data.power.part !== 15 ||
    data.jazz.part !== 18 ||
    data.end.current !== 137
  )
    errors.push('controls')
  let stamps = [
    0.3,
    2.85,
    ...Array.from({ length: 20 }, (_, j) => [5 + j * 6, 8.1 + j * 6]).flat(),
    91.73,
    97.5,
    126.6,
    133,
    135.49,
    136.98,
  ]
  data.determinism = await p.evaluate(async (stamps) => {
    let hash = async (t) => {
      let cv = renderAt(t)
      let d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data
      return [...new Uint8Array(await crypto.subtle.digest('SHA-256', d))]
        .map((n) => n.toString(16).padStart(2, '0'))
        .join('')
    }
    let result = {},
      failed = []
    for (let t of stamps) result[t] = await hash(t)
    for (let t of stamps.reverse()) if (result[t] !== (await hash(t))) failed.push(t)
    return { result, failed }
  }, stamps)
  console.log({ ...data, determinism: data.determinism.failed })
  fs.writeFileSync('review/player-check.json', JSON.stringify(data, null, 2))
  if (errors.length || requests.length || data.determinism.failed.length) process.exitCode = 1
} finally {
  await b.close()
}

import { build } from 'esbuild'
import { launch } from './chrome.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'

// The rear edge of the head must draw exactly one stroke. Check a complete
// pedal cycle against the unadorned silhouette, at eight pixels per unit.
const rig = await build({
  entryPoints: ['src/rig/bird.js'],
  format: 'iife',
  globalName: 'bird',
  bundle: true,
  write: false,
})
const browser = await launch()
try {
  const page = await browser.newPage()
  await page.addScriptTag({ content: rig.outputFiles[0].text })
  const result = await page.evaluate(() => {
    const { neck, pose, rider } = window.bird
    const w = 288,
      h = 448,
      scale = 8,
      cycles = 60
    const crown = new Path2D(neck)
    function surface() {
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      ctx.lineJoin = ctx.lineCap = 'round'
      ctx.scale(scale, scale)
      ctx.translate(22, 294)
      return ctx
    }
    const actual = surface(),
      expected = surface()
    let strayPixels = 0,
      brokenRows = 0
    for (let i = 0; i < cycles; i++) {
      const t = i / cycles
      actual.clearRect(-22, -294, w / scale, h / scale)
      expected.clearRect(-22, -294, w / scale, h / scale)
      const style = { ink: '#000', body: '#fff', lw: i % 2 ? 1.9 : 3.2 }
      rider(actual, 0, 0, 1, t, style)
      expected.save()
      expected.translate(0, pose(t).bob)
      expected.lineWidth = style.lw
      expected.fillStyle = style.body
      expected.fill(crown)
      expected.stroke(crown)
      expected.restore()
      const a = actual.getImageData(0, 0, w, h).data
      const b = expected.getImageData(0, 0, w, h).data
      for (let y = 0; y < h; y++) {
        let count = 0,
          ink = false
        for (let x = 0; x < w; x++) {
          const k = 4 * (y * w + x)
          if (a[k + 3] > 64 && b[k + 3] === 0) strayPixels++
          const dark = a[k] < 100 && a[k + 3] >= 128
          if (dark && !ink) count++
          ink = dark
        }
        if (y > 20 * scale && count !== 1) brokenRows++
      }
    }
    return { cycles, scale, strayPixels, brokenRows }
  })
  console.log(result)
  fs.writeFileSync('review/contours-check.json', JSON.stringify(result, null, 2))
  assert.equal(result.strayPixels, 0)
  assert.equal(result.brokenRows, 0)
} finally {
  await browser.close()
}

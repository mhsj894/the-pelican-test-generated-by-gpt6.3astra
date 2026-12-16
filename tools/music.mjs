import { launch, page } from './chrome.mjs'
import { pack } from './build.mjs'
import fs from 'node:fs'
let file = await pack('review/sound.html'),
  browser = await launch()
try {
  let p = await page(browser, 960, file)
  console.time('OfflineAudioContext')
  let n = await p.evaluate(async () => {
    window.samples = await window.bounce()
    return samples[0].length
  })
  console.timeEnd('OfflineAudioContext')
  let h = Buffer.alloc(44)
  h.write('RIFF')
  h.writeUInt32LE(n * 4 + 36, 4)
  h.write('WAVEfmt ', 8)
  h.writeUInt32LE(16, 16)
  h.writeUInt16LE(1, 20)
  h.writeUInt16LE(2, 22)
  h.writeUInt32LE(48000, 24)
  h.writeUInt32LE(192000, 28)
  h.writeUInt16LE(4, 32)
  h.writeUInt16LE(16, 34)
  h.write('data', 36)
  h.writeUInt32LE(n * 4, 40)
  let out = fs.openSync('audio/score.wav', 'w')
  fs.writeSync(out, h)
  for (let i = 0; i < n; i += 480000) {
    let s = await p.evaluate((o) => {
      let [L, R] = window.samples,
        d = new Int16Array(Math.min(480000, L.length - o) * 2)
      for (let i = 0; i < d.length / 2; i++) {
        d[i * 2] = Math.round(Math.min(0.99999, Math.max(-1, L[o + i])) * 32767)
        d[i * 2 + 1] = Math.round(Math.min(0.99999, Math.max(-1, R[o + i])) * 32767)
      }
      let str = '',
        a = new Uint8Array(d.buffer)
      for (let i = 0; i < a.length; i += 16384) str += String.fromCharCode(...a.subarray(i, i + 16384))
      return btoa(str)
    }, i)
    fs.writeSync(out, Buffer.from(s, 'base64'))
  }
  fs.closeSync(out)
  console.log(n, 'stereo samples')
} finally {
  await browser.close()
}

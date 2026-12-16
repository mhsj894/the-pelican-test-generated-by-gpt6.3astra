import { spawn } from 'node:child_process'
import { once } from 'node:events'
import fs from 'node:fs'
import { ffmpeg } from './chrome.mjs'
import assert from 'node:assert/strict'
// Screen decoded luma for consecutive near-identical frames, extreme exposures
// and discontinuities. Keep high-change events for human review.
const file = process.argv[2] || 'out/Pelican.mp4',
  w = 320,
  h = 180,
  size = w * h
const child = spawn(
  ffmpeg,
  [
    '-loglevel',
    'error',
    '-xerror',
    '-i',
    file,
    '-an',
    '-vf',
    'scale=320:180:flags=area,format=gray',
    '-vsync',
    '0',
    '-f',
    'rawvideo',
    'pipe:1',
  ],
  { windowsHide: true, stdio: ['ignore', 'pipe', 'inherit'] },
)
let done = once(child, 'close')
let rest = Buffer.alloc(0),
  n = 0,
  prev,
  quiet = 0
const stats = {
  width: w,
  height: h,
  nearStillMAD: 0.13,
  minimumSteps: 12,
  lowMotion: [],
  blank: [],
  scenes: Array.from({ length: 22 }, (_, id) => ({
    id,
    frames: 0,
    maxQuietSteps: 0,
    minMAD: 256,
    maxMAD: 0,
    largestChangeAt: 0,
  })),
}
function register() {
  if (quiet >= stats.minimumSteps)
    stats.lowMotion.push({ start: (n - quiet - 1) / 60, end: (n - 1) / 60, seconds: quiet / 60 })
  quiet = 0
}
for await (const data of child.stdout) {
  rest = rest.length ? Buffer.concat([rest, data]) : data
  while (rest.length >= size) {
    let sample = rest.subarray(0, size)
    rest = rest.subarray(size)
    let scene = stats.scenes[Math.min(21, Math.floor((n + 60) / 360))]
    scene.frames++
    let delta = 0,
      min = 255,
      max = 0
    for (let i = 0; i < size; i++) {
      const a = sample[i]
      if (a < min) min = a
      if (a > max) max = a
      if (prev) delta += Math.abs(a - prev[i])
    }
    if (max - min < 8) stats.blank.push(n)
    if (prev) {
      const mad = delta / size
      if (mad < stats.nearStillMAD) quiet++
      else register()
      if (mad > scene.maxMAD) {
        scene.largestChangeAt = n / 60
        scene.maxMAD = mad
      }
      scene.maxQuietSteps = Math.max(scene.maxQuietSteps, quiet)
      scene.minMAD = Math.min(mad, scene.minMAD)
    }
    n++
    prev = sample
  }
}
register()
stats.frames = n
assert.equal((await done)[0], 0)
assert.equal(rest.length, 0)
fs.writeFileSync(process.argv[3] || 'out/motion-scan.json', JSON.stringify(stats, null, 2))
console.log({
  frames: n,
  flatFrames: stats.blank.length,
  lowMotion: stats.lowMotion,
  egypt: stats.scenes[2],
})
assert.equal(stats.blank.length, 0)
assert.equal(n, 8220)
if (!process.argv[3])
  assert(
    !stats.lowMotion.some((e) => e.start < 125 && e.end > 5),
    'Review a near-still passage in the exhibition.',
  )

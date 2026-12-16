import { ffmpeg, probe } from './chrome.mjs'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
let file = process.argv[2] || 'out/Pelican.mp4'
let invoke = (cmd, args) =>
  execFileSync(cmd, ['-v', 'error', ...args], { windowsHide: true, maxBuffer: 1024 * 1024 * 96 })
const report = JSON.parse(
  invoke(probe, [
    '-show_entries',
    'stream=codec_name,width,height,r_frame_rate,time_base,nb_frames,duration,start_time,sample_rate,channels,color_space:format=duration,size',
    '-of',
    'json',
    file,
  ]),
)
let [v, a] = report.streams
assert.equal(v.codec_name, 'h264')
assert.equal(v.height, 1080)
assert.equal(v.width, 1920)
assert.equal(v.r_frame_rate, '60/1')
assert.equal(+v.nb_frames, 8220)
assert.equal(+v.duration, 137)
assert.equal(a.codec_name, 'aac')
assert.equal(+a.sample_rate, 48000)
assert.equal(a.channels, 2)
assert.equal(+a.duration, 137)
assert.equal(+v.start_time, 0)
assert.equal(+a.start_time, 0)
let packets = JSON.parse(
  invoke(probe, [
    '-select_streams',
    'v:0',
    '-show_packets',
    '-show_entries',
    'packet=pts_time',
    '-of',
    'json',
    file,
  ]),
).packets
let pts = packets.map((x) => +x.pts_time).sort((a, b) => a - b)
assert.equal(pts.length, 8220)
let err = Math.max(...pts.map((t, i) => Math.abs(t - i / 60)))
assert(err < 0.000001)
report.timestamps = { count: pts.length, maxErrorSeconds: err }
console.log(report.timestamps)
const snd = invoke(ffmpeg, ['-xerror', '-i', file, '-map', '0:a', '-f', 's16le', '-']),
  wave = fs.readFileSync('audio/score.wav').subarray(44)
assert.equal(wave.length, 137 * 48000 * 4)
assert(snd.length >= wave.length - 4 * 1024)
let src = new Int16Array(wave.buffer, wave.byteOffset, wave.length / 2)
let out = new Int16Array(snd.buffer, snd.byteOffset, snd.length / 2)
report.sync = []
for (let time of [
  2, 5, 17, 35, 48, 65, 71, 79.5, 83, 89, 91.5, 92, 97.5, 103.5, 109, 113, 119, 125, 129, 132, 135.5,
]) {
  let begin = Math.round(time * 48000)
  function corr(d, step) {
    let xy = 0,
      x2 = 0,
      y2 = 0
    for (let j = 0; j < 11200; j += step) {
      let x = src[(begin + j) * 2],
        y = out[(begin + j + d) * 2]
      xy += x * y
      x2 += x * x
      y2 += y * y
    }
    return xy / Math.sqrt(x2 * y2)
  }
  let max = -1,
    delay = 0
  for (let i = -2352; i <= 2352; i++) {
    let r = corr(i, 27)
    if (r > max) {
      max = r
      delay = i
    }
  }
  let match = corr(delay, 1)
  console.log(time, delay, match.toFixed(4))
  report.sync.push({ time, delaySamples: delay, match })
}
console.log('Decoding picture and making contact sheet')
let stamps = [
  8, 14, 20, 26, 32.85, 38, 46.2, 50, 56, 62, 67.75, 74, 80, 86, 92.4, 97.62, 104, 110, 116, 124,
]
let filter =
  'select=' +
  stamps.map((t) => 'eq(n\\,' + Math.round(60 * t) + ')').join('+') +
  ',scale=480:270:flags=lanczos,tile=4x5'
invoke(ffmpeg, [
  '-y',
  '-xerror',
  '-i',
  file,
  '-map',
  '0:v',
  '-vf',
  filter,
  '-vsync',
  '0',
  '-q:v',
  '2',
  'out/Contact.jpg',
])
report.decoded = true
let hash = createHash('sha256')
for await (let buf of fs.createReadStream(file)) hash.update(buf)
report.sha256 = hash.digest('hex')
fs.writeFileSync('out/verification.json', JSON.stringify(report, null, 2))
console.log(report.sha256)
for (let { delaySamples, match } of report.sync) {
  assert(Math.abs(delaySamples) <= 3 && match > 0.9, 'sync error')
}

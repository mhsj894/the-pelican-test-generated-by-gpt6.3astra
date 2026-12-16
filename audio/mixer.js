import { SR } from './instruments.js'
import { start, clock, duration } from '../src/beat/timeline.js'
import { rand, TAU } from '../src/kit/index.js'
function buffer(l, r) {
  let b = new AudioBuffer({ numberOfChannels: 2, sampleRate: SR, length: l.length })
  b.copyToChannel(l, 0)
  b.copyToChannel(r, 1)
  return b
}
async function tape(l, r) {
  let raw = new OfflineAudioContext(2, l.length, SR),
    a = raw.createBufferSource()
  a.buffer = buffer(l, r)
  a.connect(raw.destination)
  a.start()
  let source = await raw.startRendering()
  let ctx = new OfflineAudioContext(2, 6 * SR, SR),
    rng = rand(707),
    lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 3910
  lp.Q.value = 0.41
  let dry = ctx.createGain(),
    wet = ctx.createGain(),
    space = ctx.createConvolver()
  let ir = ctx.createBuffer(2, 4.1 * SR, SR)
  for (let ch = 0; ch < 2; ch++) {
    let data = ir.getChannelData(ch)
    for (let j = 0; j < data.length; j++)
      data[j] = (rng() * 2 - 1) * Math.exp((-6 * j) / data.length) * Math.min(1, j / 800)
  }
  space.buffer = ir
  dry.gain.value = 0.82
  wet.gain.value = 1.04
  lp.connect(dry).connect(ctx.destination)
  lp.connect(space).connect(wet).connect(ctx.destination)
  const rate = 0.7937
  let wow = ctx.createOscillator(),
    depth = ctx.createGain()
  wow.frequency.value = 0.51
  depth.gain.value = 10.8
  wow.connect(depth)
  wow.start()
  function strip(at, until, offset) {
    let s = ctx.createBufferSource(),
      amp = ctx.createGain()
    s.buffer = source
    s.playbackRate.value = rate
    depth.connect(s.detune)
    if (!at) {
      s.playbackRate.setValueAtTime(1, 0)
      s.playbackRate.linearRampToValueAtTime(rate, 0.26)
    }
    if (until === 6) {
      s.playbackRate.setValueAtTime(rate, 5.75)
      s.playbackRate.linearRampToValueAtTime(1, 6)
    }
    amp.gain.setValueAtTime(0, at)
    amp.gain.linearRampToValueAtTime(1, at + 0.004)
    amp.gain.setValueAtTime(1, until - 0.006)
    amp.gain.linearRampToValueAtTime(0, until)
    s.connect(amp).connect(lp)
    s.start(at, offset)
    s.stop(until)
  }
  strip(0, 2, 0)
  for (let j = 0; j < 4; j++) strip(2 + j * 0.25, 2.25 + j * 0.25, 2 * rate)
  strip(3, 6, 3 * rate)
  let noise = ctx.createBufferSource(),
    h = ctx.createBuffer(1, SR * 6, SR),
    data = h.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (rng() * 2 - 1) * 0.009
  noise.buffer = h
  noise.connect(lp)
  noise.start()
  let b = await ctx.startRendering()
  for (let ch = 0; ch < 2; ch++) {
    let d = b.getChannelData(ch)
    for (let i = 0; i < d.length; i++) d[i] *= 0.75 * Math.min(1, (d.length - i) / 960)
  }
  return b
}
let tracks
export function prepare() {
  if (tracks) return tracks
  const url = URL.createObjectURL(new Blob([window.scoreWorker], { type: 'text/javascript' })),
    worker = new Worker(url)
  let ok = [],
    bad = []
  tracks = Array.from(
    { length: 22 },
    (_, i) =>
      new Promise((resolve, reject) => {
        ok[i] = resolve
        bad[i] = reject
      }),
  )
  worker.onerror = (e) => {
    console.error(e.message)
    bad.forEach((fn) => fn(Error(e.message)))
  }
  worker.onmessage = ({ data: { id, l, r } }) => {
    ok[id](id === 18 ? tape(l, r) : buffer(l, r))
    if (id === 21) {
      worker.terminate()
      URL.revokeObjectURL(url)
    }
  }
  worker.postMessage(true)
  return tracks
}
export async function connect(ctx, offset = 0) {
  let tracks = prepare(),
    id = clock(offset).i
  await tracks[id]
  let bus = ctx.createGain(),
    hp = ctx.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 31
  hp.Q.value = 0.64
  bus.gain.value = 0.92
  bus.connect(hp).connect(ctx.destination)
  let startAt = ctx.currentTime + (ctx instanceof OfflineAudioContext ? 0 : 0.032),
    alive = true,
    nodes = []
  for (let i = id; i < 22; i++) {
    tracks[i].then((b) => {
      if (!alive) return
      let s = ctx.createBufferSource()
      s.buffer = b
      s.connect(bus)
      let time = startAt + start(i) - offset
      let late = Math.max(0, ctx.currentTime - time, startAt - time)
      if (late < b.duration) {
        s.start(time + late, late)
        nodes.push(s)
      }
    })
  }
  return {
    startAt,
    stop() {
      alive = false
      nodes.forEach((n) => n.stop())
      bus.disconnect()
    },
  }
}
export async function bounce() {
  await Promise.all(prepare())
  const ctx = new OfflineAudioContext(2, SR * duration, SR)
  await connect(ctx)
  let b = await ctx.startRendering()
  return [b.getChannelData(0), b.getChannelData(1)]
}

import assert from 'node:assert/strict'
import { build } from 'esbuild'
import fs from 'node:fs'
const bundle = await build({
  stdin: {
    contents: `
 export {hoof,marchSpeed} from './src/scenes/03.js'
 export {egyptPhase} from './src/scenes/02.js'
 export {pose} from './src/rig/bird.js'
 export {frame} from './src/beat/timeline.js'
`,
    resolveDir: process.cwd(),
  },
  bundle: true,
  format: 'esm',
  write: false,
})
const { hoof, marchSpeed, egyptPhase, pose, frame } = await import(
  'data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64')
)
const result = {
  frames: 360,
  egypt: { turns: egyptPhase(6) - egyptPhase(0), minRevsPerSecond: Infinity, maxRevsPerSecond: 0 },
  han: [],
}
for (let f = 0; f < 360; f++) {
  const u = f / 60,
    v = (f + 1) / 60
  const speed = (egyptPhase(v) - egyptPhase(u)) * 60
  assert(speed > 0)
  result.egypt.minRevsPerSecond = Math.min(result.egypt.minRevsPerSecond, speed)
  result.egypt.maxRevsPerSecond = Math.max(result.egypt.maxRevsPerSecond, speed)
  const rider = pose(egyptPhase(u))
  for (let [a, b, p] of rider.legs) {
    assert(Math.abs(Math.hypot(p[0], p[1] + 65) - 23) < 1e-9)
    assert([...a, ...b, ...p].every(Number.isFinite))
  }
}
assert.equal(result.egypt.turns, 6)
for (let hind of [false, true])
  for (let near of [false, true]) {
    let stats = {
      foot: (near ? 'near-' : 'far-') + (hind ? 'hind' : 'fore'),
      contacts: 0,
      lift: 0,
      stanceSteps: 0,
      maxSlip: 0,
    }
    for (let f = 0; f < 360; f++) {
      let a = f / 60,
        b = (f + 1) / 60,
        p = hoof(a, hind, near),
        q = hoof(b, hind, near)
      if (!p.grounded && q.grounded) stats.contacts++
      stats.lift = Math.max(stats.lift, p.lift)
      if (!p.grounded || !q.grounded) continue
      assert(q.x < p.x && q.y === p.y)
      const foot = (t, h) => frame(3, t).x - 284 + h.x
      const ground = (t) => frame(3, t).x - 500 - marchSpeed * (t + 0.6)
      const slip = foot(b, q) - foot(a, p) - (ground(b) - ground(a))
      stats.stanceSteps++
      stats.maxSlip = Math.max(stats.maxSlip, Math.abs(slip))
    }
    assert(stats.contacts === 6 && stats.lift > 0.99 && stats.maxSlip < 1e-9)
    result.han.push(stats)
  }
console.log(result)
fs.mkdirSync('out', { recursive: true })
fs.writeFileSync('out/motion.json', JSON.stringify(result, null, 2))

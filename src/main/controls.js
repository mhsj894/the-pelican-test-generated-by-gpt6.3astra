import { clock, start, scenes, duration } from '../beat/timeline.js'
import { connect, prepare } from '../../audio/mixer.js'
const byId = (id) => document.getElementById(id)
const tc = (t) =>
  [Math.floor(t / 60), Math.floor(t % 60)].map((n) => String(n).padStart(2, '0')).join(':')
export function controls(draw, canvas) {
  let button = byId('play'),
    timeline = byId('seek'),
    title = byId('part'),
    time = byId('time'),
    state = byId('state'),
    chapters = byId('chapters')
  let prev = byId('prev'),
    next = byId('next'),
    full = byId('full')
  let audio = null,
    current = 0,
    from = 0,
    track,
    token = 0,
    running = false,
    resume = false
  window.previewMode = true
  window.progress = () => ({
    current,
    running,
    part: clock(current).i,
    sound: audio?.state,
    offset: track ? audio.currentTime - track.startAt + from : null,
  })
  function update(t, render = true) {
    current = Math.min(duration, Math.max(0, t))
    timeline.value = current
    timeline.style.setProperty('--done', (current / duration) * 100 + '%')
    time.textContent = tc(current)
    let f = clock(current)
    title.textContent = (f.i > 0 && f.i < 21 ? String(f.i).padStart(2, '0') + '   /   ' : '') + f.name
    title.title = scenes[f.i][1]
    if (render) draw(current)
  }
  function stop() {
    token++
    running = false
    track?.stop()
    track = null
    button.classList.remove('on')
    button.setAttribute('aria-label', '播放')
    button.title = '播放'
  }
  function tick(id) {
    if (!running || token !== id || !track) return
    update(from + Math.max(0, audio.currentTime - track.startAt))
    if (current >= duration) {
      stop()
      return
    }
    requestAnimationFrame(() => tick(id))
  }
  async function play() {
    if (running) return
    if (current >= duration) update(0)
    running = true
    const id = ++token
    button.classList.add('on')
    button.setAttribute('aria-label', '暂停')
    button.title = '暂停'
    if (!audio) audio = new AudioContext({ sampleRate: 48000 })
    await audio.resume()
    await waiting
    if (id !== token) return
    from = current
    let a = await connect(audio, from)
    if (id !== token) {
      a.stop()
      return
    }
    track = a
    tick(id)
  }
  function toggle() {
    if (running) stop()
    else
      play().catch((e) => {
        stop()
        state.textContent = '声音未就绪'
        console.error(e)
      })
  }
  function go(t) {
    let was = running
    stop()
    update(t)
    if (was) play()
  }
  timeline.oninput = () => {
    if (running) {
      resume = true
      stop()
    }
    update(Number(timeline.value))
  }
  timeline.onchange = () => {
    if (resume) {
      resume = false
      play()
    }
  }
  button.onclick = toggle
  canvas.onclick = toggle
  prev.onclick = () => {
    let i = clock(current).i
    go(start(Math.max(0, i - 1)))
  }
  next.onclick = () => go(start(Math.min(21, clock(current).i + 1)))
  full.onclick = () =>
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault()
      toggle()
    }
    if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') {
      e.preventDefault()
      if (e.shiftKey) (e.code === 'ArrowRight' ? next : prev).click()
      else go(current + (e.code === 'ArrowRight' ? 1 : -1) * (running ? 5 : 1 / 60))
    }
    if (e.code === 'KeyF') full.click()
  })
  for (let j = 1; j < 22; j++) {
    let el = document.createElement('i')
    el.style.left = (start(j) / duration) * 100 + '%'
    chapters.append(el)
  }
  update(0, false)
  draw(1.93)
  let waiting = (async () => {
    let audioTasks = Promise.all(prepare())
    let tmp = document.createElement('canvas')
    tmp.width = 480
    tmp.height = 270
    let z = tmp.getContext('2d')
    for (let j = 1; j <= 21; j++) {
      state.textContent = '绘制中  ' + Math.round((j / 22) * 100) + '%'
      await new Promise((r) => setTimeout(r, 10))
      window.drawInto(z, start(j) + 1)
    }
    // drawInto can finish queuing the warm-up frames before the GPU paints them.
    // Wait for a single snapshot of the small scratch canvas, never the player.
    await Promise.all([audioTasks, new Promise((done) => tmp.toBlob(done))])
    state.textContent = '120 BPM'
    window.warmed = true
  })()
}

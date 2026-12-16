import http from 'node:http'
import { randomUUID } from 'node:crypto'
import { launch, ffmpeg } from './chrome.mjs'
import { pack } from './build.mjs'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import fs from 'node:fs'
let [name = 'film', rate = '60', from = '0', to = '137', threads = '4', size = '1920'] =
  process.argv.slice(2)
const fps = +rate,
  w = +size,
  workers = +threads,
  filename = await pack('review/' + name + '.html')
const tic = Date.now(),
  token = randomUUID(),
  html = fs.readFileSync(filename)
const log = (msg) => {
  console.log(msg)
  fs.appendFileSync('review/' + name + '.log', msg + '\n')
}
async function run(id) {
  let lo = Math.round(+from * fps),
    hi = Math.round(+to * fps)
  let a = lo + Math.floor(((hi - lo) * id) / workers),
    b = lo + Math.floor(((hi - lo) * (id + 1)) / workers)
  let browser = await launch(),
    child,
    server
  try {
    let p = await browser.newPage()
    p.on('pageerror', (e) => console.error(String(e)))
    let count = 0
    child = spawn(
      ffmpeg,
      [
        '-y',
        '-hide_banner',
        '-loglevel',
        'error',
        '-f',
        'image2pipe',
        '-framerate',
        rate,
        '-vcodec',
        'mjpeg',
        '-i',
        'pipe:0',
        '-vf',
        'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
        '-colorspace',
        'bt709',
        '-color_primaries',
        'bt709',
        '-color_trc',
        'bt709',
        '-c:v',
        'libx264',
        '-threads',
        '3',
        '-preset',
        'veryfast',
        '-crf',
        '18',
        '-g',
        String(fps * 2),
        '.cache/' + name + id + '.mp4',
      ],
      { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
    )
    let done = once(child, 'close')
    server = http.createServer(async (req, res) => {
      if (req.url === '/' + token + '?render=' + w) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(html)
        return
      }
      if (req.url !== '/' + token + '/' + (a + count) || req.method !== 'POST') {
        res.statusCode = 404
        res.end()
        return
      }
      let data = []
      for await (let c of req) data.push(c)
      if (!child.stdin.write(Buffer.concat(data))) await once(child.stdin, 'drain')
      count++
      if (count % 120 === 0 || count === b - a || count === 1)
        log(id + ' ' + count + '/' + (b - a) + ' ' + ((Date.now() - tic) / 1000).toFixed(2) + 's')
      res.end('ok')
    })
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    await p.goto('http://127.0.0.1:' + server.address().port + '/' + token + '?render=' + w, {
      timeout: 90000,
    })
    await p.waitForFunction(() => window.ready, { timeout: 90000, polling: 100 })
    for (let i = a; i < b; i += 180)
      await p.evaluate(
        async (a, b, fps, token) => {
          let send = Promise.resolve()
          for (let i = a; i < b; i++) {
            let cv = window.renderAt(i / fps)
            let frame = await new Promise((res) => cv.toBlob(res, 'image/jpeg', 0.967))
            await send
            send = fetch('/' + token + '/' + i, { method: 'POST', body: frame }).then((r) => {
              if (!r.ok) throw Error('frame ' + i)
              return r.text()
            })
          }
          await send
        },
        i,
        Math.min(b, i + 180),
        fps,
        token,
      )
    child.stdin.end()
    if ((await done)[0] || count !== b - a) throw Error('failed output ' + id)
  } finally {
    server?.close()
    child?.stdin?.end()
    await browser.close()
  }
}
await Promise.all(Array.from({ length: workers }, (_, i) => run(i)))
fs.writeFileSync(
  '.cache/' + name + '.txt',
  Array.from({ length: workers }, (_, j) => 'file ' + name + j + '.mp4').join('\n'),
)
const mux = spawn(
  ffmpeg,
  [
    '-y',
    '-loglevel',
    'error',
    '-f',
    'concat',
    '-safe',
    '0',
    '-i',
    '.cache/' + name + '.txt',
    '-c',
    'copy',
    'review/' + name + '.mp4',
  ],
  { windowsHide: true, stdio: 'inherit' },
)
if ((await once(mux, 'close'))[0]) throw Error('join')

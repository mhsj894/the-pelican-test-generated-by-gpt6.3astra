import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
export const ffmpeg =
  process.env.FFMPEG || path.resolve('node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe')
export const probe =
  process.env.FFPROBE || path.resolve('node_modules/@ffprobe-installer/win32-x64/ffprobe.exe')
for (let dir of ['review', 'out', '.cache']) fs.mkdirSync(dir, { recursive: true })
export async function launch(gl = false) {
  return puppeteer.launch({
    executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    protocolTimeout: 300000,
    args: [
      '--no-first-run',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows',
      '--force-color-profile=srgb',
      ...(gl ? ['--enable-unsafe-swiftshader'] : ['--disable-gpu', '--disable-accelerated-2d-canvas']),
    ],
  })
}
export async function page(browser, w = 1920, file = 'out/Pelican.html') {
  const p = await browser.newPage()
  p.on('pageerror', (e) => console.error(e.stack))
  p.on('console', (m) => {
    if (m.type() === 'error') console.error(m.text())
  })
  await p.goto(pathToFileURL(path.resolve(file)).href + '?render=' + w, { timeout: 60000 })
  await p.waitForFunction(() => window.ready, { timeout: 35000 })
  return p
}
export const decode = (s) => Buffer.from(s.split(',')[1], 'base64')

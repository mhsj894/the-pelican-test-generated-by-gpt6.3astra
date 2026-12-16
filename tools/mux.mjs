import { ffmpeg } from './chrome.mjs'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
const reels = process.argv.slice(2)
if (!reels.length) reels.push('film')
fs.writeFileSync('review/mux.txt', reels.map((f) => 'file ' + f + '.mp4').join('\n'))
execFileSync(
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
    'review/mux.txt',
    '-i',
    'audio/score.wav',
    '-map',
    '0:v',
    '-map',
    '1:a',
    '-c:v',
    'copy',
    '-c:a',
    'aac',
    '-b:a',
    '256k',
    '-metadata',
    'title=鹈鹕测试 · The Pelican Test',
    '-movflags',
    '+faststart',
    'out/Pelican.mp4',
  ],
  { windowsHide: true, stdio: 'inherit' },
)

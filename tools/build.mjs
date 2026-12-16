import { build } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
export async function pack(file = 'out/Pelican.html') {
  let files = Array.from({ length: 20 }, (_, j) => String(j + 1).padStart(2, '0')).filter((n) =>
    fs.existsSync('src/scenes/' + n + '.js'),
  )
  let list =
    files.map((n) => 'import {draw as s' + n + "} from './src/scenes/" + n + ".js'").join('\n') +
    '\nexport const list={' +
    files.map((n) => Number(n) + ':s' + n).join(',') +
    '}'
  let result = await build({
    entryPoints: ['src/main/player.js'],
    bundle: true,
    write: false,
    loader: { '.jpg': 'dataurl' },
    plugins: [
      {
        name: 'scene-list',
        setup(b) {
          b.onResolve({ filter: /^scene-list$/ }, () => ({ path: 'scene-list', namespace: 'story' }))
          b.onLoad({ filter: /.*/, namespace: 'story' }, () => ({
            contents: list,
            resolveDir: process.cwd(),
          }))
        },
      },
    ],
  })
  let worker = await build({ entryPoints: ['audio/worker.js'], bundle: true, write: false, minify: true })
  let notices = ['THIRD_PARTY_NOTICES.md', 'licenses/p5-LGPL-2.1.txt', 'licenses/p5.brush-MIT.md']
    .filter((p) => fs.existsSync(p))
    .map((p) => fs.readFileSync(p, 'utf8'))
    .join('\n')
  let scripts = ['node_modules/p5/lib/p5.min.js']
    .map(
      (x) =>
        '(function(fetch){' +
        fs.readFileSync(x, 'utf8') +
        '\nwindow.p5=p5;}).call(window,async()=>new Response("{}"))',
    )
    .concat(
      'window.scoreWorker=' + JSON.stringify(worker.outputFiles[0].text),
      result.outputFiles[0].text,
    )
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(
    file,
    fs
      .readFileSync('src/main/template.html', 'utf8')
      .replace('<!--SCRIPTS-->', () =>
        scripts.map((s) => '<script>' + s.replace(/<\/script/gi, '<\\/script') + '</script>').join(''),
      ),
  )
  if (notices) fs.appendFileSync(file, '\n<!--\n' + notices.replaceAll('-->', '-- >') + '\n-->')
  return file
}
if (process.argv[1]?.endsWith('build.mjs')) await pack()

import { renderAt } from './film.js'
import { controls } from './controls.js'
import { bounce, connect, prepare } from '../../audio/mixer.js'
window.bounce = bounce
import sheet from '../kit/brush.jpg'
const width = +new URLSearchParams(location.search).get('render') || 1920
window.brushSheet = new Image()
window.brushSheet.src = sheet
new p5((p) => {
  p.setup = async () => {
    p.pixelDensity(1)
    let canvas = p.createCanvas(width, (width * 9) / 16).elt
    document.getElementById('view').append(canvas)
    p.noLoop()
    await window.brushSheet.decode()
    let c = p.drawingContext
    window.renderAt = (t) => {
      renderAt(c, t)
      return canvas
    }
    window.drawInto = renderAt
    if (location.search.includes('render=')) window.renderAt(1.9)
    else controls(window.renderAt, canvas)
    window.ready = true
  }
})

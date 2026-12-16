import { part } from './score.js'
self.onmessage = () => {
  for (let id = 0; id < 22; id++) {
    let [l, r] = part(id)
    self.postMessage({ id, l, r }, [l.buffer, r.buffer])
  }
}

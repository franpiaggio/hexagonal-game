// Curvas de nivel del mapa de fondo. Se dibujan una vez y al cambiar de tamaño.
import { fbm } from '../../src/shared/random.ts'

export function fondo(canvas: HTMLCanvasElement) {
  const w = innerWidth,
    h = innerHeight
  const d = Math.min(devicePixelRatio, 1.5)
  canvas.width = w * d
  canvas.height = h * d
  const ctx = canvas.getContext('2d')!
  ctx.scale(d, d)
  ctx.lineWidth = 1.05
  const span = Math.max(180, Math.min(390, w * 0.39))
  const cell = 7
  function line(y: number) {
    return Array.from({ length: Math.ceil(w / cell) + 1 }, (_, i) => fbm((i * cell) / span + 21, y / span + 3, 7, 3) * 12)
  }
  let last = line(0)
  ctx.beginPath()
  for (let y = cell; y < h + cell; y += cell) {
    const here = line(y)
    for (let i = 1; i < here.length; i++) {
      const values = [last[i - 1], last[i], here[i], here[i - 1]]
      const x = (i - 1) * cell
      const px = [x, x + cell, x + cell, x],
        py = [y - cell, y - cell, y, y]
      for (let l = Math.ceil(Math.min(...values)); l < Math.max(...values); l++) {
        let move = true
        for (let k = 0; k < 4; k++) {
          const j = (k + 1) % 4
          if (values[k] > l === values[j] > l) continue
          const t = (l - values[k]) / (values[j] - values[k])
          const xx = px[k] + t * (px[j] - px[k]),
            yy = py[k] + t * (py[j] - py[k])
          if (move) ctx.moveTo(xx, yy)
          else ctx.lineTo(xx, yy)
          move = !move
        }
      }
    }
    last = here
  }
  ctx.strokeStyle = '#bddbcb'
  ctx.stroke()
}

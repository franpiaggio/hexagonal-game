import { createRng } from '../../src/shared/random.ts'

// Granite spires above a glacial cirque. Their illuminated flanks all face
// the sun to the right. Work in horizon heights so rotation doesn't stretch them.
export function agujas(c: CanvasRenderingContext2D, w: number, sky: number) {
  const rng = createRng(230)
  c.save()
  c.translate(w * (w > sky * 3 ? 0.23 : 0.38), sky)
  c.scale(sky, sky)
  function wash(color: string | CanvasGradient, ...xy: number[]) {
    c.fillStyle = color
    c.beginPath()
    for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1])
    c.closePath()
    c.fill()
  }
  const shade = c.createLinearGradient(0, -0.56, 0, 0)
  shade.addColorStop(0, '#755564')
  shade.addColorStop(0.5, '#86748b')
  shade.addColorStop(1, '#b1a1a0')
  function needle(x: number, y: number, width: number, h: number, facing: number) {
    c.save()
    c.translate(x, y)
    c.scale(width, h)
    wash(
      shade,
      -1.62,
      0,
      -1.11,
      -0.27,
      -0.73,
      -0.42,
      -0.57,
      -0.66,
      -0.43,
      -0.69,
      -0.37,
      -0.86,
      -0.21,
      -0.96,
      0,
      -1,
      0.18,
      -0.98,
      0.31,
      -0.81,
      0.4,
      -0.78,
      0.57,
      -0.58,
      0.88,
      -0.39,
      1.6,
      0,
    )
    wash('#64587791', -0.85, -0.23, -0.53, -0.48, -0.37, -0.86, -0.22, -0.96, -0.18, -0.82, -0.37, -0.69, -0.33, -0.61, -0.49, -0.46)
    wash('#594c7066', -0.09, -0.94, 0.05, -0.8, -0.09, -0.52, -0.05, -0.42, -0.38, -0.19, -0.17, -0.63)
    wash(
      '#f6a276',
      0,
      -1,
      0.18,
      -0.98,
      0.31,
      -0.81,
      0.4,
      -0.78,
      0.57,
      -0.58,
      1.07,
      -0.29,
      0.48,
      -0.45,
      0.22,
      -0.64,
      0.08,
      -0.65,
      0.12,
      -0.83,
    )
    wash('#ffcd94', 0, -1, 0.18, -0.98, 0.31, -0.81, 0.4, -0.78, 0.55, -0.6, 0.29, -0.76, 0.19, -0.82, 0.26, -0.7, 0.08, -0.83)
    wash('#b7756d', 0.13, -0.84, 0.21, -0.67, 0.11, -0.7, 0.36, -0.42, 0.71, -0.19, 0.35, -0.35, 0.22, -0.4, 0.24, -0.51, 0.04, -0.65)
    for (let j = 0; j < 11; j++) {
      const u = rng() * 0.58 - 0.44
      const a = u < 0 ? -0.92 - u * 0.44 : -0.9 + u * 0.38
      const len = rng() * 0.27 + 0.06
      wash(j % 3 ? '#efd4c251' : '#482f523e', u, a, u + 0.036, a + 0.06, u + u * 0.56, a + len, u - 0.022, a + 0.09)
    }
    wash(
      '#fff0d2',
      -0.35,
      -0.87,
      -0.21,
      -0.96,
      0,
      -1,
      0.18,
      -0.98,
      0.28,
      -0.84,
      0.12,
      -0.93,
      0.14,
      -0.86,
      -0.06,
      -0.96,
      -0.18,
      -0.91,
      -0.17,
      -0.83,
      -0.25,
      -0.9,
    )
    wash(
      '#f5dad3',
      -1.47,
      -0.06,
      -1.1,
      -0.27,
      -0.75,
      -0.4,
      -0.57,
      -0.68,
      -0.61,
      -0.45,
      -0.46,
      -0.59,
      -0.59,
      -0.3,
      -0.16,
      -0.52,
      -0.24,
      -0.31,
      -0.07,
      -0.36,
      0.26,
      -0.26,
      0.14,
      -0.43,
      0.76,
      -0.22,
      1.41,
      0,
    )
    wash('#fff0d4', 0.37, -0.5, 0.61, -0.56, 0.51, -0.63, 0.88, -0.39, 1.6, 0, 1.11, -0.17, 0.87, -0.23, 0.63, -0.4, 0.63, -0.32)
    wash('#9f97ae', -1.61, 0, -0.63, -0.35, -0.85, -0.19, -0.33, -0.3, -0.53, -0.12, -0.12, -0.26, 0.26, -0.16, 0.48, -0.24, 1, 0)
    wash(
      facing > 0 ? '#f6b696' : '#e1c5c1',
      -0.23,
      -0.12,
      -0.07,
      -0.29,
      0.24,
      -0.43,
      0.12,
      -0.28,
      0.53,
      -0.17,
      0.4,
      -0.2,
      0.81,
      -0.1,
      1.35,
      0,
    )
    c.restore()
  }
  wash('#b0909c', -0.65, -0.04, -0.37, -0.23, -0.31, -0.13, -0.17, -0.3, 0.19, -0.37, 0.32, -0.24, 0.52, -0.12, 0.68, 0, -0.56, 0)
  needle(-0.216, -0.14, 0.076, 0.23, 1)
  needle(-0.163, -0.14, 0.058, 0.302, 1)
  needle(0.161, -0.125, 0.093, 0.285, 1)
  needle(0.258, -0.071, 0.11, 0.232, 1)
  needle(0.094, -0.13, 0.082, 0.335, 1)
  needle(-0.095, -0.102, 0.066, 0.36, -1)
  needle(0, -0.072, 0.138, 0.506, 1)
  needle(-0.306, -0.048, 0.149, 0.258, -1)
  needle(0.098, -0.058, 0.078, 0.218, 1)
  const fog = c.createLinearGradient(0, -0.32, 0, 0)
  fog.addColorStop(0, '#ffddcd00')
  fog.addColorStop(1, '#ffd9beec')
  c.fillStyle = fog
  c.fillRect(-0.72, -0.32, 1.44, 0.33)
  c.restore()
}

// The close shore combines a windswept araucaria, overlapping cypress boughs
// and flower spikes. Keep the middle open for the hand of playable tiles.
export function ribera(c: CanvasRenderingContext2D, w: number, h: number, side: number) {
  const rand = createRng(1341 + side)
  const tall = h >= w
  const scale = Math.min(w / 395, h / 788) * (tall ? 1 : 1.54)
  const wd = w / scale,
    ht = h / scale
  c.save()
  c.translate(0, h)
  c.scale(scale, scale)
  const area = tall ? wd * 0.35 : wd * 0.22
  const height = ht * (tall ? 0.3 : 0.44)
  function paint(color: string, ...xy: number[]) {
    c.beginPath()
    for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1])
    c.closePath()
    c.fillStyle = color
    c.fill()
  }
  function dot(x: number, y: number, rx: number, ry: number, color: string, a = 0) {
    c.beginPath()
    c.ellipse(x, y, rx, ry, a, 0, 2 * Math.PI)
    c.fillStyle = color
    c.fill()
  }
  function pine(x: number, y: number, length: number, tone: string, shine: string) {
    const tip = y - length
    const phase = rand() * 6
    const spread = length * (0.134 + 0.061 * rand())
    paint(tone, x - length * 0.016, y, x, tip, x + length * 0.013, y)
    for (let j = 0; j < 15; j++) {
      const t = (15 - j) / 15
      const wy = tip + t * 0.9 * length
      const u = x + 2 * Math.sin(t * 2 + phase) - 1
      for (const sign of [-1, 1]) {
        const z = spread * (0.05 + t * 0.91) * (0.55 + rand() * 0.61) * sign
        const slope = length * (0.04 + t * 0.052)
        const end = u + z
        paint(
          tone,
          u,
          wy - slope * 1.35,
          end - z * 0.23,
          wy - 0.27 * slope,
          end,
          wy,
          end - 0.46 * z,
          wy - 0.16 * slope,
          end - 0.31 * z,
          wy + 0.29 * slope,
          end - 0.76 * z,
          wy + 0.105 * slope,
          u,
          wy + 0.48 * slope,
        )
        if (sign === 1 && rand() > 0.24)
          paint(shine, u + z * 0.14, wy - slope, end - 0.41 * z, wy - 0.51 * slope, end, wy, end - 0.54 * z, wy - 0.27 * slope)
      }
    }
  }
  function araucaria(x: number, y: number, length: number) {
    const top = y - length
    paint('#213d37', x - 4, y, x - 1, top + 4, x + 4, y)
    for (let j = 0; j < 22; j++) {
      const a = j * 2.4
      const t = j / 22
      const from = top + length * (0.07 + 0.29 * t)
      const dx = Math.cos(a) * length * (0.105 + 0.16 * t)
      const up = length * (0.065 + 0.063 * t)
      const tone = Math.sin(a) > 0.2 ? '#204a3e' : '#2c584b'
      const ex = x + dx,
        ey = from - up
      paint('#203d34', x - 1, from, x + dx * 0.56, from - 0.12 * up, ex, ey, x + dx * 0.58, from, x, from + 3)
      for (let k = 0; k < 9; k++) {
        const u = rand() - 0.5,
          v = rand() - 0.5
        const px = ex + u * length * 0.13,
          py = ey + v * length * 0.044 + Math.abs(u) * 4
        dot(px, py, length * (0.022 + rand() * 0.019), length * 0.018, tone, 0.34 * u)
        if (k % 3 === 0) dot(px + 1, py - 2, length * 0.019, length * 0.009, '#7c9b5669', -0.18)
      }
    }
  }
  for (let i = 0; i < 19; i++) {
    const t = (19 - i) / 19
    const x = t * area
    const off = (0.045 + 0.47 * (1 - t) ** 1.6) * height
    pine(x, -off, height * (0.32 + rand() * 0.39) * (1 - 0.65 * t), '#2c5750', '#62886c80')
  }
  if (!side) araucaria(9, -height * 0.36, height * 0.686)
  else pine(10, 0, height * 1.21, '#143e38', '#72905380')
  for (let i = 0; i < 8; i++) {
    const t = i / 8
    pine(area * t, 2, height * (0.41 + 0.45 * rand()) * (1 - 0.87 * t), '#183e36', '#42684d')
  }
  const floor = (x: number) => -(15 + 0.25 * height * Math.max(0, 1 - x / (area * 1.1)) ** 2)
  for (let i = 0; i < 95; i++) {
    const x = rand() * area * 1.3
    const y = floor(x) + rand() * 31
    dot(x, y, 8 + rand() * 9, 9 + rand() * 13, rand() > 0.4 ? '#194636' : '#345b3b')
  }
  for (let i = 0; i < 190; i++) {
    const x = rand() * area * 1.4
    const y = floor(x) + 8 + rand() * 21
    const lean = rand() * 1.5 - 0.75
    dot(x, y, 1.6 + rand() * 2, 5 + rand() * 14, rand() > 0.58 ? '#7c9844' : rand() > 0.4 ? '#48723c' : '#264c32', lean)
    if (rand() < 0.19) dot(x, y - 11, 2.3, 2.6, rand() > 0.5 ? '#ffc03e' : '#fff0b5')
  }
  for (let j = 0; j < 15; j++) {
    const x = rand() ** 1.55 * area * 0.79
    const y = floor(x) + rand() * 34
    const length = (0.47 + rand() * 0.58) * 67
    const slope = (rand() - 0.35) * 0.44
    const rgb =
      rand() > 0.55
        ? ['#8556a4', '#c487de', '#e9bef6']
        : rand() > 0.43
          ? ['#ab5166', '#ed8492', '#ffc797']
          : ['#524692', '#9180dd', '#d3c9ff']
    c.save()
    c.translate(x, y)
    c.rotate(slope)
    paint('#88a455', -1.3, 0, 0.2, -length, 1.2, 0)
    for (let k = 0; k < 14; k++) {
      const s = 0.85 + k * 0.148
      const px = (k % 2 ? 1 : -1) * s * 0.83,
        py = -length + k * length * 0.044
      dot(px, py, s, s * 1.42, rgb[k % 2], px * 0.26)
      dot(px + 0.07, py - s * 0.79, s * 0.74, s * 0.7, rgb[2], px * 0.17)
    }
    for (let k = 0; k < 6; k++) dot(0, -6, 2.3, 10 + rand() * 5, k % 2 ? '#416735' : '#6f8a38', k * 0.46)
    c.restore()
  }
  c.restore()
}

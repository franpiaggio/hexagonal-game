import { createRng, fbm, valueNoise } from '../../src/shared/random.ts'

// A quiet lake below the cordillera. The horizon stays still when the board
// pans. Draw once per layout, independently of both 3D render paths.
export function fondo(canvas: HTMLCanvasElement) {
  const w = innerWidth,
    h = innerHeight,
    d = Math.min(devicePixelRatio || 1, 1.8)
  canvas.width = Math.round(w * d)
  canvas.height = Math.round(h * d)
  const ctx = canvas.getContext('2d')!
  ctx.scale(d, d)
  const rng = createRng(7342)
  const tall = h >= w
  const sky = h * (tall ? 0.224 : 0.273)
  const u = Math.min(h * 0.00135, w * 0.0022)
  const sun = w * (tall ? 0.7 : 0.76)
  const sy = sky * 0.557
  const path = (pts: number[][], color: string | CanvasGradient) => {
    ctx.beginPath()
    for (const [x, y] of pts) ctx.lineTo(x, y)
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()
  }
  const grad = (colors: [number, string][], a = 0, b = h) => {
    const g = ctx.createLinearGradient(0, a, 0, b)
    for (const [pos, color] of colors) g.addColorStop(pos, color)
    return g
  }
  ctx.fillStyle = grad(
    [
      [0, '#85b6c2'],
      [0.5, '#f6cdad'],
      [0.78, '#ffdca8'],
      [1, '#ffe5b6'],
    ],
    0,
    sky,
  )
  ctx.fillRect(0, 0, w, sky + 1)

  function glow(x: number, y: number, r: number, color: string) {
    const fill = ctx.createRadialGradient(x, y, 0, x, y, r)
    fill.addColorStop(0, color)
    fill.addColorStop(1, 'rgba(255,202,123,0)')
    ctx.fillStyle = fill
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  function oval(x: number, y: number, rx: number, ry: number, color: string) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  glow(sun, sy, sky * 0.91, '#fff6acdc')
  oval(sun, sy, sky * 0.128, sky * 0.128, '#fff6cf')
  for (let i = 0; i < 24; i++) {
    const x = rng() * w,
      y = rng() * sky * 0.64
    const length = sky * (0.075 + rng() * 0.55)
    for (let k = 0; k < 9; k++) {
      const t = k / 9
      oval(
        x + t * length,
        y + Math.cos(t * 5) * 1.4,
        length * (0.08 + rng() * 0.19),
        sky * (0.005 + rng() * 0.015),
        'rgba(255,241,203,.16)',
      )
    }
  }
  for (let i = 0; i < 3; i++) {
    const x = w * (0.365 + 0.04 * i),
      y = sky * (0.45 - 0.065 * i + 0.029 * i * i),
      s = (6 + i) * u
    path(
      [
        [x - s, y - 2 * u],
        [x - s * 0.4, y - 1.6 * u],
        [x, y],
        [x + s * 0.38, y - 2.8 * u],
        [x + s, y - 3.5 * u],
        [x + s * 0.35, y - 1.5 * u],
        [x + 0.04 * s, y + 1.7 * u],
        [x - 0.4 * s, y - 0.5 * u],
      ],
      '#5c5b58c4',
    )
  }

  // Jagged massifs recede behind the closer, wooded foothills. Crests and
  // facets share the same samples, keeping the snow attached at any aspect.
  for (let layer = 0; layer < 3; layer++) {
    const step = Math.max(1, Math.floor(w / 850))
    const yAt = (x: number) => {
      const t = x / w
      const ridge = fbm(x / (sky * 0.69), layer * 2, 9341, 5)
      const jag = 1 - Math.abs(2 * fbm(x / (sky * 0.31), 3, 114 + layer, 4) - 1)
      const west = Math.max(0, 1 - Math.abs(t - 0.24) * 3.6)
      const east = Math.max(0, 1 - Math.abs(t - 0.9) * 5)
      const h0 =
        layer === 0
          ? 0.14 + ridge * 0.36 + jag * 0.055
          : layer === 1
            ? 0.07 + west * 0.245 + east * 0.195 + ridge * 0.31
            : jag * 0.032 + ridge * 0.167 + Math.pow(Math.abs(t - 0.56) * 1.7, 1.9) * 0.207
      return sky * (1 - h0)
    }
    const p: number[][] = []
    for (let x = 0; x < w + step; x += step) p.push([x, yAt(x)])
    const fill = layer === 0 ? '#bd9090' : layer === 1 ? '#887e89' : '#537578'
    path(
      [[0, sky + 2], ...p, [w, sky + 2]],
      grad(
        [
          [0, fill],
          [1, ['#ecb498', '#ac9693', '#81948e'][layer]],
        ],
        sky * 0.36,
        sky,
      ),
    )
    for (let i = 1; i < p.length; i++) {
      const [x, y] = p[i],
        [x0, y0] = p[i - 1]
      const slope = yAt(x - 7) - yAt(x + 7)
      if (layer < 2) {
        const tip = sky * (0.04 + valueNoise(x / 22, layer, 8) * 0.235)
        const k = sky * 0.707 - y
        const snow = Math.max(0, Math.min(k, sky * 0.2) * (0.29 + valueNoise(x / 9, layer, 41) * 1.4))
        path(
          [
            [x0, y0],
            [x, y],
            [x + tip * 0.5, y + tip],
            [x0 + tip * 0.44, y0 + tip],
          ],
          slope > 0 ? '#eeb2966a' : '#49466b35',
        )
        if (snow > 0) {
          path(
            [
              [x0 - 0.4, y0],
              [x, y],
              [x + snow * 0.5, y + snow],
              [x0 + snow * 0.41 - 0.25, y0 + snow],
            ],
            slope > 0 ? '#ffe6c5e5' : '#edd8d3d9',
          )
        }
      } else {
        ctx.fillStyle = '#537579'
        ctx.fillRect(x, y - 3 * rng() * u, 1, 4 * u)
      }
    }
  }
  // The body of the lake is left quiet to keep the open cells easy to see.
  ctx.fillStyle = grad(
    [
      [0, '#cfbea0'],
      [0.048, '#97b9af'],
      [0.17, '#74a8a5'],
      [0.39, '#659c9c'],
      [0.8, '#588c8c'],
      [1, '#476d72'],
    ],
    sky,
    h,
  )
  ctx.fillRect(0, sky, w, h - sky)
  for (let i = 0; i < Math.ceil(w * 1.5); i++) {
    const t = rng() ** 1.6,
      y = sky + (h - sky) * t
    const x = rng() * w
    const width = (1 + 14 * rng()) * u * (0.55 + t * 1.9)
    oval(x, y, width, 0.28 + rng() * 0.42, rng() < 0.45 ? '#ffeabc29' : '#175d6814')
  }
  for (let i = 0; i < 95; i++) {
    const t = rng() ** 2
    const x = sun + (rng() - 0.5) * sky * (0.15 + t * 0.42)
    ctx.globalAlpha = (1 - t) * 0.55
    oval(x, sky + t * h * 0.18, rng() * 13 * u, 0.32 + rng() * 0.63, '#ffecb5')
  }
  ctx.globalAlpha = 1
  function conifer(x: number, y: number, height: number, color: string) {
    const spread = height * (0.125 + 0.1 * rng())
    ctx.fillStyle = color
    ctx.fillRect(x - height * 0.012, y - height * 0.76, height * 0.024, height * 0.77)
    const coords: number[][] = [[x, y - height]]
    for (const sign of [1, -1]) {
      const half: number[][] = []
      for (let j = 1; j <= 9; j++) {
        const width = ((spread * j) / 9) * (0.61 + 0.53 * rng())
        const b = y - height + height * j * 0.098
        half.push([x + sign * width, b], [x + sign * width * 0.44, b - 0.022 * height])
      }
      coords.push(...(sign === 1 ? half : half.reverse()))
    }
    path(coords, color)
  }
  for (const side of [0, 1]) {
    ctx.save()
    if (side) {
      ctx.translate(w, 0)
      ctx.scale(-1, 1)
    }
    for (let i = 0; i < 3; i++) {
      const end = w * [0.345, 0.23, 0.122][i] * (side ? 0.89 : 1)
      const level = sky + (i * 0.028 + 0.017 + side * 0.01) * h
      const col = ['#618781', '#486f68', '#315c56'][i]
      for (let x = 0; x < end; x += 1.1) {
        const fade = 1 - x / end
        const y = level - sky * fade * (0.064 + 0.15 * fbm(x / 58, i, 88))
        ctx.fillStyle = col
        ctx.fillRect(x, y, 1.3, level - y + 0.25)
        if (rng() > 0.38) conifer(x, y + 2, (3 + 12 * rng()) * u * fade + 2, col)
        ctx.globalAlpha = 0.13
        ctx.fillRect(x, level, 1.3, (level - y) * rng() * 0.87)
        ctx.globalAlpha = 1
      }
      oval(end * 0.45, level + 1, end * 0.57, 0.75, '#fde3b7a1')
    }
    // A wooded shore in the foreground, framing rather than covering the map.
    const edge = tall ? w * 0.32 : w * 0.36
    for (let k = 0; k < 3; k++) {
      const tint = ['#416f68', '#2b5951', '#193f3a'][k]
      const end = edge * (1.6 - k * 0.31)
      const base = h * (0.02 + 0.037 * k)
      for (let x = 0; x < end; x += 3.2 * u) {
        const shape = Math.pow(1 - x / end, 1.95)
        const y = h + base - h * (tall ? 0.21 : 0.37) * shape * (0.62 + 0.5 * valueNoise(x * 0.014, k, 7 + side))
        ctx.fillStyle = tint
        ctx.fillRect(x, y, 5 * u, h + 2 - y)
        conifer(x, y + 5 * u, (20 + rng() * 51) * u * (0.35 + shape * 0.88), tint)
      }
    }
    for (let i = 0; i < 11; i++) {
      const x = side * 13 * u + rng() * edge * 1.23,
        y = h - rng() * u * 39
      const len = (0.38 + rng() * 0.82) * 39 * u
      ctx.fillStyle = '#6d874a'
      ctx.fillRect(x, y - len, 1.5 * u, h - y + len)
      for (let k = 0; k < 8; k++) {
        oval(x + (-1) ** k * 1.4 * u, y - len + k * 3.3 * u, (1.4 + k * 0.26) * u, 2.5 * u, ['#d99755', '#bd809b', '#9884ae'][i % 3])
      }
    }
    ctx.restore()
  }
  // Tile a small sample of paper grain, independent of the viewport area.
  const dots = createRng(972)
  const grain = document.createElement('canvas')
  const n = 172
  grain.width = grain.height = n
  const paper = grain.getContext('2d')!
  for (let j = 0; j < n * n * 0.1; j++) {
    paper.fillStyle = dots() > 0.5 ? '#ffebbd13' : '#41291c0d'
    paper.fillRect(dots() * n, dots() * n, 0.95, 0.95)
  }
  for (let x = 0; x < w; x += n) for (let y = 0; y < h; y += n) ctx.drawImage(grain, x, y)
}

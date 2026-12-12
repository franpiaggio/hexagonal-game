// The three illustrations have different coastlines. Positions are fractions
// of the uncropped artwork, never of the moving game board.
type Reflection = [x: number, waterline: number, spread: number, length: number]
type Scene = {
  ratio: number
  sun: [number, number]
  glints: Reflection[]
  // Insets for the edges of open water at the foot of a falling leaf.
  pool: [left: number, right: number, bottom: number]
}
const vertical: Scene = {
  ratio: 841 / 1870,
  sun: [0.866, 0.125],
  glints: [
    [0.105, 0.279, 0.064, 0.065],
    [0.916, 0.254, 0.047, 0.065],
    [0.672, 0.24, 0.11, 0.045],
    [0.488, 0.242, 0.094, 0.056],
  ],
  pool: [0.12, 0.89, 0.78],
}
const square: Scene = {
  ratio: 1,
  sun: [0.836, 0.109],
  glints: [
    [0.059, 0.235, 0.052, 0.097],
    [0.839, 0.206, 0.093, 0.082],
    [0.931, 0.219, 0.043, 0.068],
    [0.22, 0.205, 0.078, 0.05],
  ],
  pool: [0.1, 0.91, 0.8],
}
const wide: Scene = {
  ratio: 1672 / 941,
  sun: [0.804, 0.204],
  glints: [
    [0.074, 0.449, 0.055, 0.133],
    [0.137, 0.442, 0.045, 0.062],
    [0.8, 0.377, 0.044, 0.102],
    [0.312, 0.372, 0.048, 0.07],
  ],
  pool: [0.12, 0.78, 0.81],
}

// Keep some side branches visible even on a small phone. Limit anisotropy
// on short screens by cropping the quiet lower shoreline before the peaks.
export function encuadre(width: number, height: number) {
  const aspect = width / height
  const scene = aspect >= 1.36 ? wide : aspect <= 0.65 ? vertical : square
  const w = Math.max(width, Math.round(height * scene.ratio * 0.86))
  const h = Math.max(height, Math.round((width / scene.ratio) * (scene === vertical ? 0.8 : 0.865)))
  const x = Math.round((width - w) * 0.5)
  const y = -Math.round((h - height) * (scene === vertical ? 0.18 : 0))
  return { scene, x, y, w, h }
}

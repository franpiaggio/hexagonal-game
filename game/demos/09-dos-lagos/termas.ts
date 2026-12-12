import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { createRng } from '../../src/shared/random.ts'

type P = [x: number, y: number, z: number]
const tau = 2 * Math.PI
const aguas = [
  [0x009d9d, 0x54e3cf, 0xb0f5d8],
  [0x0086ad, 0x29d8de, 0x99f2eb],
  [0x21978b, 0x60dfbb, 0xbaf4d3],
]
const basaltos = [
  [0x45454d, 0x5c5555, 0x826c5d, 0xac8872],
  [0x3a4051, 0x50586a, 0x7b7680, 0xaa9b92],
  [0x524440, 0x715245, 0x976e59, 0xbe936b],
]
const cipres = 0xc48449,
  corteza = 0x643922,
  espuma = 0xf1fff5,
  azufre = 0xe9ba65,
  sal = 0xffedc5

/** El borde alto de cada pozón es una costra mineral. Las tres variantes
 * comparten la escala y el acceso por el sur de la Celda en el marco local. */
export function termas(modo: number, color: number): BufferGeometry {
  const xyz: number[] = [],
    rgb: number[] = []
  const vapor: P[] = []
  const pintura = new Color()
  const rng = createRng(34327 + modo * 2911)
  const [fondo, agua, orilla] = aguas[color]
  const roca = basaltos[color]
  function punto(p: P, t: number) {
    pintura.setHex(t)
    xyz.push(...p)
    rgb.push(pintura.r, pintura.g, pintura.b)
  }
  function cara(t: number, a: P, b: P, c: P, d?: P) {
    punto(a, t)
    punto(b, t)
    punto(c, t)
    if (d) {
      punto(a, t)
      punto(c, t)
      punto(d, t)
    }
  }
  function caja(t: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const l = x - w / 2,
      r = x + w / 2,
      b = z - d / 2,
      f = z + d / 2,
      u = y + h
    cara(t, [l, u, f], [r, u, f], [r, u, b], [l, u, b])
    cara(t, [l, y, f], [r, y, f], [r, u, f], [l, u, f])
    cara(t, [r, y, b], [l, y, b], [l, u, b], [r, u, b])
    cara(t, [l, y, b], [l, y, f], [l, u, f], [l, u, b])
    cara(t, [r, y, f], [r, y, b], [r, u, b], [r, u, f])
  }

  // El perfil irregular se conserva entre estratos para que no aparezcan
  // grietas en las uniones. Los bordes de poca profundidad son más claros.
  function pozon(x: number, z: number, h: number, rx: number, rz: number) {
    vapor.push([x - 0.13 * rx, h + 0.03, z + 0.1 * rz])
    const n = 16,
      fase = rng() * tau
    const capas = Array.from({ length: n }, (_, i) => {
      const a = (i * tau) / n
      const radio = 0.97 + 0.07 * Math.sin(3 * a + fase) + 0.045 * Math.cos(5 * a) + 0.04 * rng()
      const p = (r: number, y: number): P => [x + rx * r * radio * Math.cos(a), y, z - rz * r * radio * Math.sin(a)]
      const altura = h + 0.042 + 0.036 * rng()
      return [p(0.59, h), p(0.87, h), p(0.92, altura), p(1, altura + 0.012), p(1.03, h - 0.055), p(1.09, h * 0.4), p(1.13, -0.02)]
    })
    for (let i = 0; i < n; i++) {
      const a = capas[i],
        b = capas[(i + 1) % n]
      punto([x, h, z], fondo)
      punto(a[0], agua)
      punto(b[0], agua)
      punto(a[0], agua)
      punto(a[1], orilla)
      punto(b[1], orilla)
      punto(a[0], agua)
      punto(b[1], orilla)
      punto(b[0], agua)
      const tonos = [sal, i % 5 ? sal : azufre, rng.chance(0.38) ? azufre : roca[3], roca[2], roca[1]]
      for (let j = 2; j < a.length; j++) cara(tonos[j - 2], a[j - 1], a[j], b[j], b[j - 1])
    }
    for (let j = 0; j < 8; j++) {
      const a = tau * rng(),
        px = x + rx * Math.cos(a) * 0.54,
        pz = z + rz * Math.sin(a) * 0.48
      const brillo = rx * (0.04 + 0.13 * rng())
      cara(espuma, [px - brillo, h + 0.006, pz], [px + brillo, h + 0.006, pz], [px + 0.027, h + 0.006, pz - 0.023])
    }
  }

  // El basalto de la pared forma columnas con remates quebrados.
  function columna(x: number, z: number, h: number, r: number, y = 0) {
    const fase = tau * rng()
    const pie: P[] = [],
      alto: P[] = []
    const tono = roca[rng.int(0, 2)]
    for (let j = 0; j < 6; j++) {
      const a = (j * tau) / 6 + fase
      const dx = r * Math.cos(a),
        dz = r * Math.sin(a),
        k = 0.61 + 0.27 * rng()
      pie.push([x + dx, y - 0.015, z + dz])
      alto.push([x + dx * k, y + h - r * rng() * 0.33, z + dz * k])
    }
    for (let i = 0; i < 6; i++) {
      const j = (i + 1) % 6
      cara(tono, pie[i], pie[j], alto[j], alto[i])
      cara(roca[3], alto[i], alto[j], [x, y + h + 0.035, z])
    }
  }
  function arbol(x: number, z: number, h: number) {
    caja(corteza, x, 0, z, 0.064, h * 0.34, 0.064)
    for (let k = 0; k < 3; k++) {
      const y = (0.15 + 0.22 * k) * h
      const r = (0.2 - k * 0.04) * h
      const p = (j: number): P => [x + r * Math.cos((tau * j) / 6), y, z - r * Math.sin((tau * j) / 6)]
      for (let i = 0; i < 6; i++) cara([0x124636, 0x1d6c44, 0x489b50][k], p(i), p(i + 1), [x, y + 0.41 * h, z])
    }
  }

  // El agua avanza primero sobre la repisa y cae en un arco hacia la
  // pileta siguiente. Las vetas claras viajan juntas hasta la espuma.
  function salto(x: number, z: number, desde: number, hasta: number, largo: number, w: number) {
    const bandas = [orilla, agua, espuma, 0x5ebeda, orilla]
    function pt(i: number, k: number): P {
      const t = i / 5
      return [x + (k / 5 - 0.5) * w * (1 - 0.19 * Math.sin(t * Math.PI)), desde - (desde - hasta + 0.025) * t * t, z + largo * t]
    }
    for (let i = 0; i < 5; i++) {
      for (let k = 0; k < 5; k++) cara(bandas[k], pt(i, k), pt(i, k + 1), pt(i + 1, k + 1), pt(i + 1, k))
    }
    for (let j = 0; j < 11; j++) {
      const px = x + (rng() - 0.5) * w * 1.4,
        pz = z + largo + 0.05 * (rng() - 0.5),
        r = 0.024 + 0.041 * rng()
      const p: P = [px, hasta + r * (0.86 + rng()), pz]
      const b = (k: number): P => [px + r * Math.cos((tau * k) / 5), hasta - 0.012, pz + r * Math.sin((tau * k) / 5)]
      for (let k = 0; k < 5; k++) cara(espuma, b(k + 1), b(k), p)
    }
  }
  function sauna() {
    // Vestuario con bancos, antepecho de piedra, listones y techo de chapa.
    caja(roca[1], 0.39, 0, -0.49, 0.8, 0.35, 0.74)
    caja(cipres, 0.39, 0.35, -0.49, 0.76, 0.63, 0.72)
    for (let i = 0; i < 6; i++) caja(i % 2 ? 0x935132 : 0xa3613a, 0.39, 0.36 + i * 0.1, -0.49, 0.78, 0.084, 0.735)
    for (const x of [0.01, 0.77]) caja(corteza, x, 0.325, -0.108, 0.072, 0.66, 0.084)
    caja(corteza, 0.24, 0.34, -0.105, 0.246, 0.51, 0.059)
    caja(0xffbe53, 0.24, 0.57, -0.069, 0.163, 0.22, 0.025)
    caja(corteza, 0.573, 0.53, -0.098, 0.287, 0.254, 0.049)
    caja(0xffbe53, 0.573, 0.563, -0.067, 0.237, 0.197, 0.03)
    caja(corteza, 0.573, 0.563, -0.045, 0.018, 0.197, 0.026)
    for (const s of [-1, 1]) {
      const z = -0.49 + s * 0.36
      cara(0x914a2d, [0.39 - 0.38 * s, 0.98, z], [0.39 + 0.38 * s, 0.98, z], [0.39, 1.375, z])
      const x = 0.39 + s * 0.46
      cara(
        0xab3822,
        [x, 0.898, -0.49 + s * 0.43],
        [x, 0.898, -0.49 - s * 0.43],
        [0.39, 1.39, -0.49 - s * 0.43],
        [0.39, 1.39, -0.49 + s * 0.43],
      )
      cara(corteza, [x, 0.839, -0.06], [x, 0.897, -0.06], [0.39, 1.389, -0.06], [0.39, 1.325, -0.06])
      for (let j = 0; j < 6; j++) {
        const a = -0.884 + j * 0.135
        cara(0xe16c3a, [x, 0.906, a], [x, 0.906, a + 0.015], [0.39, 1.399, a + 0.015], [0.39, 1.399, a])
      }
    }
    caja(corteza, 0.39, 1.38, -0.49, 0.04, 0.04, 0.89)
    caja(roca[1], 0.62, 1.099, -0.653, 0.133, 0.385, 0.137)
    caja(roca[0], 0.62, 1.465, -0.653, 0.183, 0.057, 0.189)
    vapor.push([0.62, 1.526, -0.653])
    for (let j = 0; j < 5; j++) caja(j % 2 ? 0xd49253 : cipres, 0.4, 0.3, -0.08 + j * 0.095, 0.95, 0.049, 0.09)
    for (const x of [-0.06, 0.86]) caja(corteza, x, 0, 0.256, 0.054, 0.598, 0.054)
    caja(corteza, 0.4, 0.572, 0.256, 0.975, 0.04, 0.041)
    for (let j = 0; j < 4; j++) caja(cipres, 0.941, 0.222 - j * 0.066, 0.224 + j * 0.107, 0.29, 0.081, 0.126)
  }

  if (modo === 0) {
    pozon(0.23, 0.48, 0.18, 0.82, 0.56)
    pozon(-0.54, -0.1, 0.398, 0.54, 0.444)
    pozon(0.28, -0.62, 0.57, 0.55, 0.403)
    columna(-0.53, -0.767, 1.4, 0.356)
    columna(-0.85, -0.646, 0.89, 0.257)
    columna(-0.22, -0.92, 0.72, 0.24)
    salto(-0.518, -0.627, 1.257, 0.398, 0.491, 0.18)
    salto(0.29, -0.334, 0.604, 0.18, 0.544, 0.219)
    salto(-0.395, 0.22, 0.421, 0.18, 0.359, 0.155)
    arbol(0.934, -0.46, 1.04)
    arbol(1.048, -0.207, 0.692)
  } else if (modo === 1) {
    pozon(-0.117, 0.553, 0.176, 0.826, 0.54)
    pozon(-0.603, -0.244, 0.436, 0.505, 0.438)
    columna(-0.784, -0.696, 0.785, 0.199)
    columna(-0.493, -0.782, 0.83, 0.246)
    arbol(-0.237, -0.955, 1.22)
    arbol(-0.95, -0.605, 0.83)
    salto(-0.54, 0.132, 0.463, 0.176, 0.358, 0.15)
    sauna()
  } else {
    pozon(-0.108, 0.516, 0.201, 0.866, 0.545)
    pozon(0.084, -0.224, 0.593, 0.71, 0.417)
    for (let j = 0; j < 5; j++) columna(-0.59 + 0.295 * j, -0.778, [1.125, 1.74, 1.522, 1.475, 1.216][j], 0.304)
    columna(-0.769, -0.351, 0.769, 0.317)
    columna(0.76, -0.33, 0.918, 0.251)
    arbol(0.955, -0.458, 1.38)
    arbol(-1.014, -0.071, 1.126)
    salto(0.064, -0.649, 1.426, 0.593, 0.494, 0.389)
    salto(-0.174, 0.081, 0.62, 0.201, 0.478, 0.294)
  }
  // El acceso y el desembarco quedan alineados con el sendero exterior.
  for (let i = 0; i < 4; i++) caja(i % 2 ? cipres : 0xde9c59, 0, 0.272 - i * 0.067, 0.965 + i * 0.108, 0.5, 0.067, 0.103)
  for (const s of [-1, 1]) {
    caja(corteza, 0.224 * s, 0, 0.968, 0.043, 0.448, 0.044)
    caja(corteza, 0.224 * s, 0, 1.236, 0.042, 0.268, 0.042)
    columna(0.693 * s, 0.853, 0.227, 0.167)
    columna(0.852 * s, 0.717, 0.284, 0.158)
    columna(0.929 * s, 0.526, 0.187, 0.121)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  g.userData.chimneys = vapor
  g.computeVertexNormals()
  return g
}

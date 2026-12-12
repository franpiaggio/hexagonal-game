import { BufferGeometry, Color, Float32BufferAttribute, IcosahedronGeometry } from 'three'
import { createRng } from '../../src/shared/random.ts'

type P = [number, number, number]
const hojas = new IcosahedronGeometry(1, 0).getAttribute('position')
const madera = 0x874429,
  miel = 0xc68943,
  crema = 0xffefbf
const cultivos = [
  [0x85b139, 0xff922d, 0x649943, 0xffce46],
  [0x58a064, 0xcf3b23, 0xaac74b, 0xff7d20],
  [0x8aaf45, 0x9e538a, 0x61a14d, 0xf6b128],
]

// El acceso de las tres construcciones coincide con el sendero del lado +Z.
// La variedad de cultivo no cambia la distribución que eligió el WFC.
export function chacra(modo: number, color: number): BufferGeometry {
  const xyz: number[] = [],
    rgb: number[] = []
  const pigmento = new Color()
  const rng = createRng(470 + modo)
  const tonos = cultivos[color]
  const vidrio = [0x6abcc5, 0x70cbb7, 0x80bad7][color]
  const chapa = [0xc43421, 0xae3025, 0xe04e27][color]
  function cara(c: number, a: P, b: P, d: P, e?: P, luz = 1) {
    pigmento.setHex(c).multiplyScalar(luz)
    for (const p of e ? [a, b, d, a, d, e] : [a, b, d]) {
      xyz.push(...p)
      rgb.push(pigmento.r, pigmento.g, pigmento.b)
    }
  }
  function caja(c: number, x: number, y: number, z: number, dx: number, dy: number, dz: number) {
    const l = x - dx / 2,
      r = x + dx / 2,
      f = z + dz / 2,
      b = z - dz / 2,
      h = y + dy / 2,
      t = y - dy / 2
    cara(c, [l, h, f], [r, h, f], [r, h, b], [l, h, b])
    cara(c, [l, t, f], [r, t, f], [r, h, f], [l, h, f])
    cara(c, [r, t, b], [l, t, b], [l, h, b], [r, h, b])
    cara(c, [l, t, b], [l, t, f], [l, h, f], [l, h, b])
    cara(c, [r, t, f], [r, t, b], [r, h, b], [r, h, f])
  }
  function grupo(c: number, x: number, y: number, z: number, r: number, h = r, d = r) {
    const p = (i: number): P => [x + hojas.getX(i) * r, y + hojas.getY(i) * h, z + hojas.getZ(i) * d]
    for (let i = 0; i < hojas.count; i += 3) cara(c, p(i), p(i + 1), p(i + 2))
  }
  // Una fruta usa sólo ocho caras, incluso en los árboles de la quinta.
  function fruto(c: number, x: number, y: number, z: number, r: number) {
    const borde: P[] = [
      [x + r, y, z],
      [x, y, z - r],
      [x - r, y, z],
      [x, y, z + r],
    ]
    for (let i = 0; i < 4; i++) {
      const a = borde[i],
        b = borde[(i + 1) % 4]
      cara(c, a, b, [x, y + r, z])
      cara(c, b, a, [x, y - r, z])
    }
  }
  function manzano(x: number, z: number, r: number) {
    const y = r * 1.82
    caja(madera, x, y * 0.5, z, 0.072, y, 0.071)
    grupo(0x4c842a, x, y * 0.91, z, r, 0.81 * r)
    grupo(0x80af32, x + 0.17 * r, y + 0.35 * r, z - 0.11 * r, r * 0.85, r * 0.84)
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4
      const h = 0.12 + i * 0.12
      const d = Math.sqrt(0.85 ** 2 - (h - 0.35) ** 2) * 0.89
      fruto(
        i % 3 === 0 ? 0xffae22 : [0xf43b1b, 0xdd2131, 0xff7323][color],
        x + (d * Math.sin(a) + 0.17) * r,
        y + h * r,
        z + (d * Math.cos(a) - 0.11) * r,
        0.215 * r,
      )
    }
  }
  const granero = modo === 0,
    vivero = modo === 1
  const alto = granero ? 0.72 : vivero ? 0.48 : 0.58
  const frente = -0.055,
    fondo = -0.91,
    prof = frente - fondo,
    medio = (fondo + frente) * 0.5
  const muro = vivero ? vidrio : granero ? 0xa02419 : 0xf5ce92
  const remate = granero || vivero ? crema : madera
  caja(0x947663, 0, 0.065, medio, 1.39, 0.13, prof + 0.025)
  caja(muro, 0, alto * 0.5 + 0.06, medio, 1.35, alto - 0.12, prof)
  // La cubierta quebrada permite reconocer el granero al mirar el Mapa
  // desde arriba. En el vivero se ven las costillas y los paños de vidrio.
  const perfil = granero
    ? [
        [0, 1.29],
        [0.51, 1.09],
        [0.75, 0.69],
      ]
    : vivero
      ? [
          [0, 0.93],
          [0.37, 0.85],
          [0.6, 0.68],
          [0.706, 0.47],
        ]
      : [
          [0, 1.12],
          [0.75, 0.53],
        ]
  for (const s of [-1, 1]) {
    for (let i = 1; i < perfil.length; i++) {
      const [x0, y0] = perfil[i - 1],
        [x1, y1] = perfil[i]
      const a = s * x0,
        b = s * x1
      for (const z of [frente, fondo]) {
        cara(muro, [0, alto - 0.055, z], [a, y0, z], [b, y1, z])
        if (i === perfil.length - 1) cara(muro, [0, alto - 0.055, z], [b, y1, z], [s * 0.675, alto - 0.055, z])
      }
      const panel = (c: number, z: number, l: number, subir: number, luz = 1) => {
        const p: P = [a, y0 + subir, z],
          q: P = [b, y1 + subir, z],
          r: P = [b, y1 + subir, z - l],
          t: P = [a, y0 + subir, z - l]
        if (s > 0) cara(c, p, q, r, t, luz)
        else cara(c, t, r, q, p, luz)
      }
      const lineas = vivero ? 5 : 8
      const paso = 1.02 / lineas
      for (let k = 0; k < lineas; k++) {
        panel(vivero ? vidrio : chapa, 0.03 - k * paso, paso, 0, vivero ? 0.87 + 0.7 * ((i + k) % 3) : 1 - 0.09 * (k % 2))
        panel(vivero ? crema : 0xf48145, 0.03 - k * paso, vivero ? 0.023 : 0.009, 0.005)
      }
      for (const z of [0.039, -0.963]) {
        panel(remate, z, 0.036, 0.009)
        cara(remate, [a, y0 + 0.01, z], [a, y0 - 0.045, z], [b, y1 - 0.045, z], [b, y1 + 0.01, z])
      }
      if (vivero) caja(crema, b, y1, medio, 0.023, 0.028, 1.01)
    }
    caja(remate, s * 0.679, alto, medio, 0.13, 0.05, 0.995)
    for (let j = 0; j <= 4; j++) {
      const z = frente - (j * prof) / 4
      caja(remate, s * 0.673, alto / 2 + 0.05, z, 0.032, alto - 0.06, 0.033)
      if (!vivero && j < 4) caja(0x365259, s * 0.678, alto * 0.56, z - 0.103, 0.021, 0.214, 0.133)
    }
    for (let j = 1; j <= 3; j++) caja(remate, s * j * 0.219, alto * 0.52, frente + 0.012, 0.027, alto - 0.012, 0.035)
    if (vivero) {
      caja(crema, s * 0.338, 0.509, frente + 0.01, 0.69, 0.025, 0.023)
      for (const [x, h] of [
        [0.22, 0.878],
        [0.448, 0.784],
      ]) {
        caja(crema, s * x, (h + 0.48) / 2, frente + 0.009, 0.024, h - 0.48, 0.022)
        cara(
          0xacecea,
          [s * (x + 0.015), 0.527, -0.052],
          [s * (x + 0.109), 0.527, -0.052],
          [s * (x + 0.181), h - 0.125, -0.052],
          [s * (x + 0.181), h - 0.038, -0.052],
        )
      }
    }
    if (!granero && !vivero) {
      caja(madera, s * 0.436, 0.335, -0.02, 0.266, 0.295, 0.046)
      caja(0xffbe53, s * 0.436, 0.335, 0.006, 0.199, 0.23, 0.012)
      caja(crema, s * 0.436, 0.335, 0.018, 0.019, 0.23, 0.015)
      for (const k of [-1, 1]) caja(0x2a7460, s * 0.436 + k * 0.155, 0.335, 0.017, 0.068, 0.257, 0.022)
    }
  }
  caja(remate, 0, perfil[0][1], medio, 0.052, 0.046, 1.028)
  if (granero) {
    caja(0x672a1c, 0, 0.342, -0.028, 0.703, 0.68, 0.049)
    for (const s of [-1, 1]) {
      const x = s * 0.153
      caja(chapa, x, 0.331, 0, 0.29, 0.558, 0.036)
      for (const t of [-1, 1]) {
        const d = t * 0.126
        cara(crema, [x - d, 0.065, 0.023], [x - d + 0.034, 0.065, 0.023], [x + d + 0.034, 0.59, 0.023], [x + d, 0.59, 0.023])
        caja(crema, x + t * 0.144, 0.33, 0.02, 0.027, 0.572, 0.022)
      }
    }
    caja(crema, 0, 0.629, 0.024, 0.673, 0.045, 0.043)
    caja(crema, 0, 0.92, -0.034, 0.294, 0.274, 0.039)
    caja(0x5b3827, 0, 0.92, -0.009, 0.23, 0.21, 0.028)
    caja(miel, 0, 0.87, 0.017, 0.194, 0.085, 0.082)
    // Pequeña ventilación de cumbrera con cuatro faldones.
    caja(crema, 0, 1.342, -0.57, 0.26, 0.26, 0.242)
    caja(0x443638, 0, 1.4, -0.57, 0.268, 0.066, 0.248)
    const esquinas: P[] = [
      [-0.19, 1.47, -0.38],
      [0.19, 1.47, -0.38],
      [0.19, 1.47, -0.76],
      [-0.19, 1.47, -0.76],
    ]
    for (let i = 0; i < 4; i++) cara(0x346157, esquinas[i], esquinas[(i + 1) % 4], [0, 1.645, -0.57])
  } else {
    caja(remate, 0, 0.267, -0.021, 0.341, 0.53, 0.058)
    caja(vivero ? 0x317677 : 0xa53b21, 0, 0.246, 0.018, 0.272, 0.486, 0.032)
    caja(vivero ? 0xc9f3dd : 0xffbe53, 0, 0.347, 0.037, 0.185, 0.167, 0.012)
    caja(remate, 0, 0.347, 0.049, 0.022, 0.17, 0.02)
    if (!vivero) {
      caja(0x957463, -0.423, 0.945, -0.639, 0.17, 0.571, 0.161)
      caja(0x574436, -0.423, 1.233, -0.639, 0.215, 0.067, 0.208)
    }
  }
  for (let i = 0; i < 9; i++) {
    const z = 0.14 + i * 0.144,
      w = 0.28 + rng() * 0.044
    caja(i % 2 === 0 ? 0xe8b676 : 0xd8a65f, 0, 0.009, z, w, 0.018, 0.143)
  }
  for (const s of [-1, 1]) {
    manzano(1.02 * s, -0.445, 0.235)
    if (modo === 2) {
      for (const z of [0.205, 0.72]) {
        manzano(0.52 * s, z, 0.275)
        manzano(0.97 * s, z - 0.122, 0.213)
      }
    } else {
      for (let j = 0; j < 4; j++) {
        const z = 0.176 + 0.2 * j,
          ancho = 0.93 - 0.044 * j
        const x = s * (0.21 + ancho * 0.5)
        caja(0x834827, x, 0.034, z, ancho, 0.065, 0.182)
        caja(0x5c301c, x, 0.067, z, ancho - 0.024, 0.013, 0.146)
        const n = 6 - (j > 1 ? 1 : 0),
          paso = (ancho - 0.038) / n
        for (let k = 0; k < n; k++) {
          const u = s * (0.22 + paso * (k + 0.52))
          const y = 0.121 + 0.032 * rng()
          grupo(tonos[(j + (s > 0 ? 2 : 0)) % 4], u, y, z, paso * 0.51, 0.054 + 0.064 * rng(), 0.083)
          if (j % 2 === 1) fruto(0xffd052, u - 0.025, y + 0.062, z + 0.039, 0.042)
        }
      }
    }
    // Cerco bajo con una abertura en el medio para el sendero.
    for (let j = 0; j < 4; j++) caja(madera, s * (0.205 + 0.22 * j), 0.105, 0.97, 0.045, 0.21, 0.045)
    for (const h of [0.063, 0.15]) caja(0xe1b16d, 0.54 * s, h, 0.985, 0.693, 0.036, 0.038)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  g.computeVertexNormals()
  if (modo === 2) g.userData.chimneys = [[-0.423, 1.27, -0.639]]
  return g
}

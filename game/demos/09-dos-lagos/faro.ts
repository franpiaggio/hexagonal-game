import { BufferGeometry, Color, Float32BufferAttribute } from 'three'

type Punto = [number, number, number]
const vuelta = 2 * Math.PI
const hierro = 0x243541,
  crema = 0xfff2ca,
  madera = 0x78472f,
  bronce = 0xe4a446,
  ventana = 0xffbe53
const piedras = [0x9a8c80, 0x82766d, 0xb6a58d, 0x7b746d, 0x998573]
const tintas = [0xe54020, 0xab472e, 0x136170]

// Torre y vivienda en una malla. El frente de la portada apunta al camino
// de la Celda (+Z local). Los paños de la linterna usan el ámbar de la escena.
export function faro(modo: number, color: number): BufferGeometry {
  const tinta = tintas[color] ?? tintas[0]
  const pos: number[] = [],
    rgb: number[] = [],
    pintura = new Color()
  const chimeneas: Punto[] = []
  function cara(t: number, a: Punto, b: Punto, c: Punto, d?: Punto) {
    pintura.setHex(t)
    for (const p of d ? [a, b, c, a, c, d] : [a, b, c]) {
      pos.push(...p)
      rgb.push(pintura.r, pintura.g, pintura.b)
    }
  }

  // Pares de aros con un paño por cara. El medio paso centra la primera
  // cara en la portada y mantiene alineados los marcos con cada ventana.
  function aro(x: number, z: number, r: number, y: number, n: number, i: number): Punto {
    const a = (vuelta * (i - 0.5)) / n
    return [x + Math.sin(a) * r, y, z + Math.cos(a) * r]
  }
  function tramo(t: number, x: number, z: number, y: number, h: number, r: number, s: number, n: number, tapa = false) {
    for (let i = 0; i < n; i++) {
      const a = aro(x, z, r, y, n, i),
        b = aro(x, z, r, y, n, i + 1),
        c = aro(x, z, s, h, n, i + 1),
        d = aro(x, z, s, h, n, i)
      cara(t, a, b, c, d)
      if (tapa) cara(t, d, c, [x, h, z])
    }
  }
  function caja(t: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const l = x - w / 2,
      r = x + w / 2,
      f = z + d / 2,
      b = z - d / 2,
      u = y + h
    cara(t, [l, y, f], [r, y, f], [r, u, f], [l, u, f])
    cara(t, [r, y, b], [l, y, b], [l, u, b], [r, u, b])
    cara(t, [l, y, b], [l, y, f], [l, u, f], [l, u, b])
    cara(t, [r, y, f], [r, y, b], [r, u, b], [r, u, f])
    cara(t, [l, u, f], [r, u, f], [r, u, b], [l, u, b])
  }

  function casa(x: number, z: number, w: number, d: number, h: number, galeria = false) {
    const f = z + d / 2,
      l = x - w / 2,
      r = x + w / 2
    const alto = h + 0.21
    caja(piedras[1], x, -0.015, z, w + 0.035, 0.145, d + 0.035)
    caja(crema, x, 0.13, z, w, h - 0.13, d)
    for (const s of [-1, 1]) {
      const frente = z + (s * d) / 2
      cara(crema, [l, h, frente], [r, h, frente], [x, alto, frente])
      const e = x + s * (w / 2 + 0.055)
      cara(
        tinta,
        [x, alto + 0.055, f + 0.06],
        [e, h - 0.012, f + 0.06],
        [e, h - 0.012, z - d / 2 - 0.06],
        [x, alto + 0.055, z - d / 2 - 0.06],
      )
      caja(madera, e, h - 0.046, z, 0.026, 0.036, d + 0.12)
      caja(madera, x + (s * w) / 2, 0.13, f, 0.038, h - 0.13, 0.033)
      for (const dz of [-0.19, 0.19]) {
        caja(hierro, x + (s * w) / 2, 0.245, z + dz, 0.022, 0.192, 0.146)
        caja(ventana, x + (s * w) / 2, 0.265, z + dz, 0.03, 0.146, 0.11)
        caja(madera, x + (s * w) / 2, 0.334, z + dz, 0.038, 0.017, 0.148)
      }
    }
    caja(hierro, x, alto + 0.043, z, 0.037, 0.027, d + 0.136)
    caja(madera, x, 0.112, f, 0.157, 0.302, 0.031)
    caja(tinta, x, 0.114, f + 0.018, 0.123, 0.264, 0.023)
    caja(ventana, x, 0.276, f + 0.032, 0.08, 0.069, 0.013)
    for (const s of [-1, 1]) {
      const vx = x + s * w * 0.306
      caja(hierro, vx, 0.251, f, 0.122, 0.15, 0.04)
      caja(ventana, vx, 0.271, f + 0.02, 0.085, 0.11, 0.01)
    }
    const cx = x - w * 0.246,
      cz = z - d * 0.22
    caja(0x944832, cx, h, cz, 0.104, 0.312, 0.102)
    caja(hierro, cx, h + 0.312, cz, 0.127, 0.038, 0.124)
    chimeneas.push([cx, h + 0.354, cz])
    if (galeria) {
      caja(madera, x, 0.047, f + 0.119, w + 0.05, 0.087, 0.257)
      for (const s of [-1, 0, 1]) caja(crema, x + s * w * 0.45, 0.13, f + 0.2, 0.044, 0.31, 0.044)
      cara(tinta, [l - 0.025, 0.44, f + 0.241], [r + 0.025, 0.44, f + 0.241], [r + 0.025, 0.55, f], [l - 0.025, 0.55, f])
      caja(tinta, x, 0.405, f + 0.24, w + 0.05, 0.035, 0.025)
    } else caja(piedras[2], x, 0, f + 0.051, 0.24, 0.11, 0.12)
  }

  const roca = modo === 2,
    estacion = modo === 1
  const x = estacion ? 0 : -0.234,
    z = estacion ? -0.285 : -0.156
  const lados = estacion ? 8 : 16
  const base = roca ? 0.54 : estacion ? 0.439 : 0.146
  const pie = roca ? 0.356 : estacion ? 0.507 : 0.495
  const cuello = roca ? 0.222 : estacion ? 0.335 : 0.307
  const alto = roca ? 2.415 : estacion ? 2.237 : 2.292
  // Las tres siluetas tienen un perfil distinto incluso vistas desde arriba.
  if (roca) {
    tramo(piedras[3], x, z, -0.035, 0.39, 0.785, 0.558, 10)
    tramo(piedras[2], x, z, 0.39, base, 0.558, 0.469, 10, true)
    for (let i = 1; i < 10; i++) {
      const [ax, , az] = aro(x, z, 0.622, 0, 10, i + 0.5)
      const h = 0.21 + ((i * 3) % 5) * 0.063
      tramo(piedras[i % 5], ax, az, -0.02, h, 0.221, 0.121, 5, true)
    }
    for (let i = 0; i < 7; i++) {
      const y = ((i + 1) * base) / 7,
        f = 0.956 - i * 0.105
      caja(piedras[i % 2], x, 0, f, 0.34, y, 0.11)
      caja(0xd5c6a1, x, y, f, 0.36, 0.012, 0.113)
      if (!(i % 2)) caja(madera, x - 0.169, y, f, 0.034, 0.202, 0.034)
    }
    cara(madera, [x - 0.186, 0.272, 1.006], [x - 0.151, 0.272, 1.006], [x - 0.151, 0.768, 0.289], [x - 0.186, 0.768, 0.289])
    casa(0.628, 0.035, 0.52, 0.736, 0.491)
  } else if (estacion) {
    tramo(piedras[1], x, z, -0.025, base, 0.657, 0.619, 8, true)
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 8; i++) {
        const r = 0.664 - 0.013 * j,
          bottom = j * 0.136,
          top = bottom + 0.123
        cara(
          piedras[(j + i * 3) % 5],
          aro(x, z, r, bottom, 8, i + 0.013),
          aro(x, z, r, bottom, 8, i + 0.987),
          aro(x, z, r - 0.009, top, 8, i + 0.987),
          aro(x, z, r - 0.009, top, 8, i + 0.013),
        )
      }
    casa(-0.115, 0.488, 0.89, 0.543, 0.568, true)
    casa(0.645, 0.067, 0.477, 0.822, 0.505)
  } else {
    tramo(piedras[3], x, z, -0.022, base, 0.587, 0.55, lados, true)
    casa(0.583, 0.105, 0.634, 0.891, 0.549)
    for (let i = 0; i < 4; i++) caja(piedras[(i + 1) % 5], x, 0.004, 0.542 + i * 0.148, 0.261, 0.037, 0.127)
  }

  // La puerta y las ventanas siguen el radio exacto de la torre cónica.
  const radio = (h: number) => pie + ((cuello - pie) * (h - base)) / (alto - base)
  const franjas = estacion ? [crema, tinta, crema] : roca ? [tinta, crema, tinta] : [tinta, crema, tinta, crema]
  for (const [i, t] of franjas.entries()) {
    const y = base + ((alto - base) * i) / franjas.length,
      h = base + ((alto - base) * (i + 1)) / franjas.length
    tramo(t, x, z, y, h, radio(y), radio(h), lados)
  }
  function panel(t: number, i: number, y: number, h: number, w: number, d: number) {
    const a = (vuelta * i) / lados
    const v = (u: number, b: number): Punto => {
      const r = radio(b) * Math.cos(Math.PI / lados) + d
      return [x + r * Math.sin(a) + u * Math.cos(a), b, z + r * Math.cos(a) - u * Math.sin(a)]
    }
    cara(t, v(-w / 2, y), v(w / 2, y), v(w / 2, y + h), v(-w / 2, y + h))
  }
  panel(hierro, 0, base, 0.39, 0.235, 0.004)
  panel(bronce, 0, base + 0.009, 0.351, 0.183, 0.009)
  panel(madera, 0, base + 0.01, 0.323, 0.155, 0.015)
  panel(ventana, 0, base + 0.198, 0.089, 0.111, 0.02)
  for (let i = 0; i < 3; i++) {
    const y = base + (alto - base) * (0.28 + i * 0.257)
    for (let j = 0; j < lados; j += lados / 4) {
      const k = i % 2 ? j : j + lados / 8
      panel(hierro, k, y, 0.189, 0.116, 0.006)
      panel(i === 1 ? ventana : 0x51828a, k, y + 0.02, 0.142, 0.073, 0.012)
      panel(bronce, k, y - 0.015, 0.023, 0.147, 0.014)
    }
  }
  // Ménsula, balcón y baranda de hierro con pasamanos de bronce.
  const balcon = cuello + 0.188
  tramo(hierro, x, z, alto - 0.051, alto + 0.076, cuello + 0.012, balcon, 12)
  tramo(bronce, x, z, alto + 0.076, alto + 0.108, balcon, balcon, 12, true)
  const y = alto + 0.108
  for (let i = 0; i < 12; i++) {
    const [bx, , bz] = aro(x, z, balcon - 0.023, y, 12, i)
    caja(hierro, bx, y, bz, 0.023, 0.177, 0.023)
  }
  tramo(hierro, x, z, y + 0.139, y + 0.174, balcon - 0.02, balcon - 0.02, 12)
  tramo(bronce, x, z, y + 0.173, y + 0.184, balcon - 0.013, balcon - 0.037, 12)

  const r = cuello * 0.94
  tramo(hierro, x, z, y, y + 0.119, r + 0.018, r + 0.018, 10, true)
  tramo(ventana, x, z, y + 0.119, y + 0.47, r, r, 10)
  for (let i = 0; i < 10; i++) {
    const [bx, , bz] = aro(x, z, r, y, 10, i)
    caja(hierro, bx, y + 0.116, bz, 0.033, 0.363, 0.033)
  }
  tramo(hierro, x, z, y + 0.47, y + 0.514, r + 0.076, r + 0.076, 10)
  tramo(tinta, x, z, y + 0.514, y + 0.729, r + 0.076, 0.046, 10, true)
  tramo(hierro, x, z, y + 0.729, y + 0.854, 0.032, 0.02, 7, true)
  tramo(bronce, x, z, y + 0.854, y + 0.913, 0.05, 0.021, 7, true)
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  g.computeVertexNormals()
  g.userData.chimneys = chimeneas
  return g
}

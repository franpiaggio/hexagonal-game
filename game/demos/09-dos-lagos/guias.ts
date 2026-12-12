import { key, type Axial } from '../../src/shared/hex.ts'
import type { Point } from '../06-valle/gestos.ts'
import { clamp, MAR, world, type Camara } from './camara.ts'
import { BASE } from './encargos.ts'

export type Guia = Point & {
  cell: Axial
  ancla: Point
  radio: number
  puntos: number
  central: boolean
  elegida: boolean
}

// Éstas son las coordenadas de los controles, en píxeles CSS. El render y
// el toque comparten exactamente la misma distribución, incluso al girar.
export function proyectarGuias(
  camara: Camara,
  celdas: readonly Axial[],
  valores: ReadonlyMap<string, number>,
  inicio: boolean,
  seleccion?: Axial,
) {
  const area = camara.area
  const escala = clamp(camara.focal / camara.distance / 22, 0.56, 1)
  const guias: Guia[] = []
  const limitar = (p: Guia) => {
    const margen = p.radio + 2
    p.x = clamp(p.x, area.left + margen, area.right - margen)
    p.y = clamp(p.y, area.top + margen, area.bottom - margen)
  }
  for (const cell of celdas) {
    const ancla = camara.project(world(cell, MAR))
    const { x, y } = ancla
    // La profundidad de los edificios no cambia qué Celdas son jugables.
    // Mantener completos los círculos que asoman por el borde de la vista.
    if (!ancla.visible || x < area.left - 18 || x > area.right + 18 || y < area.top - 18 || y > area.bottom + 18) continue
    const central = inicio && cell.q === 0 && cell.r === 0
    const puntos = valores.get(key(cell.q, cell.r)) ?? BASE
    const elegida = cell.q === seleccion?.q && cell.r === seleccion.r
    const radio = central ? 20 : puntos > BASE ? Math.max(12, 16 * escala) : Math.max(9, 12 * escala)
    const marca = { cell, ancla, x, y, radio, puntos, central, elegida }
    limitar(marca)
    guias.push(marca)
  }

  // En perspectiva varias filas pueden proyectarse a pocos píxeles.
  // Separar sólo los círculos que chocan, dejando las anclas en su lugar.
  // Aplicar los desplazamientos juntos evita que una fila densa empuje
  // un solo marcador hasta el otro extremo del Mapa.
  const pasos = guias.map(() => ({ x: 0, y: 0, n: 0 }))
  for (let paso = 0; paso < 48; paso++) {
    let cambio = false
    for (let i = 1; i < guias.length; i++) {
      const a = guias[i]
      for (let j = 0; j < i; j++) {
        const b = guias[j]
        const min = a.radio + b.radio + 5
        const dx = a.x - b.x,
          dy = a.y - b.y
        if (Math.abs(dx) >= min || Math.abs(dy) >= min) continue
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d >= min - 0.1) continue
        const mover = (min - d) * 0.56
        const mx = d ? (mover * dx) / d : mover
        const my = d ? (mover * dy) / d : 0
        pasos[i].x += mx
        pasos[i].y += my
        pasos[i].n++
        pasos[j].x -= mx
        pasos[j].y -= my
        pasos[j].n++
        cambio = true
      }
    }
    if (!cambio) break
    for (let i = 0; i < guias.length; i++) {
      const v = pasos[i]
      if (!v.n) continue
      const p = guias[i]
      const amortiguar = Math.max(1, Math.sqrt(v.n / 3))
      p.x += v.x / amortiguar
      p.y += v.y / amortiguar
      limitar(p)
      v.x = v.y = v.n = 0
    }
  }
  return guias
}

export function tocarGuia(guias: readonly Guia[], point: Point) {
  let mejor: Guia | undefined
  let distancia = 22 * 22
  for (const g of guias) {
    const d = (g.x - point.x) ** 2 + (g.y - point.y) ** 2
    if (d < distancia) {
      mejor = g
      distancia = d
    }
  }
  return mejor
}

// La etiqueta se coloca alrededor de la Celda sin desplazar los botones.
// En una hilera muy apretada buscamos también el primer espacio exterior.
export function ubicarEtiqueta(cam: Camara, guias: readonly Guia[], cell: Axial, ancho: number) {
  const { left, right, top, bottom } = cam.area
  const centro = cam.project(world(cell, MAR))
  const dx = clamp((1.95 * cam.focal) / cam.distance, 25, 157) + ancho / 2 + 9
  const dy = clamp((1.8 * Math.sin(cam.tilt) * cam.focal) / cam.distance + 17, 36, 134)
  const probar = (cx: number, cy: number) => {
    const x = clamp(cx, left + ancho / 2 + 4, right - ancho / 2 - 4)
    const y = clamp(cy, top + 19, bottom - 19)
    for (const guia of guias) {
      if (guia.cell.q === cell.q && guia.cell.r === cell.r) continue
      if (Math.abs(guia.y - y) < guia.radio + 19 && Math.abs(guia.x - x) < guia.radio + ancho / 2 + 4) return
    }
    return { x, y }
  }
  const { x, y } = centro
  const cerca = probar(x, y + dy) ?? probar(x + dx, y) ?? probar(x - dx, y) ?? probar(x, y - dy - 22)
  if (cerca) return cerca
  for (let offset = 36; offset < bottom - top + 36; offset += 36) {
    for (const col of [x, x + dx, x - dx, left, right]) {
      const libre = probar(col, y + offset) ?? probar(col, y - offset)
      if (libre) return libre
    }
  }
}

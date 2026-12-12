import { BufferAttribute, Mesh, type Group, type Object3D } from 'three'
import { clamp } from './camara.ts'

type Gesto = 'colocar' | 'apoyar' | 'confirmar' | 'brisa'
type Arbol = { inicio: number; fin: number; x: number; y: number; z: number }
type Bosque = { base: Float32Array; pos: BufferAttribute; arboles: Arbol[] }

const unidad = (x: number) => clamp(x, 0, 1)
const curva = (x: number) => x * x * (3 - 2 * x)

// Levantar el bloque completo con un pequeño giro. El pivote está en
// el centro del hexágono, independientemente de la posición del cursor.
export function levantar(obj: Group, ms: number, conecta = false) {
  const t = unidad(ms / 235)
  const resto = (1 - t) ** 3
  // Al prolongar una cordillera, apoyar el paso al ras del vecino.
  if (conecta) {
    obj.position.y = 0.52 * resto
    return t < 1
  }
  obj.position.y = 0.54 - 0.35 * resto + 0.065 * Math.sin(t * Math.PI)
  obj.rotation.z = 0.052 * resto
  obj.rotation.x = -0.065 * resto
  obj.scale.setScalar(0.958 - 0.12 * resto)
  return t < 1
}

// Recorrer sólo la Celda nueva. Los árboles tienen su propio eje local y
// una demora ligeramente distinta según su posición respecto del viento.
export class Asiento {
  private partes: { obj: Object3D; y: number }[] = []
  private bosque?: Bosque
  private inicio = 0
  private altura = 0
  private gesto: Gesto = 'colocar'

  brisa(suelo: Group, inicio: number) {
    if (this.partes.length) return
    this.iniciar([suelo], inicio, 'brisa')
    if (!this.bosque) this.terminar()
  }

  iniciar(partes: Object3D[], inicio: number, gesto: Gesto, altura = 0.54) {
    this.terminar()
    this.inicio = inicio
    this.altura = altura
    this.gesto = gesto
    this.partes = partes.map((obj) => ({ obj, y: obj.position.y }))
    for (const obj of partes)
      obj.traverse((o) => {
        if (!(o instanceof Mesh)) return
        const arboles: Arbol[] | undefined = o.geometry.userData.arboles
        if (!arboles?.length) return
        const pos = o.geometry.getAttribute('position')
        this.bosque = { arboles, pos, base: pos.array.slice() }
      })
  }

  terminar() {
    for (const { obj, y } of this.partes) obj.position.y = y
    if (this.bosque) {
      const { pos, base } = this.bosque
      pos.array.set(base)
      pos.needsUpdate = true
    }
    this.partes = []
    this.bosque = undefined
  }

  tick(ahora: number) {
    if (!this.partes.length) return false
    const ms = Math.max(0, ahora - this.inicio)
    if (ms >= (this.bosque ? 860 : 395)) {
      this.terminar()
      return true
    }
    const confirmar = this.gesto === 'confirmar'
    const t = unidad(ms / (confirmar ? 92 : 175))
    const rebote = Math.max(0, ms - (confirmar ? 92 : 175))
    const amortiguado = Math.exp(-rebote / 66)
    const h =
      this.gesto === 'brisa'
        ? 0
        : confirmar
          ? -0.112 * curva(t) * Math.cos(rebote * 0.038) * amortiguado
          : this.altura * (1 - t * t) + 0.086 * Math.sin(rebote * 0.036) * amortiguado
    for (const { obj, y } of this.partes) obj.position.y = y + h
    if (this.bosque) {
      const { pos, base, arboles } = this.bosque
      for (const { inicio, fin, x, y, z } of arboles) {
        const local = Math.max(0, ms - 44 * (x + 1.9) - 24 * (z + 1.9))
        const u = unidad(local / 375)
        const tam = this.gesto !== 'colocar' ? 1 : 0.45 + 0.55 * curva(u) + 0.13 * Math.sin(u * Math.PI) ** 2
        const t = unidad(local / 610)
        const giro =
          this.gesto === 'brisa'
            ? 0.058 * Math.sin(2 * Math.PI * t) * Math.sin(Math.PI * t)
            : (confirmar ? 0.105 : 0.071) * Math.sin(3 * Math.PI * t) * (1 - t) ** 2 * 2.1
        const co = Math.cos(giro) * tam,
          si = Math.sin(giro) * tam
        for (let j = inicio * 3; j < fin * 3; j += 3) {
          const dx = base[j] - x,
            dy = base[j + 1] - y
          pos.array[j] = x + co * dx - si * dy
          pos.array[j + 1] = y + si * dx + co * dy
          pos.array[j + 2] = z + tam * (base[j + 2] - z)
        }
      }
      pos.needsUpdate = true
    }
    return true
  }
}

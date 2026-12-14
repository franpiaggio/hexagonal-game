import { neighbor } from '../../src/shared/hex.ts'
import { variante } from '../../src/shared/variante.ts'
import { Wave } from '../../src/shared/wfc.ts'
import type { Board } from '../05-juego/rules.ts'
import { alturas } from '../08-bahia/isla.ts'
import type { Edificio } from './barrios.ts'
import { rumbo } from './mixtas.ts'
import { patronDe, salidasDe } from './conexiones.ts'
import { tipoDe, type Pieza } from './partida.ts'

// Las primeras cinco siluetas reinterpretan docs/07-casas-exportables.md.
// El volumen, el anexo y la terminación son decisiones independientes.
const tipos = ['cabana', 'chalet', 'piedra', 'ele', 'galeria', 'alpina', 'ventanal', 'almacen', 'capilla'] as const
const anexos = ['porche', 'balcon', 'lucarna', 'postigos', 'toldo', 'atrio'] as const
type Tipo = (typeof tipos)[number]
type Anexo = (typeof anexos)[number]
export type Vivienda = { tipo: Tipo; anexo: Anexo; pintura: number; vista?: number }

export const sectorLocal = (e: Edificio) => e.sectorLocal ?? e.sector

const nombres: Record<Tipo, string> = {
  cabana: 'Cabaña',
  chalet: 'Chalet',
  piedra: 'Casa de piedra',
  ele: 'Casa en L',
  galeria: 'Casa galería',
  alpina: 'Alpina',
  ventanal: 'Casa de costa',
  almacen: 'Almacén',
  capilla: 'Capilla',
}
const admite: Record<Tipo, Anexo[]> = {
  cabana: ['porche', 'postigos'],
  chalet: ['balcon', 'lucarna'],
  piedra: ['porche', 'postigos', 'lucarna'],
  ele: ['porche', 'postigos'],
  galeria: ['balcon', 'lucarna', 'postigos'],
  alpina: ['balcon', 'lucarna'],
  ventanal: ['balcon', 'postigos'],
  almacen: ['toldo'],
  capilla: ['atrio'],
}
export function nombreVivienda(e: Edificio) {
  if (e.vivienda) return nombres[e.vivienda.tipo]
  if (e.barrio?.tipo === 'mercado') return 'Mercado'
  if (e.barrio?.tipo === 'refugio') return 'Refugio'
  return e.barrio?.tipo === 'hosteria' ? 'Hostería' : 'Casa'
}

export function nombreBarrio(casas: Edificio[]) {
  if (casas.length === 1) return nombreVivienda(casas[0])
  if (casas.some((e) => e.ala?.modo === 'mirador')) return 'Mirador'
  if (casas.some((e) => e.ala)) return 'Casas en calle'
  if (casas.some((e) => e.vivienda?.tipo === 'almacen')) return 'Con almacén'
  if (casas.some((e) => e.vivienda?.tipo === 'ventanal')) return 'Casas de costa'
  return casas.length + ' casas'
}

// El lado elegido toca dos solares. Si una medianera ya comprometió
// uno de los dos, el ventanal y el deck pueden ocupar el otro.
function conVista(solares: Edificio[], lado: number) {
  if (lado < 0) return
  const a = solares.find((e) => e.sector === lado)
  const b = solares.find((e) => e.sector === (lado + 5) % 6)
  return a && !a.ala ? a : b && !b.ala ? b : (a ?? b)
}

// El acceso se conserva aun si el dado elige una casa solitaria. Las
// ampliaciones explícitas de partidas previas mantienen su propio solar.
export function lotesActivos(board: Board, solares: Edificio[]) {
  const cell = solares[0].cell
  const p = board.get(cell)!
  const def = p.def
  const pedidos = alturas(board, cell)
  solares.sort((a, b) => sectorLocal(a) - sectorLocal(b))
  const cantidad = 1 + ((((def.id + variante(def)) % 3) + 3) % 3)
  const unido = solares.some((e) => e.ala)
  if (patronDe(p) !== undefined) {
    // La calle atraviesa el centro. Reservar el lote más alejado de
    // cada calzada deja despejado el encuentro, también en la miniatura.
    const bocas = salidasDe(p)
    const distancia = (e: Edificio) => Math.min(3, ...bocas.map((i) => Math.abs(((e.sector - i + 9) % 6) - 2.5)))
    const preferidos = [...solares].sort((a, b) => distancia(b) - distancia(a))
    const primero = preferidos[0].sector
    const opuesto = preferidos.find((e) => e.sector === (primero + 3) % 6)
    const ocupados = new Set([preferidos[0], ...(cantidad > 1 && opuesto ? [opuesto] : [])])
    for (const e of preferidos) if (ocupados.size < cantidad) ocupados.add(e)
    return solares.filter((e) => e.ala || pedidos[e.sector] || ocupados.has(e))
  }
  const vista = conVista(solares, rumbo(p))
  if (vista) {
    // La plaza planta árboles y lupinos en los solares que quedan libres.
    // Si hay una segunda casa queda al fondo, lejos de la costa.
    const fondo = !unido && cantidad > 1 ? (vista.sector + 3) % 6 : -1
    return solares.filter((e) => e === vista || e.sector === fondo || e.ala || pedidos[e.sector])
  }
  if (unido) return solares
  return solares.filter((e, i) => i < cantidad || pedidos[e.sector])
}

const entorno: Partial<Record<Pieza, Tipo>> = {
  lago: 'ventanal',
  linde: 'ventanal',
  faro: 'ventanal',
  bosque: 'cabana',
  monte: 'alpina',
  termas: 'piedra',
  soto: 'almacen',
  mercado: 'almacen',
  chacra: 'ele',
}

// Cada paisaje reclama el solar disponible que mejor lo ve. Ninguna
// fachada libre compite con un ala ya comprometida en una medianera.
function destinos(board: Board, solares: Edificio[], giro: number, vista?: Edificio) {
  const lado = Array.from({ length: 6 }, (_, k) => {
    const tipo = tipoDe(board.get(neighbor(solares[0].cell, k))?.def)
    return tipo && entorno[tipo]
  })
  const opciones = lado.flatMap((tipo, i) =>
    !tipo
      ? []
      : solares.flatMap((e) => {
          if (e.ala && (tipo === 'alpina' || tipo === 'ele')) return []
          const distancia = Math.abs(((e.sector - i + 9) % 6) - 2.5)
          return [{ tipo, distancia, e }]
        }),
  )
  const elegidos = new Map<Edificio, Tipo>()
  const usados = new Set<Tipo>()
  if (vista) {
    const tipo = lado[giro] === 'ventanal' ? 'ventanal' : 'cabana'
    elegidos.set(vista, tipo)
    usados.add(tipo)
  }
  for (const { tipo, e } of opciones.sort((a, b) => a.distancia - b.distancia || Number(!!a.e.ala) - Number(!!b.e.ala))) {
    if (usados.has(tipo) || elegidos.has(e)) continue
    usados.add(tipo)
    elegidos.set(e, tipo)
  }
  return elegidos
}

export function proyectarViviendas(board: Board, solares: Edificio[], seed: number) {
  const ola = new Wave()
  const pedidos = alturas(board, solares[0].cell)
  const pieza = board.get(solares[0].cell)!
  const giro = patronDe(pieza) === undefined ? rumbo(pieza) : -1
  const vista = conVista(solares, giro)
  const fijos = destinos(board, solares, giro, vista)
  // La edición de pisos no vuelve a sortear el volumen o los colores.
  const nodos = solares.map((e) => {
    const unido = !!e.ala
    const deseado = fijos.get(e)
    const pesos = [
      5,
      4,
      4,
      unido ? 0 : 5,
      4,
      unido ? 0 : 2,
      0,
      unido ? 3 : 0,
      !unido && solares.length > 1 && ((seed ^ sectorLocal(e)) & 3) === 0 ? 4 : 0,
    ]
    const casa = ola.add(deseado ? tipos.map((v) => Number(v === deseado)) : pesos)
    const anexo = ola.add([3, 3, 3, 3, 2, 1])
    const pintura = ola.add([0, 1, 2, 3, 4].map((i) => (i === e.casa.paleta ? 6 : 2)))
    ola.link(casa, anexo, (v, a) => admite[tipos[v]].includes(anexos[a]))
    ola.link(casa, pintura, (v, p) => {
      if (tipos[v] === 'cabana') return p !== 3
      if (tipos[v] === 'capilla') return p === 3
      if (tipos[v] === 'ventanal') return p !== 2
      return true
    })
    return { e, casa, anexo, pintura }
  })
  for (const [i, a] of nodos.entries())
    for (const b of nodos.slice(i + 1)) {
      const distancia = Math.abs(a.e.sector - b.e.sector)
      const cerca = distancia === 1 || distancia === 5
      ola.link(
        a.casa,
        b.casa,
        (u, v) => u !== v || (!cerca && tipos[u] !== 'almacen' && tipos[u] !== 'capilla' && tipos[u] !== 'alpina'),
      )
      if (!cerca) continue
      ola.link(a.pintura, b.pintura, (u, v) => u !== v)
      ola.link(a.anexo, b.anexo, (u, v) => u !== v || anexos[u] === 'postigos')
    }
  const sol = ola.solve(seed ^ 0x31b759)
  if (!sol) throw new Error('No hay viviendas compatibles con los retiros de la calle')
  for (const { e, casa, anexo, pintura } of nodos) {
    const tipo = tipos[sol[casa]]
    if (!e.ala && !pedidos[e.sector]) {
      if (e === vista) e.pisos = 1
      else if (tipo === 'chalet') e.pisos = Math.max(2, e.pisos)
      if (tipo === 'alpina' || tipo === 'cabana' || tipo === 'capilla') e.pisos = 1
    }
    const extra = anexos[sol[anexo]]
    e.vivienda = { tipo, anexo: extra, pintura: sol[pintura] }
    if (vista === e) {
      e.vivienda.vista = giro
      // El frente de calle conserva su paso compartido. En el solar
      // libre giramos el paño vidriado hacia la normal del borde.
      if (!e.ala) e.casa.angle = (giro * Math.PI) / 3 - Math.PI / 2
      e.clave += '/vista/' + giro
    }
    e.clave += '/' + [tipo, extra, sol[pintura], e.pisos].join('/')
  }
}

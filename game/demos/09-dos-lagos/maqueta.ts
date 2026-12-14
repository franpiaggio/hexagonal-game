import { dirOf, APOTHEM, fieldOf } from '../05-juego/terrain.ts'
import { patronDe, uneCamino, salidasDe } from './conexiones.ts'
import { humedal } from './humedales.ts'
import { caminoCerro } from './pasos.ts'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { rumbo, cauces } from './mixtas.ts'
import { arroyo } from './arroyos.ts'
import { firmaBosque } from './flora.ts'
import { Group, Mesh, Vector3, type Material } from 'three'
import type { Axial } from '../../src/shared/hex.ts'
import { variante } from '../../src/shared/variante.ts'
import type { Board } from '../05-juego/rules.ts'
import { Landscape, type Art } from '../06-valle/paisaje.ts'
import { patio } from '../08-bahia/plaza.ts'
import { accesos, calle } from './calles.ts'
import { terreno } from '../08-bahia/terreno.ts'
import { resolver, type Edificio } from './barrios.ts'
import { arboleda, jardinAndino } from './arboleda.ts'
import { cerrarPaso, cordillera } from './cordillera.ts'
import { clamp, world } from './camara.ts'
import { agua } from './agua.ts'
import { muelle } from './muelle.ts'
import { civico } from './civico.ts'
import { lanin } from './lanin.ts'
import { modeloCasa } from './obras.ts'
import { construirParaje, resolverParajes, type Plano } from './parajes.ts'
import { amarres, celda, esBarrio, esSitio, id, tipoDe, vecinas, type Pieza, type Zona } from './partida.ts'

export function sinLagos(board: Board) {
  // La superficie de cada lago tiene su propia malla. Filtrar el agua
  // evita que se mezcle el Terreno de la 05 a través de la orilla.
  const tierra = board.clone()
  for (const [k, p] of board.cells) if (p.def.kind === 'lago') tierra.cells.delete(k)
  return tierra
}

export function arteDelMapa(board: Board, zona: Zona, casas: Edificio[]): Art {
  const art = terreno(board)
  const lotes = new Map<string, number[]>()
  for (const { cell, sector } of casas) {
    const k = id(cell)
    if (!lotes.has(k)) lotes.set(k, [])
    lotes.get(k)!.push(sector)
  }
  return {
    ...art,
    key: zona,
    field: fieldOf,
    // sinLagos conserva la geometría de tierra. La vegetación, las calles
    // y el relieve sí dependen de la costa y de los solares habitados.
    keyAt(p) {
      const entorno = vecinas(p.cell).map((v) => {
        const q = board.get(v)
        if (!q) return '-'
        const d = q.def
        return [tipoDe(d), patronDe(q), rumbo(q), variante(d)].join(':')
      })
      return [
        tipoDe(p.def),
        rumbo(p),
        patronDe(p),
        cauces(p, board).join('.'),
        firmaBosque(p, board),
        lotes.get(id(p.cell))?.join('.'),
        ...entorno,
      ].join('|')
    },
    ground(g, f) {
      const pieza = board.get(celda(f.cx, f.cz))
      if (pieza?.def.kind === 'monte') return cordillera(g, pieza, board)
      art.ground(g, f)
      // Bajar el último tramo de los accesos a la misma cota del paso de montaña.
      if (pieza && (pieza.def.center === 'pueblo' || pieza.def.kind === 'soto' || pieza.def.kind === 'linde')) {
        const pos = g.getAttribute('position')
        const accesos = salidasDe(pieza)
        for (const [k, c] of vecinas(pieza.cell).entries()) {
          const v = board.get(c)
          if (!v || v.def.kind !== 'monte' || (!accesos.includes(k) && !uneCamino(pieza, v, k))) continue
          g.userData.calle = true
          const [dx, dz] = dirOf(k)
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i) - f.cx,
              z = pos.getZ(i) - f.cz
            const u = Math.abs(z * dx - x * dz),
              a = APOTHEM - x * dx - z * dz
            const t = clamp((u - 0.278) / 0.55, 0, 1)
            const peso = (1 - t * t * (3 - 2 * t)) * clamp((0.98 - a) / 0.68, 0, 1)
            pos.setY(i, pos.getY(i) * (1 - peso))
          }
          g.computeVertexNormals()
        }
      }
      // El patio del edificio histórico queda a una sola cota.
      const def = pieza?.def
      if (def && (esSitio(tipoDe(def)) || def.kind === 'linde' || (def.kind === 'soto' && variante(def) > 0))) {
        const pos = g.getAttribute('position')
        for (let i = 0; i < pos.count; i++) {
          const radial = Math.max(
            Math.abs(pos.getX(i) - f.cx),
            Math.abs(pos.getX(i) - f.cx) * 0.5 + Math.abs(pos.getZ(i) - f.cz) * 0.8660254,
          )
          const t = clamp((radial - 1.5) * 4.31, 0, 1)
          pos.setY(i, pos.getY(i) * t)
        }
        g.computeVertexNormals()
      }
    },
    town(p, f, vecinas, nivel) {
      if (p.def.kind === 'linde' || p.def.kind === 'soto') return accesos(p, board)
      if (p.def.center !== 'pueblo') return art.town(p, f, vecinas, nivel)
      return calle(p, f, vecinas, lotes.get(id(p.cell)) ?? [], jardinAndino(p, f, zona), board)
    },
    flora(p, f, vecinas, g, town) {
      if (tipoDe(p.def) === 'turbal' || tipoDe(p.def) === 'pradera') return humedal(p, f, board, zona, g)
      if (esSitio(tipoDe(p.def)) || p.def.kind === 'linde' || (p.def.kind === 'soto' && variante(p.def))) return null
      if (p.def.kind === 'soto') {
        if (!p.rot) return patio(f, vecinas, jardinAndino(p, f, zona))
        // La glorieta entera cabe en la zona central sin mezcla de relieve.
        // Tomar las alturas en su marco local evita girar el suelo dos veces.
        const base = { ...f, cx: 0, cz: 0, rot: 0 }
        const g = patio(base, [base], jardinAndino(p, base, zona))
        const angulo = (p.rot * Math.PI) / 3
        g.rotateY(angulo).translate(f.cx, 0, f.cz)
        const eje = new Vector3(0, 1, 0)
        for (const pie of g.userData.arboles) {
          const v = new Vector3(pie.x, pie.y, pie.z).applyAxisAngle(eje, angulo)
          pie.x = v.x
          pie.z = v.z
        }
        return g
      }
      if (p.def.kind === 'monte' || p.def.kind === 'bosque') {
        const bosque = arboleda(p, f, vecinas, g, zona, board)
        const agua = p.def.kind === 'monte' ? caminoCerro(g) : arroyo(p, board, g)
        if (!agua) return bosque
        const mezcla = mergeGeometries([bosque, agua])!
        mezcla.userData = bosque.userData
        bosque.dispose()
        agua.dispose()
        return mezcla
      }
      return art.flora(p, f, vecinas, g, town)
    },
  }
}

export function pintarCorte(g: Group) {
  const geo = (g.children[1] as Mesh).geometry
  if (!geo.userData.ribera) {
    geo.userData.ribera = true
    cerrarPaso((g.children[0] as Mesh).geometry, geo)
    const pos = geo.getAttribute('position'),
      col = geo.getAttribute('color')
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i),
        d = clamp(-y / 0.38, 0, 1)
      if (y < -0.85) pos.setY(i, -0.85)
      col.setXYZ(i, col.getX(i) * (0.87 - 0.34 * d), col.getY(i) * 0.95 + 0.028 * d, col.getZ(i) + 0.056 * d)
    }
    geo.computeBoundingSphere()
  }
}

export function detalle(board: Board, cell: Axial, tipo: Pieza, zona: Zona, n: number, lado: number, plano?: Plano) {
  if (plano) return construirParaje(plano)
  if (tipo === 'lago') return agua(board, cell)
  const rot = board.get(cell)!.rot
  if (tipo === 'linde') return muelle(zona, lado, rot)
  if (tipo === 'soto' && n > 0) {
    const g = n === 1 ? civico() : lanin()
    if (rot) {
      const angulo = (rot * Math.PI) / 3
      g.rotateY(angulo)
      const eje = new Vector3(0, 1, 0)
      if (g.userData.chimneys) {
        g.userData.chimneys = g.userData.chimneys.map((p: number[]) => new Vector3().fromArray(p).applyAxisAngle(eje, angulo).toArray())
      }
    }
    return g
  }
  return null
}

// Resolver la Celda con sus vecinos y la misma Semilla que la colocación.
// Esta malla cuelga de la escena sin entrar en el Mapa ni en sus rayos.
export function maqueta(board: Board, cell: Axial, zona: Zona, material: Material, edificios?: Edificio[]) {
  const p = board.get(cell)!
  const tipo = tipoDe(p.def)!
  const casas = esBarrio(tipo) ? (edificios ?? resolver(board)) : []
  const centro = world(cell)
  const grupo = new Group()
  grupo.position.copy(centro)
  if (tipo !== 'lago') {
    const suelo = new Landscape()
    suelo.art = arteDelMapa(board, zona, casas)
    const tierra = suelo.preview(p, sinLagos(board))
    tierra.position.set(0, 0, 0)
    pintarCorte(tierra)
    grupo.add(tierra)
  }
  const k = id(cell)
  const lado = tipo === 'linde' ? (amarres(board).get(k) ?? -1) : -1
  const plano = esSitio(tipo) ? resolverParajes(board).get(k) : undefined
  const g = detalle(board, cell, tipo, zona, variante(p.def), lado, plano)
  if (g) {
    const m = new Mesh(g, material)
    m.userData.agua = tipo === 'lago' || tipo === 'termas'
    grupo.add(m)
  }
  for (const casa of casas) {
    if (id(casa.cell) !== k) continue
    const mesh = new Mesh(modeloCasa(casa), material)
    mesh.position.sub(centro)
    mesh.userData.casa = casa
    grupo.add(mesh)
  }
  grupo.traverse((o) => {
    if (o instanceof Mesh) o.castShadow = o.receiveShadow = true
  })
  return grupo
}

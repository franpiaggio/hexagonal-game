import {uneCamino} from '../demos/09-dos-lagos/conexiones.ts'
// Node 24 · node scripts/lagos-entornos.mjs urbano 3 --geometria
// Cada cuarta Semilla ejercita Clásico. Las demás usan Travesía.
import assert from 'node:assert/strict'
import { createRng } from '../src/shared/random.ts'
import { neighbor } from '../src/shared/hex.ts'
import { variante } from '../src/shared/variante.ts'
import { Partida, cantidadDisenos, id, tipoDe, esBarrio, esSitio, amarres } from '../demos/09-dos-lagos/partida.ts'
import { planCalles } from '../demos/09-dos-lagos/calles.ts'
import { resolverLago } from '../demos/09-dos-lagos/cuenca.ts'
import { relieve } from '../demos/09-dos-lagos/alturas.ts'
import { rodales } from '../demos/09-dos-lagos/flora.ts'
import { resolver } from '../demos/09-dos-lagos/barrios.ts'
import { resolverParajes } from '../demos/09-dos-lagos/parajes.ts'
import { describir, union } from '../demos/09-dos-lagos/entorno.ts'
import { alturas } from '../demos/08-bahia/isla.ts'
import { Landscape, release } from '../demos/06-valle/paisaje.ts'
import { arteDelMapa, sinLagos, pintarCorte } from '../demos/09-dos-lagos/maqueta.ts'
import { modeloCasa } from '../demos/09-dos-lagos/obras.ts'
import { agua } from '../demos/09-dos-lagos/agua.ts'
const stats = { celdas: 0, casas: 0, lagos: 0, arboles: 0, vertices: 0 }
const props = new Set()
function validar(g) {
  if (!g) throw Error('Geometría no resuelta')
  const count = g.attributes.position.count
  stats.vertices += count
  for (const atributo of ['position', 'color', 'normal']) {
    const a = g.attributes[atributo]
    if (!a) continue
    assert.equal(a.count, count)
    for (let i = 0; i < a.array.length; i++) if (!Number.isFinite(a.array[i])) throw Error('Dato no finito en ' + atributo)
  }
  for (const a of g.userData.arboles ?? []) {
    stats.arboles++
    assert.ok(a.inicio >= 0 && a.inicio < a.fin && a.fin <= count)
  }
  for (const r of g.userData.rodales ?? []) props.add(r.especie)
}
// Contrastar la malla incremental contra una reconstrucción en frío al
// finalizar. Se comparan todos los atributos de superficie por separado.
function medir(land, board, casas, final = false) {
  const zona = 'bariloche',
    tierra = sinLagos(board)
  land.art = arteDelMapa(board, zona, casas)
  land.sync(tierra)
  if (!final) return
  for (const p of tierra.cells.values()) {
    const prev = land.preview(p, tierra),
      real = land.at(p.cell)
    pintarCorte(prev)
    pintarCorte(real)
    assert.equal(prev.children.length, real.children.length)
    for (const [i, o] of prev.children.entries()) {
      validar(o.geometry)
      for (const k of ['position', 'normal', 'color']) {
        const a = o.geometry.attributes[k],
          b = real.children[i].geometry.attributes[k]
        if (!a) continue
        assert.ok(
          Buffer.from(a.array.buffer, a.array.byteOffset, a.array.byteLength).equals(
            Buffer.from(b.array.buffer, b.array.byteOffset, b.array.byteLength),
          ),
          [k, p.def.kind, id(p.cell)].join(' '),
        )
      }
    }
    stats.celdas++
    release(prev)
  }
  for (const c of casas) {
    const g = modeloCasa(c)
    validar(g)
    g.dispose()
    stats.casas++
  }
  for (const p of board.cells.values())
    if (p.def.kind === 'lago') {
      const g = agua(board, p.cell)
      validar(g)
      g.dispose()
      stats.lagos++
    }
  release(land.group)
}
const perfil = process.argv[2] ?? 'mixto',
  n = Number(process.argv[3] ?? 3)
assert.ok(['urbano', 'mixto', 'paisaje', 'montana'].includes(perfil))
assert.ok(Number.isSafeInteger(n) && n > 0)
const geometria = process.argv.includes('--geometria')
// Tres posiciones de muestreo por lado y una en el centro. Permiten
// comparar rodales contiguos sin construir la geometría en cada validación.
const pies = Array.from({ length: 6 }, (_, i) =>
  [0, 1, 2].map((j) => ({
    x: (1.04 + j * 0.27) * Math.cos((i * Math.PI) / 3),
    z: -(1.04 + j * 0.27) * Math.sin((i * Math.PI) / 3),
    r: [0.35, 0.25, 0.17][j],
    y: j === 2 ? 0.55 : 0.2,
  })),
).flat()
pies.push({ x: 0, z: 0, r: 0.35, y: 0.1 })
let tests = {
  perfil,
  n,
  turnos: 0,
  validaciones: 0,
  casas: 0,
  alturas: 0,
  dados: 0,
  maxBarrios: 0,
  maxLagos: 0,
  maxEdificios: 0,
  paresCalle: 0,
  paresLago: 0,
  paresMonte: 0,
  paresBosque: 0,
}
const tiposEdif = new Set(),
  especies = new Set(),
  fichas = new Set()
// Revisar en ambos sentidos cada costura del Mapa sin repetir aristas.
function audit(b) {
  tests.validaciones++
  const casas = resolver(b),
    sitios = resolverParajes(b),
    barrios = new Map(),
    esquinas = new Map()
  tests.casas += casas.length
  tests.maxEdificios = Math.max(tests.maxEdificios, casas.length)
  tests.maxBarrios = Math.max(tests.maxBarrios, b.villages.size)
  for (const e of casas) {
    if (e.vivienda) tiposEdif.add(e.vivienda.tipo)
    assert.ok(e.pisos >= 1 && e.pisos <= 4)
    let pedido = alturas(b, e.cell)[e.sector]
    if (pedido) assert.equal(e.pisos, pedido)
    let k = id(e.cell),
      list = barrios.get(k) ?? new Map()
    assert.ok(!list.has(e.sector))
    list.set(e.sector, e)
    barrios.set(k, list)
    if (e.ala) {
      if (esquinas.has(e.esquina)) assert.deepEqual(esquinas.get(e.esquina), [e.ala.modo, e.pisos, e.ala.techo])
      esquinas.set(e.esquina, [e.ala.modo, e.pisos, e.ala.techo])
    }
  }
  const calles = new Map(),
    lagos = new Map(),
    cerros = new Map(),
    bosques = new Map()
  for (const [k, p] of b.cells) {
    const t = tipoDe(p.def)
    fichas.add(t)
    assert.ok(describir(p, b, casas))
    const nombre = union(p, b)
    if (esBarrio(t)) {
      const list = barrios.get(k)
      assert.ok(list)
      for (const [i, h] of alturas(b, p.cell).entries()) if (h) assert.equal(list.get(i)?.pisos, h)
    }
    if (esBarrio(t) || ['linde', 'soto'].includes(t)) {
      const plan = planCalles(p, b)
      calles.set(k, plan)
      if (esBarrio(t)) assert.equal(!!nombre, plan.salidas.some(Boolean))
    }
    if (t === 'lago') {
      const plan = resolverLago(b, p.cell)
      lagos.set(k, plan)
      assert.equal(!!nombre, plan.pasos.some(Boolean))
      if (plan.puerto) assert.equal(plan.centro, 'agua')
    }
    if (t === 'monte') {
      const cerro = relieve(p, b)
      cerros.set(k, cerro)
      if (variante(p.def) >= 6) assert.equal(cerro.nivel, Math.floor(variante(p.def) / 6))
      assert.equal(!!nombre, cerro.pasos.length > 0)
    }
    if (t === 'bosque' || t === 'monte') {
      const rodal = rodales(p, pies, b)
      if (t === 'bosque') bosques.set(k, rodal)
      for (const arbol of rodal) especies.add(arbol.especie)
    }
    if (esSitio(t)) assert.ok(sitios.has(k))
  }
  tests.maxLagos = Math.max(tests.maxLagos, lagos.size)
  for (const [k, lado] of amarres(b)) {
    assert.ok(lado >= 0)
    assert.equal(lagos.get(id(neighbor(b.cells.get(k).cell, lado)))?.centro, 'agua')
  }
  for (const [k, p] of b.cells)
    for (let d = 0; d < 3; d++) {
      const q = b.get(neighbor(p.cell, d))
      if (!q) continue
      const l = id(q.cell)
      if (calles.has(k) && calles.has(l)) {
        const a = calles.get(k).salidas[d],
          c = calles.get(l).salidas[d + 3]
        assert.equal(a?.piso, c?.piso)
        assert.equal(a?.ancho, c?.ancho)
        if (uneCamino(p,q,d)) {
          assert.ok(a)
          tests.paresCalle++
        }
      }
      if (lagos.has(k) && lagos.has(l)) {
        const a = lagos.get(k),
          c = lagos.get(l)
        assert.ok(a.centro !== 'vela' || c.centro !== 'vela')
        assert.equal(a.pasos[d].semilla, c.pasos[d + 3].semilla)
        assert.deepEqual(a.pasos[d].extremos, c.pasos[d + 3].extremos.slice().reverse())
        tests.paresLago++
      }
      if (cerros.has(k) && cerros.has(l)) {
        const a = cerros.get(k).pasos.find((x) => x.lado === d),
          c = cerros.get(l).pasos.find((x) => x.lado === d + 3)
        assert.equal(a.cota, c.cota)
        assert.equal(a.semilla, c.semilla)
        tests.paresMonte++
      }
      if (bosques.has(k) && bosques.has(l)) {
        assert.equal(bosques.get(k)[d * 3].especie, bosques.get(l)[(d + 3) * 3].especie)
        tests.paresBosque++
      }
    }
  return { casas, sitios, calles, lagos, cerros, bosques }
}
for (let s = 1; s <= n; s++) {
  const seed = s * 1021 + 11,
    rng = createRng(seed),
    p = new Partida(seed, s % 4 === 0)
  try {
    const land = geometria ? new Landscape() : null
    let prev
    while (!p.fin) {
      const opts = []
      for (const c of p.abiertos)
        for (const t of p.mano) {
          const premio = p.calcular(c, t)
          if (!premio) continue
          const { puntos, iguales, nuevos } = premio
          let v = puntos + nuevos * 25
          if (perfil === 'urbano') v += esBarrio(t) ? 99 + iguales * 30 : 0
          if (perfil === 'mixto') v += rng() * 21
          if (perfil === 'paisaje') v += ['bosque', 'lago', 'monte'].includes(t) ? 25 + iguales * 13 : 0
          if (perfil === 'montana') v += t === 'monte' ? 120 + iguales * 50 : t === 'lago' ? 30 : 0
          opts.push({ c, t, v: v + rng() })
        }
      const { c, t } = opts.sort((a, b) => b.v - a.v)[0],
        d = rng.int(0, cantidadDisenos(t) - 1)
      const comprobar = tests.turnos % 5 === 0
      const vista = comprobar ? audit(p.preview(c, t, d)) : null
      assert.ok(p.place(c, t, d))
      tests.turnos++
      let actual = audit(p.board)
      if (comprobar) assert.deepEqual(vista, actual)
      if (!p.fin && rng.chance(0.38)) {
        const ed = rng.pick([...p.board.cells.values()].filter((q) => cantidadDisenos(tipoDe(q.def)) > 1))
        const nuevo = (variante(ed.def) + 1 + rng.int(0, cantidadDisenos(tipoDe(ed.def)) - 2)) % cantidadDisenos(tipoDe(ed.def))
        assert.ok(p.setDesign(ed.cell, nuevo))
        tests.dados++
        actual = audit(p.board)
        if (comprobar) {
          assert.ok(p.undo())
          assert.deepEqual(audit(p.board), vista)
          assert.ok(p.redo())
          assert.deepEqual(audit(p.board), actual)
        }
      }
      if (!p.fin && actual.casas.length && rng.chance(0.35)) {
        const e = rng.pick(actual.casas)
        if (p.setFloor(e.cell, e.sector, rng.int(1, 4))) {
          tests.alturas++
          actual = audit(p.board)
        }
      }
      if (land) medir(land, p.board, actual.casas, p.fin)
      prev = actual
    }
    assert.deepEqual(audit(Partida.load(p.save()).board), prev)
  } catch (e) {
    console.error(seed, perfil, p.save(), tests)
    throw e
  }
}
console.log(JSON.stringify({ ...tests, tiposEdif: [...tiposEdif], especies: [...especies], fichas: [...fichas] }))

if (geometria) console.log(JSON.stringify({ ...stats, props: [...props] }))

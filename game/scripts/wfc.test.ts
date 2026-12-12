import { otra, elegir } from '../src/shared/variante.ts'
import assert from 'node:assert/strict'
import test from 'node:test'
import { isDeepStrictEqual } from 'node:util'
import { tileOf, type Placed } from '../demos/05-juego/rules.ts'
import { WATER_LEVEL, fieldOf, sampleAt, withStreets, type Field } from '../demos/05-juego/terrain.ts'
import { barrio, type Casa } from '../src/shared/barrio.ts'
import { mod6, neighbor } from '../src/shared/hex.ts'
import { Wave } from '../src/shared/wfc.ts'

test('una restricción asimétrica en el centro se propaga hasta ambos extremos', () => {
  const wave = new Wave()
  const row = Array.from({ length: 5 }, (_, i) => wave.add(i === 2 ? [0, 1, 0] : [1, 1, 1]))
  for (let i = 1; i < row.length; i++) wave.link(row[i - 1], row[i], (a, b) => (a + 1) % 3 === b)
  assert.deepEqual(wave.solve(12), [2, 0, 1, 2, 0])
})

test('un dominio sin opciones permitidas es una contradicción', () => {
  const wave = new Wave()
  wave.add([1, 0])
  wave.add([0, 0])
  assert.equal(wave.solve(3), null)
})

// Por separado, cada opción tiene un vecino compatible. La contradicción
// entre las dos primeras recién aparece cuando se intenta cerrar el ciclo.
function cycle(weights: number[]) {
  const wave = new Wave()
  const ring = Array.from({ length: 7 }, () => wave.add([...weights]))
  ring.forEach((a, i) => {
    wave.link(a, ring[(i + 1) % ring.length], (x, y) => (x === 2 || y === 2 ? x === y : x !== y))
  })
  return { wave, first: ring[0] }
}

test('un ciclo impar de dos colores termina sin solución', { timeout: 2000 }, () => {
  assert.equal(cycle([1, 1]).wave.solve(42), null)
})

test('el retroceso recupera la tercera opción tras propagar una elección incompatible', () => {
  // El selector de menor entropía favorece el ciclo de dos colores. Recién
  // al colapsar otro nodo se ve que es imposible, así que hay que deshacer
  // ambas decisiones y recuperar los siete dominios para elegir el 2.
  const { wave, first } = cycle([1, 1, 1])
  const selector = wave.add([1000, 1])
  wave.link(selector, first, (mode, color) => (mode === 0 ? color < 2 : color === 2))
  for (const seed of [3, 11, 88]) assert.deepEqual(wave.solve(seed), [2, 2, 2, 2, 2, 2, 2, 1])
})

test('la semilla reproduce la solución y cada ejecución parte de los dominios originales', () => {
  const wave = new Wave()
  const nodes = Array.from({ length: 6 }, () => wave.add([1, 2, 0, 1]))
  for (let i = 1; i < nodes.length; i++) wave.link(nodes[i - 1], nodes[i], (a, b) => a !== b)
  const first = wave.solve(1)
  const seen = new Set<string>()
  for (let seed = 1; seed <= 16; seed++) {
    const result = wave.solve(seed)
    assert.ok(result)
    assert.ok(result.every((v, i) => [0, 1, 3].includes(v) && v !== result[i - 1]))
    seen.add(result.join())
  }
  assert.ok(seen.size > 1)
  assert.deepEqual(wave.solve(1), first)
})

type Style = 'valle' | 'atlas'
type Town = 'caleta' | 'pueblo' | 'cruce'

// La caleta tiene costa a ambos lados del muelle. El pueblo recibe una
// calle adicional cuando se une al barrio de al lado.
function scene(kind: Town, id: number, rot: number) {
  const cell = { q: 2, r: -1 }
  const p: Placed = { cell, rot, def: tileOf(kind, id) }
  const world = (k: number) => mod6(k + rot)
  const own = withStreets(fieldOf(p), kind === 'pueblo' ? [world(1)] : [])
  const fields = [own]
  p.def.edges.forEach((edge, k) => {
    const at = neighbor(cell, world(k))
    const field = (name: Town | 'costa', r: number) => fieldOf({ cell: at, rot: world(r), def: tileOf(name, 300 + k) })
    if (edge === 'lago') fields.push(field('costa', k === 0 ? 2 : 4))
    if (edge === 'camino') fields.push(field('pueblo', k))
    if (kind === 'pueblo' && k === 1) fields.push(withStreets(field('pueblo', 4), [world(4)]))
  })
  return { p, own, fields }
}

function checkLots(houses: Casa[], fields: Field[], name: string) {
  const epsilon = 1e-6
  for (const kind of ['capilla', 'hosteria']) {
    assert.ok(houses.filter((h) => h.forma === kind).length <= 1, `${name}, más de una ${kind}`)
  }
  houses.forEach((house, i) => {
    const { x, y, z, angle, scale, radius } = house
    assert.ok([x, y, z, angle, scale, radius].every(Number.isFinite) && scale > 0 && radius > 0, name)
    assert.equal(house.forma === 'capilla', house.techo === 'torre', name)
    assert.ok(house.pisos !== 3 || house.forma === 'hosteria', name)
    for (const other of houses.slice(0, i)) {
      assert.ok(Math.hypot(x - other.x, z - other.z) + epsilon >= radius + other.radius, `${name}, huellas superpuestas`)
    }
    // Muestrear entre los ángulos del generador para detectar una orilla
    // que se meta en el lote incluso si el centro está en tierra.
    for (let k = 0; k <= 32; k++) {
      const a = ((k + 0.5) * Math.PI) / 16
      const r = k === 32 ? 0 : radius
      const s = sampleAt(fields, x + Math.cos(a) * r, z + Math.sin(a) * r)
      assert.ok(s.water >= -epsilon && s.h >= WATER_LEVEL - epsilon, `${name}, casa ${i} sobre el agua en la muestra ${k}`)
      assert.ok(s.road >= -epsilon, `${name}, casa ${i} sobre el camino`)
    }
  })
}

for (const style of ['valle', 'atlas'] as Style[]) {
  test(`${style} mantiene cada casa al crecer y deja libres otras huellas, caminos y agua`, () => {
    let tower = false
    let threeFloors = false
    for (const kind of ['pueblo', 'cruce', 'caleta'] as Town[]) {
      let grew = false
      for (let id = -6; id < 12; id++) {
        const { p, own, fields } = scene(kind, id, mod6(id))
        const name = `${style}, ${kind}, ficha ${id}`
        const build = (level: number) => barrio(p, own, fields, level, style)
        const first = structuredClone(build(1))
        const second = structuredClone(build(2))
        const last = build(3)
        assert.ok(first.length > 0, name)
        for (const house of first)
          assert.ok(
            second.some((h) => isDeepStrictEqual(h, house)),
            name,
          )
        for (const house of second)
          assert.ok(
            last.some((h) => isDeepStrictEqual(h, house)),
            name,
          )
        assert.deepEqual(build(1), first, name)
        if (last.length > first.length) grew = true
        tower ||= last.some((h) => h.techo === 'torre')
        threeFloors ||= last.some((h) => h.pisos === 3)
        checkLots(last, fields, name)
      }
      assert.ok(grew, `${style}, ${kind} no sumó ninguna casa al crecer`)
    }
    assert.ok(tower && threeFloors, 'La muestra debe incluir torres y hosterías de tres pisos')
  })

  test(`${style} varía la arquitectura al cambiar la semilla, aun con la misma posición y giro`, () => {
    const variants = new Set<string>()
    const forms = new Set<string>()
    const roofs = new Set<string>()
    for (let id = 0; id < 24; id++) {
      const { p, own, fields } = scene('pueblo', id, 0)
      const houses = barrio(p, own, fields, 3, style)
      const modules = houses.map(({ forma, pisos, techo, anexo }) => {
        forms.add(forma)
        roofs.add(techo)
        return [forma, pisos, techo, anexo].join('/')
      })
      variants.add(modules.sort().join(','))
    }
    assert.ok(forms.size >= 3)
    assert.ok(roofs.size >= 2)
    assert.ok(variants.size > 1)
  })
}

test('el dado genera otro conjunto de módulos y volver a la variante cero recupera el original', () => {
  const { p, own, fields } = scene('pueblo', 5, 2)
  const model = () => barrio(p, own, fields, 3, 'atlas')
  const base = model()
  const shape = (houses: Casa[]) => houses.map(({ forma, pisos, techo, anexo }) => [forma, pisos, techo, anexo])
  assert(otra(p.def))
  assert.notDeepEqual(shape(model()), shape(base))
  assert(elegir(p.def, 0))
  assert.deepEqual(model(), base)
  assert(!elegir(p.def, 256))
  assert(!elegir(tileOf('bosque', 0), 1))
})

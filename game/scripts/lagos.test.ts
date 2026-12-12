import assert from 'node:assert/strict'
import test from 'node:test'
import { axialToWorld, hexRegion, neighbor } from '../src/shared/hex.ts'
import { createRng } from '../src/shared/random.ts'
import { alturas } from '../demos/08-bahia/isla.ts'
import { resolver } from '../demos/08-bahia/manzana.ts'
import { civico } from '../demos/09-dos-lagos/civico.ts'
import { costa } from '../demos/09-dos-lagos/costa.ts'
import { BASE, ESQUINA, ESTRENO, PREMIO, UNION, estrellas, metas, paisajes, puntuar } from '../demos/09-dos-lagos/encargos.ts'
import { lanin } from '../demos/09-dos-lagos/lanin.ts'
import { muelle } from '../demos/09-dos-lagos/muelle.ts'
import { agua } from '../demos/09-dos-lagos/agua.ts'
import { Partida, TURNOS, amarres, celda, id, type Pieza } from '../demos/09-dos-lagos/partida.ts'

const centro = { q: 0, r: 0 }

test('los toques a ambos lados de cada borde eligen la Celda correcta', () => {
  for (const c of hexRegion(8)) {
    const [x, z] = axialToWorld(c.q, c.r, 2)
    assert.deepEqual(celda(x, z), c)
    for (let k = 0; k < 6; k++) {
      const vecina = neighbor(c, k)
      const [a, b] = axialToWorld(vecina.q, vecina.r, 2)
      const toque = (t: number) => celda(x + (a - x) * t, z + (b - z) * t)
      assert.deepEqual(toque(0.49), c)
      assert.deepEqual(toque(0.51), vecina)
    }
  }
})

const este = neighbor(centro, 0)
const norte = neighbor(centro, 1)
const estado = (p: Partida) => ({
  mano: p.mano,
  puntos: p.puntos,
  restantes: p.restantes,
  logros: p.logros,
  celdas: p.cells,
  fin: p.fin,
})

test('se empieza en vacío y cualquiera de las tres fichas puede abrir el Mapa fuera del centro', () => {
  const p = new Partida()
  assert.equal(p.board.cells.size, 0)
  assert.equal(p.board.villages.size, 0)
  assert.deepEqual(resolver(p.board), [])
  assert.equal(p.moves, 0)
  assert.equal(p.canUndo, false)
  assert.ok(!p.undo() && !p.redo())
  assert.equal(p.puntos, 0)
  assert.equal(p.restantes, TURNOS)
  assert.equal(p.mano.length, 3)
  assert.ok(p.mano.includes('lago'))
  const antes = estado(p)
  const celda = { q: 7, r: -8 }
  for (const tipo of p.mano) {
    const previa = p.preview(celda, tipo)
    assert.equal(previa.cells.size, 1)
    assert.equal(previa.get(celda)?.def.kind, tipo)
    assert.deepEqual(estado(p), antes)
    assert.ok(p.place(celda, tipo))
    assert.equal(p.puntos, BASE)
    assert.equal(p.restantes, TURNOS - 1)
    assert.deepEqual(p.board.cells, previa.cells)
    assert.ok(p.undo())
    assert.deepEqual(estado(p), antes)
  }
})

test('la mano, la cercanía y los límites restringen la jugada. Nunca se reemplaza una ficha', () => {
  const p = new Partida()
  const antes = p.save()
  assert.ok(!p.place(centro, 'linde'))
  assert.ok(!p.place(centro, 'soto'))
  assert.ok(!p.place(centro, 'pueblo', 256))
  assert.ok(!p.place(centro, 'lago', 5))
  assert.ok(!p.setFloor(centro, 0, 1))
  for (const c of [
    { q: 8, r: 1 },
    { q: 0, r: -9 },
    { q: 0.5, r: 0 },
  ])
    assert.ok(!p.place(c, 'pueblo'))
  assert.equal(p.save(), antes)
  assert.ok(p.place(centro, 'bosque'))
  const guardado = p.save()
  const fuera = (['bosque', 'pueblo', 'monte', 'lago'] as Pieza[]).find((t) => !p.mano.includes(t))!
  assert.ok(!p.place(este, fuera))
  for (const c of [centro, { q: -2, r: 1 }]) {
    for (const t of p.mano) {
      assert.equal(p.calcular(c, t), null)
      assert.equal(p.preview(c, t), p.board)
      assert.ok(!p.place(c, t))
    }
  }
  assert.equal(p.save(), guardado)
})

test('el puntaje reconoce las seis orientaciones y cualquier orden de cada paisaje', () => {
  const sinLogros = paisajes.map(() => 0)
  for (const [i, { trio }] of paisajes.entries()) {
    for (let j = 0; j < 3; j++) {
      for (let k = 0; k < 6; k++) {
        for (const sentido of [-1, 1]) {
          const lados = Array<string | undefined>(6).fill(undefined)
          lados[k] = trio[(j + 1) % 3]
          lados[(k + sentido + 6) % 6] = trio[(j + 2) % 3]
          const premio = puntuar(trio[j], lados, sinLogros)
          const iguales = lados.filter((t) => t === trio[j]).length
          assert.deepEqual(premio.esquinas, [i])
          assert.equal(premio.iguales, iguales)
          assert.equal(premio.puntos, BASE + UNION * iguales + ESQUINA + ESTRENO)
          assert.equal(premio.extra, PREMIO)
        }
      }
    }
  }
  // Tocar ambos terrenos sin compartir vértice no cierra el triángulo.
  assert.equal(puntuar('lago', ['bosque', undefined, 'monte', undefined, undefined, undefined], sinLogros).puntos, BASE)
  assert.equal(puntuar('lago', Array(6).fill('lago'), sinLogros).puntos, BASE + 6 * UNION)
})

test('cuatro esquinas en una jugada dan cuatro premios de esquina y sólo dos estrenos', () => {
  const lados = ['monte', 'bosque', 'monte', 'pueblo', 'linde', 'pueblo']
  const vacio = paisajes.map(() => 0)
  const estreno = puntuar('lago', lados, vacio)
  assert.equal(estreno.esquinas.length, 4)
  assert.equal(estreno.nuevos, 2)
  assert.equal(estreno.extra, 2 * PREMIO)
  assert.equal(estreno.puntos, BASE + 4 * ESQUINA + 2 * ESTRENO)
  const logros = vacio.slice()
  for (const i of estreno.esquinas) logros[i]++
  const repetido = puntuar('lago', lados, logros)
  assert.equal(repetido.extra, 0)
  assert.equal(repetido.puntos, BASE + 4 * ESQUINA)
  for (const [i, meta] of metas.entries()) {
    assert.equal(estrellas(meta - 1), i)
    assert.equal(estrellas(meta), i + 1)
  }
})

test('la plaza necesita casas y un muelle necesita un lago real con lugar para el barco', () => {
  for (const [semilla, tipo, cerca, lejos] of [
    [0, 'linde', neighbor(este, 0), neighbor(centro, 3)],
    [3, 'soto', neighbor(centro, 3), neighbor(este, 0)],
  ] as const) {
    const p = new Partida(semilla)
    assert.ok(p.place(centro, 'pueblo'))
    assert.ok(p.place(este, 'lago'))
    assert.ok(p.mano.includes(tipo))
    assert.ok(p.calcular(cerca, tipo))
    assert.ok(!p.calcular(lejos, tipo))
    assert.ok(!p.place(lejos, tipo))
    if (tipo === 'soto') {
      for (const v of [0, 1, 2]) assert.equal(p.preview(norte, tipo, v).get(norte)?.def.kind, tipo)
      assert.ok(!p.place(norte, tipo, 3))
    } else {
      const antes = estado(p)
      const premio = p.calcular(norte, tipo)!
      assert.equal(premio.puntos, BASE + ESQUINA + ESTRENO)
      assert.equal(premio.extra, PREMIO)
      const previa = p.preview(norte, tipo)
      assert.deepEqual(estado(p), antes)
      assert.ok(p.place(norte, tipo))
      assert.deepEqual(p.board.cells, previa.cells)
      assert.equal(p.puntos, 3 * BASE + ESQUINA + ESTRENO)
      assert.equal(p.restantes, TURNOS - 3 + PREMIO)
      assert.deepEqual(neighbor(norte, amarres(p.board).get(id(norte))!), este)
      assert.ok(!p.mano.includes('linde'))
      assert.ok([...amarres(p.board, cerca).values()].includes(-1))
      const despues = estado(p)
      assert.ok(p.undo())
      assert.deepEqual(estado(p), antes)
      assert.ok(p.redo())
      assert.deepEqual(estado(p), despues)
    }
  }
})

test('WFC reacomoda las casas vecinas y los pisos se editan sin gastar otra ficha ni dar puntos', () => {
  const p = new Partida(23)
  assert.ok(p.place(centro, 'pueblo'))
  const inicial = resolver(p.board)
  assert.ok(inicial.length && inicial.every((h) => h.ala === null))
  const plano = resolver(p.preview(este, 'pueblo'))
  const casa = plano.find((h) => id(h.cell) === id(este) && h.ala?.modo === 'hilera')!
  const vecina = plano.find((h) => h.esquina === casa.esquina && id(h.cell) === id(centro))!
  assert.equal(p.moves, 1)
  assert.deepEqual(resolver(p.board), inicial)
  assert.ok(p.place(este, 'pueblo'))
  assert.equal(p.puntos, 2 * BASE + UNION)
  assert.deepEqual(resolver(p.board), plano)
  const antes = estado(p)
  const draft = resolver(p.previewFloor(este, casa.sector, 4))
  assert.deepEqual(resolver(p.board), plano)
  assert.ok(p.setFloor(este, casa.sector, 4))
  assert.deepEqual(resolver(p.board), draft)
  const union = () => resolver(p.board).filter((h) => h.esquina === casa.esquina)
  assert.equal(union().length, 2)
  for (const h of union()) {
    assert.equal(h.pisos, 4)
    assert.equal(h.ala?.modo, 'galeria')
    assert.equal(h.ala?.techo, casa.ala?.techo)
  }
  assert.ok(!p.setFloor(este, casa.sector, 4))
  assert.ok(!p.setFloor(este, casa.sector, 5))
  assert.ok(!p.setFloor(este, 6, 1))
  assert.ok(p.setFloor(vecina.cell, vecina.sector, 1))
  assert.equal(alturas(p.board, este)[casa.sector], 0)
  assert.deepEqual(
    union().map((h) => h.pisos),
    [1, 1],
  )
  assert.deepEqual(estado(p), antes)
  assert.ok(p.undo())
  assert.deepEqual(resolver(p.board), draft)
  assert.deepEqual(resolver(Partida.load(p.save())!.board), draft)
  assert.ok(p.undo() && p.undo())
  assert.deepEqual(resolver(p.board), inicial)
})

test('el guardado restaura la mano, el puntaje y el historial. Rechaza el modo libre y jugadas inválidas', () => {
  const p = new Partida(0)
  assert.ok(p.place(centro, 'pueblo', 73))
  assert.ok(p.place(este, 'lago'))
  const antes = estado(p)
  assert.ok(p.place(norte, 'linde'))
  const despues = estado(p)
  assert.ok(p.undo())
  const saved = p.save()
  const restored = Partida.load(saved)!
  assert.deepEqual(estado(restored), antes)
  assert.deepEqual(resolver(restored.board), resolver(p.board))
  assert.ok(restored.redo())
  assert.deepEqual(estado(restored), despues)
  assert.ok(restored.undo())
  assert.ok(restored.place(norte, 'monte'))
  assert.ok(!restored.canRedo)
  const datos = JSON.parse(saved)
  for (const cambio of [
    { version: 2 },
    { seed: -1 },
    { turno: 4 },
    { turno: 1.5 },
    { acciones: null },
    {
      acciones: [
        [0, 0, 'agua', 0],
        [1, 0, 'pueblo', 0],
      ],
    },
    {
      acciones: [
        [0, 0, 'lago', 0],
        [0, 0, 'lago', 0],
      ],
    },
    { acciones: [...datos.acciones, [20, 0, 'pueblo', 0]] },
  ])
    assert.equal(Partida.load(JSON.stringify({ ...datos, ...cambio })), null)
  assert.equal(Partida.load('{'), null)
})

test('cada mano tiene tres opciones distintas y jugables hasta que se consume el último turno', () => {
  const rng = createRng(5234)
  const vistas = new Set<Pieza>()
  for (let seed = 0; seed < 12; seed++) {
    const p = new Partida(seed)
    let anterior: Pieza[] = []
    let suma = 0
    const logrados = paisajes.map(() => 0)
    while (!p.fin) {
      assert.ok(p.cells.length < TURNOS + PREMIO * paisajes.length)
      assert.equal(p.mano.length, 3)
      assert.equal(new Set(p.mano).size, 3)
      assert.notDeepEqual([...p.mano].sort(), [...anterior].sort())
      for (const tipo of p.mano) {
        vistas.add(tipo)
        assert.ok(p.abiertos.some((c) => p.calcular(c, tipo)))
      }
      const opciones = p.mano.flatMap((tipo) =>
        p.abiertos.flatMap((c) => {
          const premio = p.calcular(c, tipo)
          return premio ? [{ c, tipo, premio }] : []
        }),
      )
      const { c, tipo, premio } =
        seed % 2 ? rng.pick(opciones) : opciones.reduce((a, b) => (a.premio.puntos > b.premio.puntos ? a : b))
      anterior = p.mano.slice()
      assert.ok(p.place(c, tipo))
      suma += premio.puntos
      for (const i of premio.esquinas) logrados[i]++
      assert.equal(p.puntos, suma)
      assert.deepEqual(p.logros, logrados)
      assert.equal(p.restantes, TURNOS - p.cells.length + PREMIO * logrados.filter(Boolean).length)
      const destinos = new Set<string>()
      for (const [k, lado] of amarres(p.board)) {
        assert.ok(lado >= 0)
        const destino = neighbor(p.board.cells.get(k)!.cell, lado)
        assert.equal(p.board.get(destino)?.def.kind, 'lago')
        assert.ok(!destinos.has(id(destino)))
        destinos.add(id(destino))
      }
    }
    assert.equal(p.restantes, 0)
    assert.deepEqual(p.abiertos, [])
    assert.deepEqual(p.mano, [])
    const final = estado(p)
    assert.ok(!p.place(p.board.open()[0], 'bosque'))
    assert.deepEqual(estado(Partida.load(p.save())!), final)
    assert.ok(p.undo())
    assert.ok(!p.fin)
    assert.deepEqual(p.mano, anterior)
    assert.ok(p.redo())
    assert.deepEqual(estado(p), final)
  }
  assert.equal(vistas.size, 6)
})

test('la costa aparece sólo al juntar agua y tierra. Las mallas tienen datos completos y finitos', () => {
  const p = new Partida(0)
  assert.equal(costa(p.board, 'bariloche'), null)
  assert.ok(p.place(centro, 'pueblo'))
  assert.equal(costa(p.board, 'bariloche'), null)
  assert.ok(p.place(este, 'lago'))
  const aguaSola = new Partida()
  assert.ok(aguaSola.place(centro, 'lago'))
  assert.equal(costa(aguaSola.board, 'lacar'), null)
  const sola = agua(aguaSola.board, centro)
  assert.ok(aguaSola.place(este, 'lago'))
  const unida = agua(aguaSola.board, centro)
  assert.notDeepEqual(sola.getAttribute('position').array, unida.getAttribute('position').array)
  for (const g of [
    sola,
    unida,
    agua(p.board, este),
    costa(p.board, 'bariloche')!,
    costa(p.board, 'lacar')!,
    civico(),
    lanin(),
    muelle('bariloche'),
    muelle('lacar', 5),
    muelle('lacar', -1),
  ]) {
    const n = g.getAttribute('position').count
    assert.ok(n > 0 && n % 3 === 0)
    for (const attr of ['position', 'normal', 'color']) {
      const a = g.getAttribute(attr)
      assert.equal(a.itemSize, 3)
      assert.equal(a.count, n)
      assert.ok(a.array.every(Number.isFinite))
    }
    g.dispose()
  }
})

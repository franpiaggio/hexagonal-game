import { dosOrillas } from '../demos/09-dos-lagos/desafio.ts'
import test from 'node:test'
import assert from 'node:assert/strict'
import { neighbor } from '../src/shared/hex.ts'
import { Partida, ORIGEN, vecinas, ficha, tipoDe, id, type Pieza } from '../demos/09-dos-lagos/partida.ts'
import { cauces, rumbo, siguienteRumbo } from '../demos/09-dos-lagos/mixtas.ts'
import { contornoRegion, evaluarRegiones, inicioRegiones, viajesAnteriores as viajes } from '../demos/09-dos-lagos/regiones.ts'
import { puntuar } from '../demos/09-dos-lagos/encargos.ts'

test('La sugerencia de arroyo conecta las dos bocas. Girar es reversible y el dado no cambia el rumbo', () => {
  const p = new Partida(14, false, true),
    alEste = neighbor(ORIGEN, 0)
  assert.ok(p.place(ORIGEN, 'bosque', 0, 0))
  const mejor = p.calcular(alEste, 'bosque')!
  assert.equal(mejor.encajes, 1)
  assert.equal(mejor.puntos, 40)
  assert.equal(p.calcular(alEste, 'bosque', -1)?.puntos, 35)
  const plano = p.preview(alEste, 'bosque', 0, -1)
  assert.deepEqual(cauces(plano.get(alEste)!, plano), [3])
  const vista = p.preview(alEste, 'bosque', 1)
  assert.equal(p.board.cells.size, 1)
  assert.equal(rumbo(vista.get(alEste)!), mejor.giro)
  assert.ok(p.place(alEste, 'bosque', 1))
  assert.equal(p.puntos, 50)
  assert.ok(p.setDesign(alEste, 3))
  assert.equal(rumbo(p.board.get(alEste)!), mejor.giro)
  assert.ok(p.undo() && p.undo())
  assert.equal(p.puntos, 10)
  const copy = Partida.load(p.save())!
  assert.ok(copy.redo() && copy.redo())
  assert.equal(copy.puntos, 50)
  assert.equal(rumbo(copy.board.get(alEste)!), mejor.giro)
  let k = -1
  for (let dir = 0; dir <= 6; dir++) {
    const siguiente = siguienteRumbo(k)
    assert.equal(siguienteRumbo(siguiente, -1), k)
    k = siguiente
  }
  assert.equal(k, -1)
})
test('Las rotaciones inválidas se rechazan sin gastar un turno. Clásico acepta la ficha entera', () => {
  const p = new Partida(1)
  for (const giro of [6, -2, 1.5, NaN]) {
    assert.equal(p.calcular(ORIGEN, 'pueblo', giro), null)
    assert.equal(p.preview(ORIGEN, 'pueblo', 0, giro), p.board)
    assert.equal(p.place(ORIGEN, 'pueblo', 0, giro), false)
  }
  assert.equal(p.moves, 0)
  const c = new Partida(1, true)
  assert.equal(c.calcular(ORIGEN, 'pueblo', 1), null)
  assert.equal(c.calcular(ORIGEN, 'pueblo', -1)?.puntos, 10)
  assert.ok(c.preview(ORIGEN, 'pueblo', 0, -1).get(ORIGEN))
  assert.ok(c.place(ORIGEN, 'pueblo', 0, -1))
  assert.equal(JSON.parse(c.save()).acciones[0].length, 4)
  assert.equal(Partida.load(c.save())?.puntos, 10)
})

function proponer(tipo: Pieza, lado: number, nueva: Pieza) {
  const p = new Partida(1),
    b = p.board
  for (const d of [0, lado]) b.put(ficha(tipo, d + 1)!, 0, neighbor(ORIGEN, d))
  const vecinos = vecinas(ORIGEN).map((c) => b.get(c))
  return evaluarRegiones(
    b,
    inicioRegiones(),
    ORIGEN,
    nueva,
    vecinos,
    puntuar(
      nueva,
      vecinos.map((n) => tipoDe(n?.def)),
      p.logros,
    ),
  )
}
test('La fusión se paga una vez por grupos separados, aunque se toquen varios bordes', () => {
  for (const tipo of ['lago', 'monte', 'bosque'] as const) {
    const hueco = proponer(tipo, 3, tipo),
      esquina = proponer(tipo, 1, tipo)
    assert.equal(hueco.fusion, true)
    assert.equal(esquina.fusion, false)
    assert.equal(hueco.tamano, 3)
    assert.equal(esquina.tamano, 3)
    assert.equal(hueco.puntos, 65)
    assert.equal(esquina.puntos, 40)
  }
  for (const t of ['linde', 'soto', 'mercado', 'hosteria', 'refugio'] as const) {
    const r = proponer('pueblo', 3, t)
    assert.equal(r.fusion, true)
    assert.equal(r.tamano, 2)
  }
  assert.equal(proponer('pueblo', 3, 'chacra').fusion, false)
})

test('Gran lago sigue el Puerto con camino, aunque el otro lago sea mayor', () => {
  for (let k = 0; k < 6; k++) {
    const p = new Partida(1)
    const lado = (d: number) => neighbor(ORIGEN, d + k)
    // Cada Muelle limita con una masa de agua distinta. Al girar Casas,
    // sólo una de las dos esquinas tiene salida directa hacia el Muelle.
    p.board.put(ficha('linde', 1)!, 0, lado(0))
    p.board.put(ficha('lago', 2)!, 0, lado(1))
    p.board.put(ficha('linde', 3)!, 0, lado(5))
    p.board.put(ficha('lago', 4)!, 0, lado(4))
    p.board.put(ficha('lago', 5)!, 0, neighbor(lado(4), 4 + k))
    for (const [giro, lago, cantidad] of [
      [0, 1, 1],
      [2, 4, 2],
    ]) {
      const premio = p.calcular(ORIGEN, 'pueblo', (k + giro) % 3)!
      assert.equal(premio.cortes, 0)
      assert.deepEqual(premio.esquinas, [2])
      assert.deepEqual(premio.bloqueados, [2])
      assert.deepEqual(premio.regiones[3], { inicio: id(lado(lago)), cantidad })
    }
  }
})

test('Dos Parques simultáneos siguen el mayor bosque, incluso al rotar el tablero', () => {
  const pasos = [
    [1, 0, 'bosque'],
    [0, 1, 'monte'],
    [-1, 1, 'bosque'],
    [-2, 1, 'bosque'],
    [-2, 0, 'bosque'],
    [-3, 2, 'pueblo'],
    [-3, 1, 'pueblo'],
    [-1, 0, 'bosque'],
    [-1, -1, 'bosque'],
    [0, 0, 'lago'],
  ] as const
  for (let k = 0; k < 6; k++) {
    const p = new Partida(2, false, true)
    for (const [x, y, t] of pasos) {
      let q: number = x,
        r: number = y
      for (let i = 0; i < k; i++) [q, r] = [q + r, -q]
      assert.ok(p.place({ q, r }, t, 0, -1))
    }
    assert.equal(p.logros[0], 2)
    assert.equal(p.puntos, 340)
    assert.equal(p.regiones[0].cantidad, 5)
    assert.equal(contornoRegion(p.board, p.board.cells.get(p.regiones[0].inicio)!.cell).length, 5)
  }
})

test('Un guardado v4 reconstruye los objetivos regionales y conserva los puntos históricos', () => {
  const pasos = [
    [0, 0, 'bosque'],
    [1, 0, 'monte'],
    [-1, 1, 'pueblo'],
    [0, 1, 'lago'],
    [-1, 2, 'linde'],
    [0, 2, 'hosteria'],
    [1, 1, 'faro'],
    [-2, 2, 'soto'],
    [-2, 1, 'pueblo'],
    [-3, 2, 'mercado'],
    [-3, 1, 'chacra'],
    [1, -1, 'refugio'],
    [2, -1, 'termas'],
  ]
  const p = Partida.load(JSON.stringify({ version: 4, seed: 1, turno: pasos.length, acciones: pasos.map((a) => [...a, 0]) }))!
  assert.equal(p.puntos, 585)
  assert.equal(p.restantes, 29)
  assert.ok(p.regiones.every((a) => !!a.inicio))
  assert.equal(p.regiones[0].inicio, id(ORIGEN))
  assert.ok(
    p.place(
      p.abiertos[0],
      p.mano.find((t) => ['monte', 'bosque', 'lago', 'pueblo'].includes(t))!,
    ),
  )
  assert.equal(Partida.load(p.save())!.puntos, p.puntos)
})

test('Semilla 146, los 9 tríos y las 5 regiones se pueden lograr en 31 turnos sin repetir premios', () => {
  const pasos = [
    [0, 0, 'lago', 1, 2],
    [1, 0, 'lago', 3, 4],
    [1, 1, 'lago', 1, 3],
    [2, 1, 'pueblo', 2, 3],
    [-1, 1, 'bosque', 3, 3],
    [-1, 0, 'pueblo', 7, 0],
    [-2, 0, 'pueblo', 3, -1],
    [2, 0, 'lago', 0, 0],
    [-1, -1, 'pueblo', 1, 0],
    [0, -1, 'lago', 0, 3],
    [3, -1, 'pueblo', 4, 3],
    [0, -2, 'linde', 0, -1],
    [1, -2, 'hosteria', 7, -1],
    [1, -1, 'faro', 0, -1],
    [0, 2, 'monte', 22, 4],
    [2, -1, 'lago', 0, 5],
    [-2, -1, 'soto', 0, -1],
    [-3, 0, 'mercado', 3, -1],
    [-3, 1, 'chacra', 0, -1],
    [0, 1, 'bosque', 2, 4],
    [-1, 2, 'refugio', 2, -1],
    [-1, 3, 'termas', 0, -1],
    [-2, 2, 'bosque', 5, -1],
    [0, 3, 'monte', 22, 4],
    [3, 0, 'pueblo', 9, 3],
    [-3, 2, 'bosque', 4, 3],
    [1, 2, 'monte', 17, 2],
    [3, -2, 'pueblo', 3, 2],
    [-2, 1, 'bosque', 1, 0],
    [2, 2, 'monte', 14, 4],
    [2, -2, 'pueblo', 4, 1],
  ] as const
  const p = new Partida(146, false, true)
  const cobros: number[] = []
  let fusiones = 0,
    encajes = 0
  for (const [q, r, t, d, g] of pasos) {
    const cell = { q, r }
    const antes = p.puntos
    const v = p.calcular(cell, t, g)!
    const vista = p.preview(cell, t, d, g)
    assert.ok(p.place(cell, t, d, g))
    assert.deepEqual(vista.get(cell)?.def, p.board.get(cell)?.def)
    assert.deepEqual(v.regiones, p.regiones)
    assert.equal(p.puntos, antes + v.puntos)
    cobros.push(...v.cumplidos)
    if (v.fusion) fusiones++
    encajes += v.encajes
  }
  assert.deepEqual(cobros.sort(), [0, 1, 2, 3, 4])
  assert.equal(fusiones, 2)
  assert.equal(encajes, 7)
  assert.equal(p.puntos, 1455)
  assert.equal(p.restantes, 11)
  assert.equal(p.logros.filter(Boolean).length, 9)
  assert.deepEqual(
    p.regiones.map((x) => x.cantidad),
    viajes.map((x) => x.meta),
  )
  assert.ok(p.undo())
  const c = Partida.load(p.save())!
  assert.ok(c.redo() && p.redo())
  assert.equal(c.puntos, p.puntos)
  assert.deepEqual(c.regiones, p.regiones)
})

test('Dos orillas se abre con 30 fichas y un único lago nuevo une las dos cuencas y cumple dos metas a la vez', () => {
  const p = dosOrillas()
  assert.equal(
    p.abiertos.some((c) => id(c) === id(ORIGEN)),
    true,
  )
  assert.equal(p.cells.length, 30)
  assert.equal(p.puntos, 1255)
  assert.equal(p.mano[0], 'lago')
  const v = p.calcular(ORIGEN, 'lago')!
  assert.equal(v.giro, 2)
  assert.equal(v.encajes, 1)
  assert.equal(v.fusion, true)
  assert.equal(v.puntos, 175)
  assert.deepEqual(v.cumplidos, [3, 4])
  assert.ok(p.place(ORIGEN, 'lago'))
  assert.equal(p.puntos, 1430)
  assert.equal(p.restantes, 11)
  assert.ok(p.undo() && p.redo())
  assert.equal(p.puntos, 1430)
  assert.equal(dosOrillas().cells.length, 30)
})

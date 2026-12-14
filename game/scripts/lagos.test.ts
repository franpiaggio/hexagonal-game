import { Camara, world, MAR } from '../demos/09-dos-lagos/camara.ts'
import { proyectarGuias, tocarGuia, ubicarEtiqueta } from '../demos/09-dos-lagos/guias.ts'
import { Group, Mesh, MeshLambertMaterial, Vector3 } from 'three'
import { APOTHEM, dirOf } from '../demos/05-juego/terrain.ts'
import { Landscape, release } from '../demos/06-valle/paisaje.ts'
import { arteDelMapa, maqueta, pintarCorte, sinLagos } from '../demos/09-dos-lagos/maqueta.ts'
import { Asiento, levantar } from '../demos/09-dos-lagos/movimiento.ts'
import { VALOR_ENLACE } from '../demos/09-dos-lagos/conexiones.ts'
import { objetivosActuales } from '../demos/09-dos-lagos/objetivos.ts'
import { nevar } from '../demos/09-dos-lagos/invierno.ts'
import { resolverParajes, construirParaje } from '../demos/09-dos-lagos/parajes.ts'
import assert from 'node:assert/strict'
import test from 'node:test'
import { axialToWorld, hexRegion, neighbor, type Axial } from '../src/shared/hex.ts'
import { createRng } from '../src/shared/random.ts'
import { alturas } from '../demos/08-bahia/isla.ts'
import { resolver } from '../demos/09-dos-lagos/barrios.ts'
import { chacra } from '../demos/09-dos-lagos/chacra.ts'
import { civico } from '../demos/09-dos-lagos/civico.ts'
import { costa } from '../demos/09-dos-lagos/costa.ts'
import {
  BASE,
  ESQUINA,
  ESTRENO,
  LIMITE_PUENTES,
  SERVICIO,
  TURNO_ESTRENO,
  PREMIO,
  UNION,
  clasicas,
  estrellas,
  metas,
  paisajes,
  puntuar,
} from '../demos/09-dos-lagos/encargos.ts'
import { faro } from '../demos/09-dos-lagos/faro.ts'
import { lanin } from '../demos/09-dos-lagos/lanin.ts'
import { muelle } from '../demos/09-dos-lagos/muelle.ts'
import { termas } from '../demos/09-dos-lagos/termas.ts'
import { agua } from '../demos/09-dos-lagos/agua.ts'
import { Partida, TURNOS, ficha, vecinas, amarres, celda, id, tipoDe, type Pieza } from '../demos/09-dos-lagos/partida.ts'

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
  clasico: p.clasico,
  mano: p.mano,
  nuevas: p.nuevas,
  puntos: p.puntos,
  restantes: p.restantes,
  logros: p.logros,
  pedidos: p.pedidos,
  entregas: p.entregas,
  servicios: p.servicios,
  puentes: p.puentes,
  estrellas: p.estrellas,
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

function probarPuerto(actualizada: boolean) {
  const extra = actualizada ? TURNO_ESTRENO : PREMIO
  const conexion = actualizada ? VALOR_ENLACE + SERVICIO : 0
  for (const [semilla, tipo, cerca, lejos] of [
    [0, 'linde', neighbor(este, 0), neighbor(centro, 3)],
    [3, 'soto', neighbor(centro, 3), neighbor(este, 0)],
  ] as const) {
    const p = new Partida(semilla, false, false, actualizada)
    // En v7 la calle apunta al Muelle. El recorrido histórico v6 se conserva sin acceso.
    assert.ok(p.place(centro, 'pueblo', 0, actualizada ? 1 : 2))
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
      assert.equal(premio.puntos, BASE + ESQUINA + ESTRENO + conexion)
      assert.equal(premio.extra, extra)
      const previa = p.preview(norte, tipo)
      assert.deepEqual(estado(p), antes)
      assert.ok(p.place(norte, tipo))
      assert.deepEqual(p.board.cells, previa.cells)
      assert.equal(p.puntos, 3 * BASE + ESQUINA + ESTRENO + conexion)
      assert.equal(p.restantes, TURNOS - 3 + extra)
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
}
test('la plaza necesita casas y un muelle necesita un lago real con lugar para el barco', () => probarPuerto(true))
test('el Puerto histórico v6 conserva el premio sin calle', () => probarPuerto(false))

test('WFC reacomoda las casas vecinas y los pisos se editan sin gastar otra ficha ni dar puntos', () => {
  const p = new Partida(23, true)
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

test('un guardado anterior conserva el reparto clásico incluso después del primer Puerto', () => {
  // Partida real de la versión 3. Su cuarta mano no incluía la Hostería.
  const guardado = {
    version: 3,
    seed: 0,
    turno: 3,
    acciones: [
      [0, 0, 'pueblo', 0],
      [1, 0, 'lago', 0],
      [0, 1, 'linde', 0],
      [-1, 1, 'lago', 0],
      [-1, 0, 'linde', 0],
      [0, -1, 'lago', 0],
    ],
  }
  const p = Partida.load(JSON.stringify(guardado))!
  assert.ok(p.clasico)
  assert.deepEqual(p.mano, ['bosque', 'lago', 'soto'])
  assert.deepEqual(p.nuevas, [])
  assert.ok(!p.place({ q: 1, r: 1 }, 'hosteria'))
  assert.ok(p.redo() && p.redo() && p.redo())
  assert.deepEqual(p.mano, ['linde', 'bosque', 'lago'])
  assert.equal(p.puntos, 170)
  assert.equal(p.restantes, 20)
  assert.equal(p.logros[2], 4)
  assert.deepEqual(JSON.parse(p.save()), { ...guardado, turno: 6 })
  for (const [i, meta] of clasicas.entries()) {
    assert.equal(estrellas(meta - 1, true), i)
    assert.equal(estrellas(meta, true), i + 1)
  }
})

function probarRutas(actualizada: boolean) {
  const extra = actualizada ? TURNO_ESTRENO : PREMIO
  // Cerrar el segundo trío en la cara opuesta de un lado del primero.
  // Reutilizar luego otro de sus lados para cerrar el tercer trío.
  const rutas = [
    [2, ['bosque', 'monte', 'lago'], 'refugio', { q: 1, r: -1 }, 'termas', { q: 2, r: -1 }],
    [actualizada ? 32 : 23, ['pueblo', 'pueblo', 'soto'], 'mercado', { q: -1, r: 1 }, 'chacra', { q: -1, r: 0 }],
    [0, ['pueblo', 'lago', 'linde'], 'hosteria', { q: 1, r: 1 }, 'faro', { q: 2, r: 0 }],
  ] as const
  for (const [ruta, [seed, inicio, barrio, c, especial, d]] of rutas.entries()) {
    const p = new Partida(seed, false, false, actualizada)
    assert.equal(JSON.parse(p.save()).version, actualizada ? 7 : 6)
    assert.equal(paisajes[ruta].abre, barrio)
    assert.equal(paisajes[ruta + 3].abre, especial)
    assert.equal(paisajes[ruta + 6].abre, null)
    // Las dos calles de Casas miran al norte. La Plaza hará un doble enlace.
    const doble = actualizada && ruta === 1
    assert.ok(p.place(centro, inicio[0], 0, actualizada ? 1 : undefined))
    assert.ok(p.place(este, inicio[1], 0, doble ? 2 : undefined))
    const jugadas = [
      [norte, inicio[2], barrio],
      [c, barrio, especial],
      [d, especial, null],
    ] as const
    for (const [nivel, [celda, tipo, abre]] of jugadas.entries()) {
      if (abre) assert.ok(!p.mano.includes(abre))
      const antes = estado(p)
      const premio = p.calcular(celda, tipo)!
      assert.deepEqual(premio.esquinas, [ruta + 3 * nivel])
      const turnos = extra + Number(doble && nivel === 0)
      assert.equal(premio.puente, doble && nivel === 0)
      assert.equal(premio.extra, turnos)
      const previa = p.preview(celda, tipo)
      assert.equal(tipoDe(previa.get(celda)!.def), tipo)
      assert.deepEqual(estado(p), antes)
      assert.ok(p.place(celda, tipo))
      assert.deepEqual(p.board.cells, previa.cells)
      assert.equal(p.logros[ruta + 3 * nivel], 1)
      assert.equal(p.puntos, antes.puntos + premio.puntos)
      assert.equal(p.restantes, antes.restantes - 1 + turnos)
      assert.deepEqual(p.nuevas, abre ? [abre] : [])
      if (abre) assert.ok(p.mano.includes(abre))
      const despues = estado(p)
      assert.ok(p.undo())
      assert.deepEqual(estado(p), antes)
      if (abre) assert.ok(!p.place(celda, abre))
      assert.ok(p.redo())
      assert.deepEqual(estado(p), despues)
      assert.deepEqual(estado(Partida.load(p.save())!), despues)
      if (abre === 'faro') assert.ok(!p.place({ q: -1, r: 0 }, abre))
    }
    assert.equal(p.restantes, TURNOS - 5 + 3 * extra + Number(doble))
    const solares = resolver(p.board)
    const casa = solares.find((h) => id(h.cell) === id(c))!
    assert.equal(casa.barrio?.tipo, barrio)
    for (const solar of solares.filter((e) => e.ala && e.barrio)) {
      const otros = solares.filter((e) => e.esquina === solar.esquina && e !== solar)
      assert.ok(otros.length)
      assert.ok(otros.every((e) => e.barrio?.cubierta === solar.barrio!.cubierta && e.pisos === solar.pisos))
    }
    const altura = casa.pisos === 4 ? 1 : 4
    const antes = estado(p)
    assert.ok(p.setFloor(c, casa.sector, altura))
    assert.equal(alturas(p.board, c)[casa.sector], altura)
    assert.equal(tipoDe(p.board.get(c)!.def), barrio)
    assert.deepEqual(estado(p), antes)
    assert.deepEqual(resolver(Partida.load(p.save())!.board), resolver(p.board))
    assert.ok(!p.setFloor(d, 0, 2))
  }
}
test('cada ruta abre su barrio y su ficha final sin adelantar premios en la vista previa', () => probarRutas(true))
test('las rutas históricas v6 conservan el reparto y los dos turnos por estreno', () => probarRutas(false))

test('una sola Celda cierra Centro y Puerto y ofrece ambos barrios en la mano siguiente', () => {
  const p = new Partida(8, false, true)
  assert.ok(p.place(norte, 'pueblo'))
  assert.ok(p.place(este, 'soto'))
  assert.ok(p.place(neighbor(centro, 5), 'lago'))
  assert.ok(p.place(neighbor(centro, 4), 'linde'))
  const premio = p.calcular(centro, 'pueblo')!
  assert.equal(premio.extra, PREMIO * 2)
  assert.ok(p.place(centro, 'pueblo'))
  assert.deepEqual(new Set(p.nuevas), new Set(['mercado', 'hosteria']))
  assert.equal(p.mano.length, 3)
  assert.ok(p.nuevas.every((tipo) => p.mano.includes(tipo)))
  assert.equal(p.restantes, TURNOS - 5 + PREMIO * 2)
})

test('si la Costanera cierra la última orilla, el Faro queda pendiente hasta abrir otra', () => {
  const p = new Partida(19, false, true)
  assert.ok(p.place(centro, 'lago'))
  const anillo: Pieza[] = ['monte', 'pueblo', 'monte', 'pueblo', 'linde', 'hosteria']
  for (const [i, tipo] of anillo.entries()) assert.ok(p.place(neighbor(centro, 4 - i), tipo))
  assert.equal(p.logros[5], 1)
  assert.ok(!p.mano.includes('faro'))
  const retomada = Partida.load(p.save())!
  assert.ok(retomada.place({ q: 2, r: 0 }, 'lago'))
  assert.deepEqual(retomada.nuevas, ['faro'])
  assert.ok(retomada.mano.includes('faro'))
  assert.ok(retomada.place({ q: 3, r: 0 }, 'faro'))
})

test('la pista de cada trío usa la mano y la esquina disponibles, y se revierte al deshacer', () => {
  const p = new Partida(14)
  p.place(centro, 'bosque')
  assert.deepEqual(objetivosActuales(p)[0].posibles, [])
  p.place(este, 'monte')
  const antes = p.save()
  const parque = objetivosActuales(p)[0]
  assert.deepEqual(parque.posibles, ['lago'])
  assert.equal(p.save(), antes)
  p.place({ q: 0, r: 1 }, 'lago')
  const sendero = objetivosActuales(p)[0]
  assert.equal(sendero.titulo, 'Sendero')
  assert.equal(sendero.progreso, 1)
  assert.deepEqual(sendero.posibles, ['refugio'])
  p.undo()
  assert.deepEqual(objetivosActuales(p)[0], parque)
})

test('Centro pide dos Casas distintas y en Clásico se marca como completado', () => {
  const p = new Partida(23, true)
  p.place(centro, 'pueblo')
  assert.deepEqual(objetivosActuales(p)[1].posibles, [])
  p.place(este, 'pueblo')
  assert.deepEqual(objetivosActuales(p)[1].posibles, ['soto'])
  p.place({ q: 0, r: 1 }, 'soto')
  const centroHecho = objetivosActuales(p)[1]
  assert.equal(centroHecho.titulo, 'Centro')
  assert.ok(centroHecho.completo)
  assert.deepEqual(centroHecho.posibles, [])
})

test('la vista previa de una cresta conectada se apoya al ras y conserva la escala del Mapa', () => {
  const cerro = new Group()
  assert.ok(levantar(cerro, 0, true))
  assert.ok(cerro.position.y > 0)
  assert.equal(levantar(cerro, 250, true), false)
  assert.equal(cerro.position.y, 0)
  assert.deepEqual(cerro.scale.toArray(), [1, 1, 1])
})

test('es posible completar los nueve tríos en un Mapa y jugar los 42 turnos', () => {
  const p = new Partida(14, false, true)
  const recorrido: [number, number, Pieza][] = [
    [0, 0, 'bosque'],
    [1, 0, 'monte'],
    [0, 1, 'lago'],
    [1, -1, 'refugio'],
    [2, -1, 'termas'],
    [-1, 1, 'linde'],
    [-1, 0, 'lago'],
    [-2, 1, 'pueblo'],
    [-1, 2, 'hosteria'],
    [0, 2, 'faro'],
    [-2, 0, 'pueblo'],
    [-3, 1, 'soto'],
    [-3, 0, 'mercado'],
    [-2, -1, 'chacra'],
  ]
  for (const [q, r, tipo] of recorrido) assert.ok(p.place({ q, r }, tipo))
  assert.deepEqual(p.logros, Array(9).fill(1))
  assert.ok(objetivosActuales(p).every((o) => o.completo && !o.posibles.length))
  const limite = TURNOS + PREMIO * paisajes.length
  assert.equal(p.restantes, limite - recorrido.length)
  for (let turno = recorrido.length; turno < limite; turno++) {
    const tipo = p.mano[0]
    const celda = p.abiertos.find((c) => p.calcular(c, tipo))
    assert.ok(celda && p.place(celda, tipo))
    assert.equal(p.restantes, limite - turno - 1)
    assert.deepEqual(p.nuevas, [])
  }
  assert.ok(p.fin)
  assert.equal(p.board.cells.size, limite)
  assert.deepEqual(estado(Partida.load(p.save())!), estado(p))
})

test('cada mano tiene tres opciones distintas y jugables hasta que se consume el último turno', () => {
  const rng = createRng(5234)
  const iniciales = new Set<Pieza>(['bosque', 'pueblo', 'monte', 'lago', 'soto', 'linde', 'pradera', 'turbal'])
  const vistas = new Set<Pieza>()
  for (let seed = 0; seed < 12; seed++) {
    const p = new Partida(seed)
    let anterior: Pieza[] = []
    let suma = 0
    let puentes = 0
    const logrados = paisajes.map(() => 0)
    while (!p.fin) {
      assert.ok(p.cells.length < TURNOS + TURNO_ESTRENO * paisajes.length + LIMITE_PUENTES)
      assert.equal(p.mano.length, 3)
      assert.equal(new Set(p.mano).size, 3)
      assert.notDeepEqual([...p.mano].sort(), [...anterior].sort())
      for (const tipo of p.mano) {
        vistas.add(tipo)
        if (!iniciales.has(tipo)) assert.ok(paisajes.some((meta, i) => meta.abre === tipo && logrados[i] > 0))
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
      if (premio.encajes >= 2 && !premio.cortes) puentes++
      assert.equal(p.puentes, puentes)
      const extras = TURNO_ESTRENO * logrados.filter(Boolean).length + Math.min(LIMITE_PUENTES, puentes)
      assert.equal(p.restantes, TURNOS - p.cells.length + extras)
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
  for (const tipo of iniciales) assert.ok(vistas.has(tipo))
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
    ...[termas, chacra, faro].flatMap((modelo) => [0, 1, 2].map((modo) => modelo(modo, modo))),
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

test('WFC conecta ambos extremos de cada camino y mantiene abiertas las entradas', () => {
  const tipos: Pieza[] = ['termas', 'chacra', 'faro']
  for (let s = 1; s <= 36; s++) {
    const b = new Partida(s).board
    const lugares = [centro, ...vecinas(centro)]
    lugares.forEach((c, i) => b.put(ficha(tipos[(i + s) % 3], s * 100 + i)!, 0, c))
    const planos = resolverParajes(b)
    assert.equal(planos.size, lugares.length)
    assert.deepEqual(planos, resolverParajes(b))
    for (const c of lugares) {
      const p = planos.get(id(c))!
      assert.equal(p.bordes[p.entrada], 1)
      vecinas(c).forEach((v, i) => {
        const otro = planos.get(id(v))
        if (otro) assert.equal(p.bordes[i], otro.bordes[(i + 3) % 6])
      })
      if (s === 1) {
        const g = construirParaje(p)
        for (const atributo of ['position', 'normal', 'color']) assert.ok(g.getAttribute(atributo).array.every(Number.isFinite))
        g.dispose()
      }
    }
  }
})

test('Invierno cubre el pueblo, preserva el agua y restaura la paleta original', () => {
  const raiz = new Group()
  const casa = new Mesh(civico()),
    lago = new Mesh(civico())
  lago.userData.agua = true
  raiz.add(casa, lago)
  const colores = (m: Mesh) => m.geometry.getAttribute('color').array
  const base = colores(casa).slice(),
    agua = colores(lago).slice()
  for (let i = 0; i < 2; i++) {
    nevar(raiz, true)
    assert.notDeepEqual(colores(casa), base)
    assert.deepEqual(colores(lago), agua)
    nevar(raiz, false)
    assert.deepEqual(colores(casa), base)
  }
  casa.geometry.dispose()
  lago.geometry.dispose()
})

test('WFC abre los frentes hacia el paisaje y unifica las cubiertas de barrios vecinos', () => {
  for (const [tipo, vecino] of [
    ['hosteria', 'lago'],
    ['mercado', 'soto'],
    ['refugio', 'monte'],
  ] as const) {
    const b = new Partida(13).board
    b.put(ficha(tipo, 121)!, 0, centro)
    const antes = resolver(b)
    assert.ok(antes.length && antes.every((h) => h.barrio?.tipo === tipo && h.barrio.modelo !== 1))
    b.put(ficha(vecino, 122)!, 0, este)
    const despues = resolver(b)
    assert.ok(despues.some((h) => h.barrio?.tipo === tipo && h.barrio.modelo === 1 && h.barrio.frente !== 0))
    assert.deepEqual(resolver(b.clone()), despues)
  }
  let compartidas = 0
  for (let i = 0; i < 12; i++) {
    const b = new Partida(i).board
    b.put(ficha('mercado', 200 + i)!, 0, centro)
    b.put(ficha('hosteria', 230 + i)!, 0, este)
    b.put(ficha('refugio', 260 + i)!, 0, norte)
    const casas = resolver(b)
    for (const a of casas)
      for (const otra of casas) {
        if (a === otra || a.esquina !== otra.esquina) continue
        compartidas++
        assert.equal(a.barrio!.cubierta, otra.barrio!.cubierta)
      }
  }
  assert.ok(compartidas > 0)
})

test('cada posición legal tiene el mismo toque y puntaje aunque quede detrás de un cerro', () => {
  const partida = new Partida(14)
  assert.ok(partida.place(centro, 'bosque'))
  assert.ok(partida.place(este, 'monte'))
  const camara = new Camara()
  camara.setCells(partida.cells)
  camara.resize(390, 844)
  const lugares = partida.abiertos
  const puntos = new Map(lugares.map((cell) => [id(cell), partida.calcular(cell, 'lago')!.puntos]))
  for (const [dx, dy] of [
    [0, 0],
    [24, -173],
    [12, -95],
    [66, 74],
    [129, 108],
    [-194, 211],
  ]) {
    camara.orbit(dx, dy)
    camara.update()
    const g = proyectarGuias(camara, lugares, puntos, false)
    assert.equal(g.length, 8)
    assert.equal(g.filter((p) => p.puntos === 60).length, 2)
    for (const marca of g) {
      assert.equal(tocarGuia(g, marca)?.cell, marca.cell)
      const preview = proyectarGuias(camara, lugares, puntos, false, marca.cell)
      const seleccion = tocarGuia(preview, marca)
      assert.ok(seleccion?.elegida)
      assert.equal(seleccion.cell, marca.cell)
      assert.equal(seleccion.puntos, puntos.get(id(marca.cell)))
    }
  }
})

test('el puntaje flotante deja visibles las otras jugadas en cada ángulo', () => {
  const camara = new Camara()
  camara.setCells([centro, este])
  camara.resize(1152, 720)
  const libres = [...vecinas(centro).filter((c) => id(c) !== id(este)), ...vecinas(este).filter((c) => c.q > 0 && c.q + c.r > 0)]
  const puntos = new Map(libres.map((c) => [id(c), 60]))
  for (let i = 0; i < 24; i++) {
    camara.orbit(72, i === 0 ? -1000 : i === 12 ? 1000 : 0)
    camara.update()
    const marcas = proyectarGuias(camara, libres, puntos, false)
    for (const activa of marcas) {
      const p = ubicarEtiqueta(camara, marcas, activa.cell, 160)
      assert.ok(p)
      for (const otra of marcas) {
        if (otra === activa) continue
        assert.ok(Math.abs(p.x - otra.x) > 80 + otra.radio || Math.abs(p.y - otra.y) > 15 + otra.radio)
      }
    }
  }
})

test('los marcadores de una fila muy inclinada se separan sin perder opciones ni invadir los controles', () => {
  const fila = Array.from({ length: 13 }, (_, i) => ({ q: i - 6, r: 0 }))
  const ocupadas = new Set(fila.map(id))
  const libres = [
    ...new Map(
      fila
        .flatMap(vecinas)
        .filter((c) => !ocupadas.has(id(c)))
        .map((c) => [id(c), c]),
    ).values(),
  ]
  const puntos = new Map(libres.map((c, i) => [id(c), i % 3 ? 10 : 60]))
  for (const [ancho, alto] of [
    [320, 568],
    [678, 375],
  ]) {
    const camara = new Camara()
    camara.setCells(fila)
    camara.resize(ancho, alto)
    camara.orbit(0, -1000)
    for (let giro = 0; giro < 36; giro++) {
      camara.orbit((Math.min(ancho, alto) * Math.PI) / 18 / 3.25, 0)
      camara.update()
      const g = proyectarGuias(camara, libres, puntos, false)
      assert.equal(g.length, libres.length)
      const { left, top, right, bottom } = camara.area
      for (let i = 0; i < g.length; i++) {
        const p = g[i]
        assert.ok(Math.min(p.x - left, right - p.x, p.y - top, bottom - p.y) >= p.radio)
        assert.equal(tocarGuia(g, p), p)
        for (let j = 0; j < i; j++) {
          assert.ok(Math.hypot(p.x - g[j].x, p.y - g[j].y) >= p.radio + g[j].radio)
        }
      }
    }
  }
})

test('el acercamiento al barrio se puede revertir sin cambiar los lugares de una ficha restringida', () => {
  const p = new Partida(14)
  for (const [q, r, k] of [
    [0, 0, 'bosque'],
    [1, 0, 'monte'],
    [0, 1, 'lago'],
    [1, -1, 'refugio'],
    [2, -1, 'termas'],
  ] as const)
    assert.ok(p.place({ q, r }, k))
  const camara = new Camara()
  camara.setCells(p.cells)
  camara.resize(390, 844)
  const libres = p.abiertos.filter((c) => p.calcular(c, 'linde'))
  const revisar = () => {
    camara.update()
    return proyectarGuias(camara, libres, new Map(), false).map((g) => id(g.cell))
  }
  assert.ok(libres.length)
  assert.deepEqual(revisar(), libres.map(id))
  camara.focus(este)
  assert.ok(revisar().length < libres.length)
  camara.map()
  assert.deepEqual(revisar(), libres.map(id))
})

const pantallas = [
  [320, 568],
  [390, 844],
  [568, 320],
  [678, 375],
  [1366, 768],
]
const linea = Array.from({ length: 13 }, (_, i) => ({ q: 0, r: i - 6 }))
function comprobarBorde(cam: Camara, mapa: Axial[]) {
  cam.update()
  const { left, right, top, bottom } = cam.area
  for (const cell of mapa.length ? mapa : [centro]) {
    for (let lado = 0; lado < 6; lado++) {
      const p = cam.project(world(neighbor(cell, lado), MAR))
      assert.ok(p.visible && Math.min(p.x - left, right - p.x, p.y - top, bottom - p.y) >= 20.999)
    }
  }
}
for (const vista of ['map', 'home'] as const)
  test(
    (vista === 'map' ? 'Mapa' : 'Cordillera') + ' conserva todos los bordes jugables al girar e inclinar en vertical y horizontal',
    () => {
      for (const [w, h] of pantallas)
        for (const mapa of [[], hexRegion(3), linea]) {
          const cam = new Camara()
          cam.setCells(mapa)
          cam.resize(w, h)
          cam[vista]()
          comprobarBorde(cam, mapa)
          const paso = (Math.min(w, h) * Math.PI) / 60 / 3.25
          for (let i = 0; i < 120; i++) {
            cam.orbit(paso, i === 30 ? -1000 : i === 90 ? 1000 : 0)
            assert.equal(cam.currentView, vista)
            comprobarBorde(cam, mapa)
          }
        }
    },
  )
test('Al ampliar el Mapa se conserva el giro y al acercarse se libera el encuadre', () => {
  const cam = new Camara()
  cam.resize(390, 844)
  cam.orbit(78, -20)
  const giro = cam.yaw,
    inclinacion = cam.tilt
  for (const cell of linea) {
    const mapa = linea.slice(0, linea.indexOf(cell) + 1)
    cam.setCells(mapa)
    cam.ajustar()
    comprobarBorde(cam, mapa)
    assert.equal(cam.yaw, giro)
    assert.equal(cam.tilt, inclinacion)
  }
  cam.resize(844, 390)
  comprobarBorde(cam, linea)
  assert.equal(cam.yaw, giro)
  const punto = { x: 275, y: 193 }
  cam.pan(punto, punto, 2)
  const cerca = cam.distance
  cam.orbit(160, -5)
  cam.ajustar()
  assert.equal(cam.currentView, null)
  assert.equal(cam.distance, cerca)
  cam.map()
  comprobarBorde(cam, linea)
})

test('la arboleda repite la misma Semilla y apoya cada árbol sobre la superficie modelada', () => {
  const cell = { q: 2, r: -1 }
  const material = new MeshLambertMaterial()
  for (const tipo of ['bosque', 'monte'] as const) {
    const b = new Partida().board
    b.put(ficha(tipo, 91)!, 0, cell)
    const generar = () => {
      const grupo = maqueta(b, cell, 'bariloche', material)
      const mallas: Mesh[] = []
      grupo.traverse((o) => {
        if (o instanceof Mesh) mallas.push(o)
      })
      const suelo = mallas.find((m) => m.geometry.index)!.geometry.getAttribute('position')
      const puntos = Array.from({ length: suelo.count }, (_, i) => new Vector3().fromBufferAttribute(suelo, i))
      const g = mallas.find((m) => m.geometry.userData.arboles)!.geometry
      const arboles: { inicio: number; fin: number; x: number; y: number; z: number }[] = g.userData.arboles
      const vertices = g.getAttribute('position').array
      assert.ok(arboles.length > 0)
      let anterior = 0
      for (const { inicio, fin, x, y, z } of arboles) {
        assert.equal(inicio, anterior)
        assert.ok(fin > inicio && fin * 3 <= vertices.length)
        const pie = new Vector3(x, y, z)
        assert.ok(puntos.some((p) => p.distanceTo(pie) < 1e-5))
        anterior = fin
      }
      release(grupo)
      return { arboles, vertices }
    }
    const sola = generar()
    assert.deepEqual(generar(), sola)
    if (tipo === 'bosque') {
      b.put(ficha('monte', 92)!, 0, neighbor(cell, 0))
      const lugares = (a: typeof sola) => a.arboles.map(({ x, z }) => [x, z])
      assert.deepEqual(lugares(generar()), lugares(sola))
    }
  }
  material.dispose()
})

test('al finalizar o cancelar el asiento se restauran la ficha y todos los vértices del bosque', () => {
  const b = new Partida().board
  b.put(ficha('bosque', 41)!, 0, este)
  const material = new MeshLambertMaterial()
  const grupo = maqueta(b, este, 'lacar', material)
  grupo.position.y = 0.17
  const posicion = grupo.position.clone()
  const mallas: Mesh[] = []
  grupo.traverse((o) => {
    if (o instanceof Mesh && o.geometry.userData.arboles) mallas.push(o)
  })
  assert.equal(mallas.length, 1)
  const vertices = mallas[0].geometry.getAttribute('position')
  const originales = vertices.array.slice()
  const asiento = new Asiento()
  for (const gesto of ['colocar', 'apoyar', 'confirmar', 'brisa'] as const) {
    for (const cancelar of [false, true]) {
      if (gesto === 'brisa') asiento.brisa(grupo, 1000)
      else asiento.iniciar([grupo], 1000, gesto)
      assert.ok(asiento.tick(1120))
      assert.equal(grupo.position.y === posicion.y, gesto === 'brisa')
      assert.notDeepEqual(vertices.array, originales)
      if (cancelar) asiento.terminar()
      else asiento.tick(2000)
      assert.equal(asiento.tick(2100), false)
      assert.deepEqual(grupo.position, posicion)
      assert.deepEqual(vertices.array, originales)
    }
  }
  release(grupo)
  material.dispose()
})

test('las doce fichas tienen una maqueta con datos finitos y la vista previa no altera el Mapa', () => {
  const tipos: Pieza[] = [
    'pueblo',
    'bosque',
    'monte',
    'soto',
    'linde',
    'lago',
    'refugio',
    'mercado',
    'hosteria',
    'termas',
    'chacra',
    'faro',
  ]
  const material = new MeshLambertMaterial()
  for (const tipo of tipos) {
    const b = new Partida().board
    b.put(ficha(tipo === 'linde' || tipo === 'faro' ? 'lago' : 'pueblo', 24)!, 0, centro)
    b.put(ficha(tipo, 25)!, 0, este)
    const antes = structuredClone([b.cells, b.villages, b.linked])
    const grupo = maqueta(b, este, 'bariloche', material)
    assert.deepEqual(grupo.position, world(este))
    grupo.updateMatrixWorld()
    let mallas = 0
    grupo.traverse((o) => {
      assert.ok(o.matrixWorld.elements.every(Number.isFinite), tipo)
      if (!(o instanceof Mesh)) return
      mallas++
      const geo: Mesh['geometry'] = o.geometry
      const n = geo.getAttribute('position').count
      assert.ok(n > 0, tipo)
      for (const atributo of ['position', 'normal', 'color']) {
        const a = geo.getAttribute(atributo)
        assert.equal(a.count, n, tipo)
        assert.ok(a.array.every(Number.isFinite), tipo)
      }
    })
    assert.ok(mallas > 0, tipo)
    release(grupo)
    assert.deepEqual([b.cells, b.villages, b.linked], antes, tipo)
  }
  material.dispose()
})

const superficie = (g: Group) => (g.children[0] as Mesh).geometry
function actualizarRelieve(mapa: Landscape, b: Partida['board']) {
  mapa.art = arteDelMapa(b, 'bariloche', [])
  const tierra = sinLagos(b)
  mapa.sync(tierra)
  for (const { cell } of tierra.cells.values()) pintarCorte(mapa.at(cell)!)
}

// Los vértices del borde sobresalen unos milímetros para cubrir la junta.
// Ordenarlos con la tangente permite comparar las dos caras punto a punto.
function perfil(g: Group, lado: number) {
  const [nx, nz] = dirOf(lado)
  const geo = superficie(g)
  const pos = geo.getAttribute('position')
  const borde = []
  for (let i = 0; i < pos.count; i++) {
    const p = new Vector3().fromBufferAttribute(pos, i)
    if (p.x * nx + p.z * nz < APOTHEM - 0.001) continue
    const normal = new Vector3().fromBufferAttribute(geo.getAttribute('normal'), i)
    const color = new Vector3().fromBufferAttribute(geo.getAttribute('color'), i)
    borde.push({ i, p, normal, color, t: p.x * nz - p.z * nx })
  }
  return borde.sort((a, b) => a.t - b.t)
}

// Para formar un cordón debe existir un recorrido por la propia malla
// desde la cumbre hasta cada paso sin volver a la altura del valle.
function cresta(g: Group) {
  const geo = superficie(g)
  const pos = geo.getAttribute('position')
  const indices = geo.index!.array
  const vecinos = Array.from({ length: pos.count }, () => new Set<number>())
  for (let i = 0; i < indices.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      const a = indices[i + k],
        b = indices[i + ((k + 1) % 3)]
      vecinos[a].add(b)
      vecinos[b].add(a)
    }
  }
  let cima = 0
  for (let i = 1; i < pos.count; i++) if (pos.getY(i) > pos.getY(cima)) cima = i
  const alcanzables = new Set([cima])
  for (const i of alcanzables) for (const j of vecinos[i]) if (pos.getY(j) > 0.6) alcanzables.add(j)
  return alcanzables
}

test('el Cerro aislado cambia de silueta con la Semilla y mantiene los bordes bajos', () => {
  const mapa = new Landscape()
  const generar = (semilla: number) => {
    const b = new Partida().board
    b.put(ficha('monte', semilla * 300 + 150)!, 0, centro)
    actualizarRelieve(mapa, b)
    const grupo = mapa.at(centro)!
    const p = superficie(grupo).getAttribute('position')
    for (let lado = 0; lado < 6; lado++) assert.ok(perfil(grupo, lado).every(({ p }) => p.y < 0.6))
    return Array.from({ length: p.count }, (_, i) => p.getY(i))
  }
  const primero = generar(1)
  const alturas = Array.from({ length: 12 }, (_, i) => Math.max(...generar(i + 1)))
  assert.ok(alturas.every((h) => h > 1.5 && h <= 4.5))
  assert.ok(Math.max(...alturas) - Math.min(...alturas) > 0.5)
  assert.deepEqual(generar(1), primero)
  release(mapa.group)
})

test('el dado ofrece seis Cerros sin alterar el paso, el puntaje ni el desbloqueo de Parque', () => {
  const p = new Partida(11)
  // El arroyo desemboca en el Lago y el paso deja libre el vértice de Parque.
  assert.ok(p.place(neighbor(centro, 3), 'bosque', 0, 3))
  assert.ok(p.place(neighbor(centro, 4), 'lago', 0, 2))
  assert.ok(p.place(neighbor(centro, 5), 'monte', 0, 1))
  assert.equal(p.calcular(centro, 'monte')?.cortes, 0)
  const mapa = new Landscape()
  const siluetas: number[][] = []
  let paso: ReturnType<typeof perfil> | undefined
  let resultado: ReturnType<typeof estado> | undefined
  for (const n of [-1, 0.5, 24]) assert.ok(!p.place(centro, 'monte', n))
  for (let n = 0; n < 6; n++) {
    assert.ok(p.place(centro, 'monte', n))
    assert.equal(p.logros[0], 1)
    assert.ok(p.mano.includes('refugio'))
    resultado ??= estado(p)
    assert.deepEqual(estado(p), resultado)
    const recuperada = Partida.load(p.save())!
    assert.deepEqual(recuperada.board.get(centro), p.board.get(centro))
    actualizarRelieve(mapa, recuperada.board)
    const grupo = mapa.at(centro)!
    const pos = superficie(grupo).getAttribute('position')
    const alturas = Array.from({ length: pos.count }, (_, i) => pos.getY(i))
    for (const otra of siluetas) assert.ok(otra.some((h, i) => Math.abs(h - alturas[i]) > 0.25))
    siluetas.push(alturas)
    paso ??= perfil(grupo, 5)
    assert.deepEqual(perfil(grupo, 5), paso)
    assert.ok(p.undo())
  }
  release(mapa.group)
})

test('las crestas cruzan tramos rectos, curvas y bifurcaciones sin cortes de altura, luz ni color', () => {
  const medio = { q: 2, r: -4 }
  for (const lados of [
    [0, 3],
    [0, 2],
    [1, 3, 5],
    [0, 1, 2, 3, 4, 5],
  ]) {
    const b = new Partida().board
    b.put(ficha('monte', 243)!, 0, medio)
    for (const lado of lados) b.put(ficha('monte', 391 + lado)!, 0, neighbor(medio, lado))
    const mapa = new Landscape()
    actualizarRelieve(mapa, b)
    const grupo = mapa.at(medio)!
    const cumbre = cresta(grupo)
    const pared = (grupo.children[1] as Mesh).geometry.getAttribute('position')
    const labio = Array.from({ length: pared.count / 6 }, (_, i) => new Vector3().fromBufferAttribute(pared, i * 6))
    for (const lado of lados) {
      const vecino = mapa.at(neighbor(medio, lado))!
      const otraCumbre = cresta(vecino)
      const a = perfil(grupo, lado)
      const b = perfil(vecino, lado + 3).reverse()
      assert.equal(a.length, b.length)
      assert.ok(
        a.some(({ i, p }, j) => p.y > 1 && cumbre.has(i) && otraCumbre.has(b[j].i)),
        'paso elevado en el lado ' + lado,
      )
      for (const [j, { p, normal, color }] of a.entries()) {
        assert.ok(Math.abs(p.y - b[j].p.y) < 1e-4)
        assert.ok(normal.distanceTo(b[j].normal) < 1e-4)
        assert.ok(Math.abs(normal.length() - 1) < 1e-4)
        assert.ok(color.distanceTo(b[j].color) < 1e-4)
        assert.ok(
          labio.some((q) => p.distanceTo(q) < 0.006),
          'la pared sigue la cresta al levantar la ficha',
        )
      }
    }
    release(mapa.group)
  }
})

test('la vista previa del Cerro coincide con la jugada y deshacer devuelve el perfil anterior', () => {
  const p = new Partida(1)
  const oeste = neighbor(centro, 3)
  assert.ok(p.place(oeste, 'bosque') && p.place(centro, 'monte'))
  const mapa = new Landscape()
  actualizarRelieve(mapa, p.board)
  const anterior = superficie(mapa.at(centro)!).getAttribute('position').array.slice()
  const bosque = perfil(mapa.at(oeste)!, 0)
  const material = new MeshLambertMaterial()
  const previa = maqueta(p.preview(este, 'monte'), este, 'bariloche', material)
  assert.ok(p.place(este, 'monte'))
  actualizarRelieve(mapa, p.board)
  const conectado = superficie(mapa.at(centro)!).getAttribute('position').array.slice()
  assert.notDeepEqual(conectado, anterior)
  assert.deepEqual(perfil(mapa.at(oeste)!, 0), bosque)
  for (const nombre of ['position', 'normal', 'color'])
    assert.deepEqual(
      superficie(mapa.at(este)!).getAttribute(nombre).array,
      superficie(previa.children[0] as Group).getAttribute(nombre).array,
    )
  assert.ok(p.undo())
  actualizarRelieve(mapa, p.board)
  assert.deepEqual(superficie(mapa.at(centro)!).getAttribute('position').array, anterior)
  assert.ok(p.redo())
  actualizarRelieve(mapa, p.board)
  assert.deepEqual(superficie(mapa.at(centro)!).getAttribute('position').array, conectado)
  release(previa)
  release(mapa.group)
  material.dispose()
})

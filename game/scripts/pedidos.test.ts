import assert from 'node:assert/strict'
import test from 'node:test'
import { neighbor } from '../src/shared/hex.ts'
import { createRng } from '../src/shared/random.ts'
import { Board } from '../demos/05-juego/rules.ts'
import { conexiones, type Patron } from '../demos/09-dos-lagos/conexiones.ts'
import { Partida, ORIGEN, ficha, vecinas, tipoDe, type Pieza } from '../demos/09-dos-lagos/partida.ts'
import {
  PUNTOS_PEDIDO,
  cerrarPedidos,
  formaTrio,
  renovarPedidos,
  VIGENCIA_PEDIDO,
  type Pedido,
} from '../demos/09-dos-lagos/pedidos.ts'

function esquina(a: Pieza, b: Pieza, mano: Pieza[], ruta = 0, patron: Patron = 'libre') {
  const board = new Board(createRng(2))
  const poner = (t: Pieza, i: number, traza: Patron) => {
    const def = { ...ficha(t, i)!, patron: traza, rumbo: 3 }
    board.put(def, 0, neighbor(ORIGEN, i))
  }
  poner(a, 0, patron)
  poner(b, 1, 'libre')
  const logros = Array.from({ length: 9 }, (_, i) => Number(i % 3 === ruta))
  return {
    board,
    abiertos: [ORIGEN],
    logros,
    mano,
    trazas: new Map<Pieza, Patron>(mano.map((t) => [t, 'libre'])),
    puertos: new Set<string>(),
    plazas: new Set<string>(),
    costas: new Set<string>(),
    restantes: 12,
  }
}

const firma = (p: Pedido) => [...p.trio].sort().join('/')

test('Solo un sello abre un pedido. Depende de la pareja expuesta y no de la jugada que ya hiciste', () => {
  const e = esquina('bosque', 'monte', ['lago'])
  const sinSello = { ...e, logros: [1, 0, 0, 1, 0, 0, 0, 0, 0] }
  assert.deepEqual(renovarPedidos(sinSello, [], [], 17), [])
  const pedidos = renovarPedidos(e, [], [], 17)
  assert.deepEqual(pedidos, renovarPedidos(e, [], [], 17))
  assert.equal(pedidos.length, 1)
  const [p] = pedidos
  assert.equal(p.ruta, 0)
  assert.equal(p.desde, 2)
  assert.ok(p.trio.includes('monte') && p.trio.includes('bosque'))
  assert.ok(!p.trio.includes('lago')) // Parque ya es parte de la ruta
  assert.deepEqual(renovarPedidos(e, pedidos, [], 17), pedidos)
  assert.notEqual(firma(renovarPedidos(e, pedidos, pedidos, 17)[0]), firma(p))
  assert.deepEqual(renovarPedidos({ ...e, restantes: 0 }, pedidos, [], 17), [])
})

test('Los pedidos se renuevan a las seis jugadas o al tapar su última esquina', () => {
  const e = esquina('pueblo', 'pueblo', ['lago', 'monte', 'bosque'], 1)
  const [p] = renovarPedidos(e, [], [], 3)
  for (let i = 0; i < VIGENCIA_PEDIDO; i++) {
    assert.deepEqual(renovarPedidos(e, [p], [], 3), [p])
    e.board.put(ficha('monte', 20 + i)!, 0, { q: 3, r: i })
  }
  const [relevo] = renovarPedidos(e, [p], [], 3)
  assert.notEqual(firma(relevo), firma(p))
  assert.equal(relevo.desde, p.desde + VIGENCIA_PEDIDO)
  const otro = esquina('bosque', 'lago', ['bosque', 'lago', 'pueblo'], 1)
  const [cambio] = renovarPedidos(otro, [p], [], 3)
  assert.ok(cambio.trio.includes('bosque') && cambio.trio.includes('lago'))
  assert.deepEqual(renovarPedidos({ ...otro, abiertos: [] }, [cambio], [], 3), [])
})

test('Tres sellos producen tres alternativas distintas, factibles con la última mano', () => {
  const e = esquina('bosque', 'monte', ['monte', 'bosque', 'pueblo'])
  e.logros.fill(1)
  e.restantes = 1
  const pedidos = renovarPedidos(e, [], [], 99)
  assert.deepEqual(
    pedidos.map((p) => p.ruta),
    [0, 1, 2],
  )
  assert.equal(new Set(pedidos.map(firma)).size, 3)
  const lados = vecinas(ORIGEN).map((c) => tipoDe(e.board.get(c)?.def))
  for (const p of pedidos) assert.ok(e.mano.some((t) => cerrarPedidos(pedidos, t, lados, 0).includes(p)))
})

test('Última mano: la calle tiene que entrar con un giro real, sin cortar otro lado', () => {
  const e = esquina('pueblo', 'bosque', ['monte', 'lago', 'pueblo'], 1, 'recta')
  e.restantes = 1
  assert.deepEqual(renovarPedidos(e, [], [], 12), [])
  e.trazas.set('monte', 'recta')
  const pedidos = renovarPedidos(e, [], [], 12)
  assert.equal(pedidos.length, 1)
  const vecinos = vecinas(ORIGEN).map((c) => e.board.get(c))
  const lados = vecinos.map((v) => tipoDe(v?.def))
  for (let g = 0; g < 3; g++) {
    const c = conexiones('monte', 'recta', g, vecinos)
    assert.equal(cerrarPedidos(pedidos, 'monte', lados, c.cortes).length, Number(g === 0))
  }
})

test('Nunca se pide una especial bloqueada o una ficha sin lugar para ese Muelle, Plaza o Faro', () => {
  for (const [t, lugares] of [
    ['linde', 'puertos'],
    ['soto', 'plazas'],
    ['faro', 'costas'],
  ] as const) {
    const e = esquina('lago', 'monte', [t], 2)
    e.restantes = 1
    e[lugares].add('2,1')
    assert.deepEqual(renovarPedidos(e, [], [], 54), [])
    e[lugares].add('0,0')
    const [p] = renovarPedidos(e, [], [], 54)
    assert.ok(p.trio.includes(t))
    if (t === 'faro') {
      e.logros[5] = 0
      assert.deepEqual(renovarPedidos(e, [p], [], 54), [])
    }
  }
})

test('Se cobra una vez por pedido aun cerrando varias esquinas. La contigüidad incluye los lados 5 y 0', () => {
  const p: Pedido = { ruta: 1, titulo: 'Caserío', trio: ['pueblo', 'pueblo', 'bosque'], desde: 5 }
  assert.deepEqual(cerrarPedidos([p], 'bosque', ['pueblo', 'pueblo', 'pueblo'], 0), [p])
  assert.ok(formaTrio(p.trio, 'pueblo', ['pueblo', undefined, undefined, undefined, undefined, 'bosque']))
  assert.ok(!formaTrio(p.trio, 'bosque', ['pueblo', undefined, 'pueblo']))
  assert.ok(!formaTrio(p.trio, 'pueblo', ['bosque', 'bosque']))
  assert.deepEqual(cerrarPedidos([p], 'bosque', ['pueblo', 'pueblo'], 1), [])
})

test('Un pedido real sobrevive al dado, la vista previa, deshacer, guardar y rehacer', () => {
  const p = new Partida(9)
  for (const [q, r, t, giro] of [
    [0, 0, 'pueblo', 0],
    [1, 0, 'soto', -1],
    [0, 1, 'pueblo', 5],
    [1, -1, 'mercado', -1],
    [0, -1, 'chacra', -1],
  ] as const)
    assert.ok(p.place({ q, r }, t, 0, giro))
  const pedidos = p.pedidos
  assert.equal(pedidos.length, 1)
  assert.equal(pedidos[0].ruta, 1)
  assert.ok(p.setDesign(ORIGEN, 2))
  const c = { q: -1, r: 1 }
  const premio = p.calcular(c, 'bosque', 1)!
  p.preview(c, 'bosque', 0, 1)
  assert.deepEqual(p.pedidos, pedidos)
  assert.equal(p.entregas, 0)
  assert.deepEqual(premio.pedidos, pedidos)
  assert.equal(premio.puntos, 10 + PUNTOS_PEDIDO)
  const anteriores = p.puntos
  assert.ok(p.place(c, 'bosque', 0, 1))
  assert.equal(p.entregas, 1)
  assert.equal(p.puntos, anteriores + premio.puntos)
  const siguientes = p.pedidos
  assert.notEqual(firma(siguientes[0]), firma(pedidos[0]))
  assert.ok(p.undo())
  const copia = Partida.load(p.save())!
  assert.deepEqual(copia.pedidos, pedidos)
  assert.equal(copia.entregas, 0)
  assert.ok(copia.redo())
  assert.deepEqual(copia.pedidos, siguientes)
  assert.equal(copia.entregas, 1)
  assert.equal(copia.puntos, anteriores + premio.puntos)
})

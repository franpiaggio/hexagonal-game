import assert from 'node:assert/strict'
import test from 'node:test'
import { Board } from '../demos/05-juego/rules.ts'
import { conexiones, type Patron } from '../demos/09-dos-lagos/conexiones.ts'
import { ficha, ORIGEN, vecinas, type Pieza } from '../demos/09-dos-lagos/partida.ts'
import { casasConServicio } from '../demos/09-dos-lagos/regiones.ts'
import { createRng } from '../src/shared/random.ts'

function poner(b: Board, q: number, r: number, t: Pieza, patron?: Patron, rumbo = 0) {
  const def = { ...ficha(t, b.cells.size + 1)!, patron, rumbo }
  b.put(def, 0, { q, r })
}
function servicio(b: Board, t: Pieza, patron?: Patron, giro = 0) {
  const vecinos = vecinas(ORIGEN).map((c) => b.get(c))
  const { caminos } = conexiones(t, patron, giro, vecinos)
  return casasConServicio(b, t, vecinos, caminos)
}

test('Cada destino sirve sólo a las Casas con una calle alineada', () => {
  const b = new Board(createRng(1))
  poner(b, 1, 0, 'pueblo', 'recta')
  poner(b, 2, 0, 'pueblo', 'recta')
  poner(b, -1, 0, 'pueblo', 'libre')
  poner(b, 0, 1, 'pueblo', 'recta')
  for (const t of ['soto', 'refugio', 'mercado', 'linde', 'hosteria'] as const) assert.equal(servicio(b, t), 2)
  assert.equal(servicio(b, 'pueblo', 'recta'), 0)
  assert.equal(servicio(b, 'monte', 'recta'), 0)
})

test('Una Pradera o un Cerro bien girado conectan un barrio con otro que ya tiene destino', () => {
  const b = new Board(createRng(2))
  poner(b, -2, 0, 'soto')
  poner(b, -1, 0, 'pueblo', 'recta')
  poner(b, 1, 0, 'pueblo', 'recta')
  poner(b, 2, 0, 'pueblo', 'recta')
  for (const t of ['pradera', 'monte'] as const) {
    assert.equal(servicio(b, t, 'recta', 1), 0)
    assert.equal(servicio(b, t, 'recta'), 2)
  }
  assert.equal(servicio(b, 'pueblo', 'recta'), 3)
  assert.equal(servicio(b, 'pueblo', 'libre', -1), 0)
  poner(b, 3, 0, 'linde')
  assert.equal(servicio(b, 'monte', 'recta'), 0)
  assert.equal(servicio(b, 'mercado'), 0)
  assert.equal(servicio(b, 'pueblo', 'recta'), 1)
})

test('Dos entradas al mismo barrio circular cuentan una vez y no vuelven a cobrar por otro destino', () => {
  const b = new Board(createRng(3))
  poner(b, 1, 0, 'pueblo', 'curva', 3)
  poner(b, 2, -1, 'pueblo', 'curva', 2)
  poner(b, 2, -2, 'pueblo', 'cruce', 1)
  poner(b, 1, -2, 'pueblo', 'curva', 0)
  poner(b, 0, -1, 'pueblo', 'curva', 5)
  assert.equal(servicio(b, 'soto'), 5)
  assert.equal(servicio(b, 'soto'), 5)
  assert.equal(b.cells.size, 5)
  poner(b, 3, -3, 'mercado')
  assert.equal(servicio(b, 'soto'), 0)
})

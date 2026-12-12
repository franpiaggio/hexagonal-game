import assert from 'node:assert/strict'
import test from 'node:test'
import { neighbor } from '../src/shared/hex.ts'
import { nombreBarrio, nombreVivienda, resolver } from '../demos/09-dos-lagos/barrios.ts'
import { Partida, ficha, id, ORIGEN, type Pieza } from '../demos/09-dos-lagos/partida.ts'
import { modeloCasa } from '../demos/09-dos-lagos/obras.ts'

const este = neighbor(ORIGEN, 0)

test('una casa suelta crece al abrir la calle y recupera el diseño y los pisos al deshacer', () => {
  for (const editar of [false, true]) {
    const p = new Partida(23)
    assert.ok(p.place(ORIGEN, 'pueblo'))
    const [casa] = resolver(p.board)
    assert.equal(resolver(p.board).length, 1)
    if (editar) {
      assert.ok(p.setFloor(ORIGEN, casa.sector, 4))
      assert.deepEqual(resolver(p.board)[0].vivienda, casa.vivienda)
    }
    const inicial = resolver(p.board)
    const previa = resolver(p.preview(este, 'pueblo'))
    assert.deepEqual(resolver(p.board), inicial)
    assert.ok(p.place(este, 'pueblo'))
    assert.deepEqual(resolver(p.board), previa)
    const crecido = previa.filter((e) => id(e.cell) === id(ORIGEN))
    assert.ok(crecido.length >= 4 && crecido.some((e) => e.ala))
    assert.equal(nombreBarrio(crecido), 'Casas en calle')
    if (editar) assert.equal(crecido.find((e) => e.sector === casa.sector)?.pisos, 4)
    assert.ok(p.undo())
    assert.deepEqual(resolver(p.board), inicial)
    assert.ok(p.redo())
    assert.deepEqual(resolver(Partida.load(p.save())!.board), previa)
  }
})

test('el dado ofrece una, dos o tres casas y preserva cada solar editado', () => {
  const p = new Partida(23)
  const estado = [p.mano, p.puntos, p.moves]
  for (let i = 0; i < 6; i++) assert.equal(resolver(p.preview(ORIGEN, 'pueblo', i)).length, (i % 3) + 1)
  assert.deepEqual([p.mano, p.puntos, p.moves], estado)
  assert.ok(p.place(ORIGEN, 'pueblo', 2))
  const casas = resolver(p.board)
  for (const e of casas) assert.ok(p.setFloor(ORIGEN, e.sector, 3))
  assert.ok(p.setDesign(ORIGEN, 0))
  const nuevas = resolver(p.board)
  for (const casa of casas) assert.equal(nuevas.find((e) => e.sector === casa.sector)?.pisos, 3)
})

test('cada vecino pide una fachada compatible y un cambio distante conserva las casas existentes', () => {
  const contexto: [Pieza, string][] = [
    ['bosque', 'Cabaña'],
    ['lago', 'Casa de costa'],
    ['monte', 'Alpina'],
    ['soto', 'Almacén'],
    ['termas', 'Casa de piedra'],
    ['chacra', 'Casa en L'],
  ]
  for (const [entorno, nombre] of contexto)
    for (let dir = 0; dir < 6; dir++) {
      const b = new Partida().board
      b.put(ficha('pueblo', 171)!, 0, ORIGEN)
      b.put(ficha(entorno, 195)!, 0, neighbor(ORIGEN, dir))
      const previa = resolver(b)
      assert.equal(nombreVivienda(previa[0]), nombre)
      b.put(ficha('pueblo', 173)!, 0, neighbor(neighbor(ORIGEN, dir), dir))
      assert.deepEqual(
        resolver(b).filter((e) => id(e.cell) === id(ORIGEN)),
        previa,
      )
    }
})

test('el WFC separa frentes vecinos, reserva la calle y genera nueve volúmenes con mallas válidas', () => {
  const tipos = new Set<string>()
  for (let i = 0; i < 90; i++) {
    const b = new Partida().board
    b.put(ficha('pueblo', 150, i)!, 0, ORIGEN)
    if (i % 4 === 1) b.put(ficha('lago', 200)!, 0, este)
    if (i % 4 === 2) b.put(ficha('soto', 210)!, 0, este)
    const casas = resolver(b)
    for (const e of casas) {
      const v = e.vivienda!
      tipos.add(v.tipo)
      for (const otra of casas) {
        if ((otra.sector - e.sector + 6) % 6 !== 1) continue
        assert.notEqual(v.tipo, otra.vivienda!.tipo)
        assert.notEqual(v.pintura, otra.vivienda!.pintura)
      }
      const g = modeloCasa(e)
      for (const a of ['position', 'normal', 'color']) assert.ok(g.getAttribute(a).array.every(Number.isFinite))
      const p = g.getAttribute('position'),
        c = Math.cos(e.casa.angle),
        s = Math.sin(e.casa.angle)
      for (let j = 0; j < p.count; j++) {
        const x = p.getX(j) - e.x,
          z = p.getZ(j) - e.z
        const radial = 1.2 - x * s - z * c,
          lateral = x * c - z * s
        const distancia = radial * 0.5 - (Math.abs(lateral) * Math.sqrt(3)) / 2
        assert.ok(distancia > 0.125, v.tipo)
      }
      g.dispose()
    }
  }
  assert.equal(tipos.size, 9)
})

import assert from 'node:assert/strict'
import test from 'node:test'
import { Vector3, BufferGeometry } from 'three'
import { neighbor } from '../src/shared/hex.ts'
import { fieldOf } from '../demos/05-juego/terrain.ts'
import { agua } from '../demos/09-dos-lagos/agua.ts'
import { arteDelMapa, detalle } from '../demos/09-dos-lagos/maqueta.ts'
import { muelle } from '../demos/09-dos-lagos/muelle.ts'
import { resolverParajes } from '../demos/09-dos-lagos/parajes.ts'
import { Partida, ficha, ORIGEN, id } from '../demos/09-dos-lagos/partida.ts'

const eje = new Vector3(0, 1, 0)
const giros = [1, 2, 3, 4, 5]
function coincide(p: Vector3, q: Vector3, giro: number) {
  assert.ok(p.applyAxisAngle(eje, (giro * Math.PI) / 3).distanceTo(q) < 1e-5)
}
function vertice(g: BufferGeometry, i: number) {
  return new Vector3().fromBufferAttribute(g.getAttribute('position'), i)
}

test('Al girar el Lago cambian velas, brillos o islotes, nunca el canal', () => {
  for (let n = 0; n < 4; n++) {
    const b = new Partida().board
    const def = ficha('lago', 91, n)!
    b.put(def, 0, ORIGEN)
    b.put(ficha('lago', 110)!, 0, neighbor(ORIGEN, 2))
    const base = agua(b, ORIGEN)
    assert.equal(base.userData.cuenca.centro, ['vela', 'agua', 'peñasco', 'isla'][n])
    for (const rot of giros) {
      b.put(def, rot, ORIGEN)
      const g = agua(b, ORIGEN)
      assert.deepEqual(g.userData.cuenca, base.userData.cuenca)
      const ultimo = g.getAttribute('position').count - 1
      coincide(vertice(base, ultimo), vertice(g, ultimo), rot)
      assert.ok(vertice(base, ultimo).distanceTo(vertice(g, ultimo)) > 0.01)
      for (let i = 0; i <= ultimo; i++) {
        if (vertice(base, i).length() > 1.71) coincide(vertice(base, i), vertice(g, i), 0)
      }
      g.dispose()
    }
    base.dispose()
  }
})

test('El galpón del Muelle gira pero el barco y la rampa conservan su amarre', () => {
  for (const zona of ['bariloche', 'lacar'] as const) {
    const base = muelle(zona, 4)
    for (const rot of giros) {
      const g = muelle(zona, 4, rot)
      coincide(new Vector3().fromArray(base.userData.chimneys[0]), new Vector3().fromArray(g.userData.chimneys[0]), rot)
      const pos = base.getAttribute('position')
      for (let i = 0; i < pos.count; i++) {
        if (Math.hypot(pos.getX(i), pos.getZ(i)) > 1.76) coincide(vertice(base, i), vertice(g, i), 0)
      }
      g.dispose()
    }
    base.dispose()
  }
})

test('Las tres Plazas conservan el centro, los ejes de los árboles y la chimenea', () => {
  for (const n of [0, 1, 2]) {
    function plaza(rot: number) {
      const b = new Partida().board
      const p = b.put(ficha('soto', 176, n)!, rot, ORIGEN)
      if (n) return detalle(b, ORIGEN, 'soto', 'bariloche', n, -1)!
      const f = fieldOf(p)
      return arteDelMapa(b, 'bariloche', []).flora(p, f, [f], new BufferGeometry(), null)!
    }
    const base = plaza(0)
    for (const rot of giros) {
      const g = plaza(rot)
      for (let i = 0; i < g.getAttribute('position').count; i += 31) coincide(vertice(base, i), vertice(g, i), rot)
      if (!n) {
        for (const [i, a] of base.userData.arboles.entries()) {
          const r = g.userData.arboles[i]
          coincide(new Vector3(a.x, a.y, a.z), new Vector3(r.x, r.y, r.z), rot)
        }
      }
      if (n === 2) coincide(new Vector3().fromArray(base.userData.chimneys[0]), new Vector3().fromArray(g.userData.chimneys[0]), rot)
      g.dispose()
    }
    base.dispose()
  }
})

test('El frente de cada Paraje gira sin cortar las calles y abre el sendero hacia el vecino', () => {
  for (const tipo of ['termas', 'chacra', 'faro'] as const) {
    const b = new Partida().board
    const def = ficha(tipo, 234)!
    b.put(def, 0, ORIGEN)
    b.put(ficha('mercado', 613)!, 0, neighbor(ORIGEN, 0))
    for (const i of giros) b.put(ficha('chacra', 613 + i)!, i, neighbor(ORIGEN, i))
    for (const rot of giros) {
      b.put(def, rot, ORIGEN)
      const mapa = resolverParajes(b)
      const p = mapa.get(id(ORIGEN))!
      assert.equal(p.entrada, rot)
      assert.equal(p.bordes[0], 1)
      assert.equal(p.bordes[rot], 1)
      for (const i of giros) assert.equal(p.bordes[i], mapa.get(id(neighbor(ORIGEN, i)))!.bordes[(i + 3) % 6])
    }
  }
})

import assert from 'node:assert/strict'
import test from 'node:test'
import { neighbor } from '../src/shared/hex.ts'
import { APOTHEM, buildTile, fieldOf } from '../demos/05-juego/terrain.ts'
import { arboleda } from '../demos/09-dos-lagos/arboleda.ts'
import { cordillera } from '../demos/09-dos-lagos/cordillera.ts'
import { humedal } from '../demos/09-dos-lagos/humedales.ts'
import { Partida, ORIGEN, ficha } from '../demos/09-dos-lagos/partida.ts'

const vueltas = [0, 1, 2, 3, 4, 5]

test('La Pradera y el Bosque libres giran los mismos pastos y árboles en pasos de 60°', () => {
  for (const tipo of ['pradera', 'bosque'] as const) {
    let base: number[] | undefined
    for (const rot of vueltas) {
      const b = new Partida().board
      const p = b.put({ ...ficha(tipo, 91)!, patron: 'libre' }, rot, ORIGEN)
      const f = fieldOf(p)
      const { ground, soil } = buildTile(f, [f])
      const g = tipo === 'pradera' ? humedal(p, f, b, 'bariloche', ground) : arboleda(p, f, [f], ground, 'bariloche', b)
      const pos = g.getAttribute('position')
      const n = tipo === 'bosque' ? g.userData.arboles.at(-1).fin : pos.count
      base ??= Array.from(pos.array.slice(0, n * 3))
      assert.equal(n * 3, base.length)
      if (rot) assert.notDeepEqual(Array.from(pos.array.slice(0, 6)), base.slice(0, 6))
      g.rotateY((-rot * Math.PI) / 3)
      assert.ok(base.every((x, i) => Math.abs(x - pos.array[i]) < 0.0001))
      for (const m of [g, ground, soil]) m.dispose()
    }
  }
})

test('La poza del Turbal gira sin crear salidas en el borde', () => {
  let base: string[] | undefined
  for (const rot of vueltas) {
    const b = new Partida().board
    const p = b.put({ ...ficha('turbal', 91, 2)!, patron: 'libre' }, rot, ORIGEN)
    const f = fieldOf(p)
    const { ground, soil } = buildTile(f, [f])
    const g = humedal(p, f, b, 'bariloche', ground)
    const pos = ground.getAttribute('position')
    const plantasYAgua = g.getAttribute('position')
    for (let i = 0; i < plantasYAgua.count; i++) {
      const x = Math.abs(plantasYAgua.getX(i)),
        z = Math.abs(plantasYAgua.getZ(i))
      assert.ok(Math.max(x, (x + Math.sqrt(3) * z) / 2) < APOTHEM)
    }
    const bajos = () => {
      const muestras: string[] = []
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i),
          z = pos.getZ(i)
        if (Math.hypot(x, z) < 1.35 && Math.abs(pos.getY(i)) < 0.00001)
          muestras.push([Math.round(x * 100), Math.round(z * 100)].join('/'))
      }
      return muestras.sort()
    }
    base ??= bajos()
    assert.ok(base.length > 50)
    if (rot) assert.notDeepEqual(bajos(), base)
    ground.rotateY((-rot * Math.PI) / 3)
    assert.deepEqual(bajos(), base)
    for (const m of [g, ground, soil]) m.dispose()
  }
})

test('En una cadena el giro cambia la cumbre del Cerro y conserva el collado', () => {
  const perfiles = new Set<string>()
  let paso: number | undefined
  for (const rot of vueltas) {
    const b = new Partida().board
    const p = b.put({ ...ficha('monte', 91, 19)!, patron: 'libre' }, rot, ORIGEN)
    const q = b.put(ficha('monte', 92)!, 0, neighbor(ORIGEN, 0))
    const f = fieldOf(p)
    const { ground, soil } = buildTile(f, [f, fieldOf(q)])
    cordillera(ground, p, b)
    const pos = ground.getAttribute('position')
    const interior: number[] = []
    for (let i = 0; i < pos.count; i++) {
      if (Math.hypot(pos.getX(i), pos.getZ(i)) < 0.9) interior.push(Math.round(pos.getY(i) * 100))
      if (pos.getX(i) > APOTHEM && Math.abs(pos.getZ(i)) < 0.001) {
        paso ??= pos.getY(i)
        assert.equal(pos.getY(i), paso)
      }
    }
    assert.equal(ground.userData.cordillera.nivel, 3)
    perfiles.add(interior.join('/'))
    ground.dispose()
    soil.dispose()
  }
  assert.ok(paso)
  assert.equal(perfiles.size, 6)
})

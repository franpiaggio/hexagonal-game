import assert from 'node:assert/strict'
import test from 'node:test'
import { neighbor } from '../src/shared/hex.ts'
import { APOTHEM, dirOf } from '../demos/05-juego/terrain.ts'
import { agua, NIVEL_LAGO } from '../demos/09-dos-lagos/agua.ts'
import { firmaLago, resolverLago } from '../demos/09-dos-lagos/cuenca.ts'
import { Partida, ficha, ORIGEN, vecinas, type Pieza } from '../demos/09-dos-lagos/partida.ts'

test('los cuatro estilos de Lago conservan puntos, reparto, historial y la reserva de un Muelle', () => {
  const p = new Partida(18)
  let estado
  for (let estilo = 0; estilo < 4; estilo++) {
    assert.ok(p.place(ORIGEN, 'lago', estilo))
    estado ??= [p.puntos, p.restantes, p.mano]
    assert.deepEqual([p.puntos, p.restantes, p.mano], estado)
    const plano = resolverLago(p.board, ORIGEN)
    assert.equal(plano.centro, ['vela', 'agua', 'peñasco', 'isla'][estilo])
    assert.deepEqual(plano, resolverLago(Partida.load(p.save())!.board, ORIGEN))
    const puerto = p.board.clone()
    puerto.put(ficha('linde', 50)!, 0, neighbor(ORIGEN, 2))
    assert.equal(resolverLago(puerto, ORIGEN).centro, 'agua')
    assert.ok(p.undo())
  }
})

test('WFC concilia pasos, cruces, orillas y zonas de maniobra sin tocar Lagos lejanos', () => {
  const formas = new Set<string>()
  for (let mascara = 0; mascara < 64; mascara++)
    for (let estilo = 0; estilo < 4; estilo++) {
      const b = new Partida().board
      b.put(ficha('lago', mascara * 100 + 34, estilo)!, 0, ORIGEN)
      vecinas(ORIGEN).forEach((c, k) => {
        const tierra: Pieza[] = ['bosque', 'monte', 'linde', 'pueblo']
        const llena = mascara & (1 << k)
        const tipo = llena ? 'lago' : tierra[(mascara + k + estilo) % 4]
        b.put(ficha(tipo, mascara * 100 + k, llena ? k % 4 : 0)!, 0, c)
      })
      const plano = resolverLago(b, ORIGEN)
      plano.pasos.forEach((paso, k) => {
        if (!paso) return
        const otro = resolverLago(b, neighbor(ORIGEN, k))
        const inverso = otro.pasos[(k + 3) % 6]!
        assert.deepEqual(paso.extremos, [...inverso.extremos].reverse())
        assert.equal(paso.semilla, inverso.semilla)
        assert.ok(plano.centro !== 'vela' || otro.centro !== 'vela')
        const [a, c] = [5, 1].map((i) => b.get(neighbor(ORIGEN, k + i))!.def.kind)
        if (a === 'linde' || c === 'linde') assert.deepEqual(paso.extremos, ['libre', 'libre'])
        if (a === 'lago') assert.equal(paso.extremos[0], 'libre')
        if (c === 'lago') assert.equal(paso.extremos[1], 'libre')
        formas.add(paso.extremos.join('+'))
      })
      const firma = firmaLago(b, ORIGEN)
      b.put(ficha('lago', 10482)!, 0, { q: 2, r: 0 })
      assert.equal(firmaLago(b, ORIGEN), firma)
      assert.deepEqual(resolverLago(b, ORIGEN), plano)
    }
  assert.ok(formas.size >= 6)
})

// Muestras de la lámina y sus reflejos sobre un plano de corte común.
// Descartar las caras secas que sólo tocan una esquina de la arista.
function borde(g: ReturnType<typeof agua>, k: number) {
  const [nx, nz] = dirOf(k)
  const pos = g.getAttribute('position'),
    rgb = g.getAttribute('color')
  const plano = new Map<number, number[]>(),
    brillos = new Set<number>()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i),
      y = pos.getY(i) - NIVEL_LAGO
    if (Math.abs(x * nx + z * nz - APOTHEM) > 1e-5) continue
    const t = (x * nz - z * nx) * (k < 3 ? 1 : -1)
    const u = Math.round(t * 10000)
    const cara = i - (i % 3)
    if ([0, 1, 2].every((j) => Math.abs(pos.getY(cara + j) - NIVEL_LAGO) < 1e-5)) plano.set(u, [rgb.getX(i), rgb.getY(i), rgb.getZ(i)])
    if (Math.abs(y - 0.008) < 1e-5) brillos.add(u)
    if (Math.abs(t) < 0.5) assert.ok(y <= 0.01 && y >= -1e-5)
  }
  return { plano, brillos }
}
test('la lámina y los reflejos coinciden a ambos lados de cada canal en las seis orientaciones', () => {
  for (let k = 0; k < 6; k++)
    for (let estilo = 0; estilo < 4; estilo++)
      for (let vecino = 0; vecino < 4; vecino++) {
        const b = new Partida().board
        const a = { q: 3, r: -4 },
          c = neighbor(a, k)
        b.put(ficha('lago', 345 + k, estilo)!, 0, a)
        b.put(ficha('lago', 193 + vecino, vecino)!, 0, c)
        if (estilo & 1) b.put(ficha('lago', 19)!, 0, neighbor(a, k + 1))
        if (vecino & 1) b.put(ficha('bosque', 56)!, 0, neighbor(a, k + 5))
        const ga = agua(b, a),
          gb = agua(b, c)
        const A = borde(ga, k),
          B = borde(gb, (k + 3) % 6)
        assert.equal(A.plano.size, 11)
        assert.deepEqual(A.plano, B.plano)
        assert.equal(A.brillos.size, 4)
        assert.deepEqual(A.brillos, B.brillos)
        ga.dispose()
        gb.dispose()
      }
})

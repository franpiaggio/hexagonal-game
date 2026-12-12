import assert from 'node:assert/strict'
import test from 'node:test'
import { neighbor } from '../src/shared/hex.ts'
import { APOTHEM, dirOf } from '../demos/05-juego/terrain.ts'
import { agua, NIVEL_LAGO } from '../demos/09-dos-lagos/agua.ts'
import { costa } from '../demos/09-dos-lagos/costa.ts'
import { cortesPlaya, riberas, firmaLago, resolverLago } from '../demos/09-dos-lagos/cuenca.ts'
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
    brillos = new Set<number>(),
    espuma = new Map<number, number[]>()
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
    if (Math.abs(y - 0.009) < 1e-5) espuma.set(u, [rgb.getX(i), rgb.getY(i), rgb.getZ(i)])
    if (Math.abs(t) < 0.5) assert.ok(y <= 0.01 && y >= -1e-5)
  }
  return { plano, brillos, espuma }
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

test('las playas doblan las esquinas compartidas y se afilan al alcanzar el perímetro abierto', () => {
  for (let mascara = 1; mascara < 64; mascara++) {
    const b = new Partida().board
    b.put(ficha('lago', 45, 1)!, 0, ORIGEN)
    vecinas(ORIGEN).forEach((c, k) => {
      if (mascara & (1 << k)) b.put(ficha(k % 2 ? 'monte' : 'bosque', k + 11)!, 0, c)
    })
    const r = riberas(ORIGEN, resolverLago(b, ORIGEN))
    r.forEach((a, i) => {
      if (!a) return
      const siguiente = r[(i + 1) % 6]
      const anterior = r[(i + 5) % 6]
      assert.equal(a[0], anterior?.[cortesPlaya] ?? 0)
      assert.equal(a[cortesPlaya], siguiente?.[0] ?? 0)
      if (siguiente) assert.ok(a[cortesPlaya] > 0.3)
      assert.ok(a.every((t) => t >= 0 && t < 0.8))
      assert.ok(Math.max(...a) - Math.min(...a) > 0.075)
    })
  }
})

const orientada = (tipo: Pieza, id: number, n: number, rumbo: number) => ({ ...ficha(tipo, id, n)!, rumbo })

test('la caleta gira antes de poner tierra y el paso queda abierto al sumar un segundo Lago', () => {
  for (let k = 0; k < 6; k++) {
    const b = new Partida().board
    b.put(orientada('lago', 32, 1, k), 0, ORIGEN)
    const [nx, nz] = dirOf(k)
    const perfil = riberas(ORIGEN, resolverLago(b, ORIGEN))
    assert.equal(perfil.filter(Boolean).length, 1)
    assert.ok(Math.max(...perfil[k]!) > 0.45)
    const g = agua(b, ORIGEN)
    const pos = g.getAttribute('position')
    let cipres = false
    for (let i = 0; i < pos.count; i++) {
      if (pos.getY(i) < 0.3) continue
      cipres = true
      assert.ok(pos.getX(i) * nx + pos.getZ(i) * nz > 1.4)
    }
    assert.ok(cipres)
    g.dispose()
    const c = neighbor(ORIGEN, k)
    b.put(orientada('lago', 33, 2, (k + 3) % 6), 0, c)
    assert.equal(riberas(ORIGEN, resolverLago(b, ORIGEN))[k], null)
    const ga = agua(b, ORIGEN),
      gb = agua(b, c)
    assert.deepEqual(borde(ga, k), borde(gb, (k + 3) % 6))
    ga.dispose()
    gb.dispose()
  }
})

test('la boca del arroyo atraviesa la costa húmeda y la seca sin ningún escalón de arena', () => {
  for (let k = 0; k < 6; k++) {
    const b = new Partida().board
    const c = neighbor(ORIGEN, k)
    b.put(orientada('lago', 45, 1, k), 0, ORIGEN)
    b.put(ficha('bosque', 71)!, 0, c)
    const antes = firmaLago(b, ORIGEN)
    b.put(orientada('bosque', 71, 0, (k + 3) % 6), 0, c)
    assert.notEqual(firmaLago(b, ORIGEN), antes)
    const plano = resolverLago(b, ORIGEN)
    assert.ok(plano.bocas[k])
    const perfil = riberas(ORIGEN, plano)[k]!
    for (let i = 0; i <= cortesPlaya; i++) if (Math.abs((2 * i) / cortesPlaya - 1) <= 0.25) assert.equal(perfil[i], 0)
    const [nx, nz] = dirOf(k)
    for (const g of [agua(b, ORIGEN), costa(b, 'bariloche')!]) {
      const pos = g.getAttribute('position')
      let orilla = false
      for (let i = 0; i < pos.count; i++) {
        if (pos.getY(i) < NIVEL_LAGO + 0.016) continue
        const d = APOTHEM - pos.getX(i) * nx - pos.getZ(i) * nz
        if (Math.abs(d) > 0.33) continue
        orilla = true
        const u = pos.getX(i) * nz - pos.getZ(i) * nx
        assert.ok(Math.abs(u) >= 0.25 - 0.00001)
      }
      assert.ok(orilla)
      g.dispose()
    }
  }
})

const conCaleta = (rumbo: number, estilo = 1, id = 56) => ({ ...orientada('lago', id, estilo, rumbo), patron: 'caleta' as const })

test('la caleta tiene una abertura visible aun en la mano y sólo recibe el brazo correcto de un Bosque o Turbal', () => {
  for (let k = 0; k < 6; k++) {
    const c = neighbor(ORIGEN, k)
    const b = new Partida().board
    b.put(conCaleta(k), 0, ORIGEN)
    const sola = resolverLago(b, ORIGEN)
    assert.equal(sola.estuario, k)
    assert.equal(sola.bocas.filter(Boolean).length, 0)
    assert.equal(sola.abertura.filter(Boolean).length, 1)
    const r = riberas(ORIGEN, sola)[k]!
    assert.equal(r[cortesPlaya / 2], 0)
    assert.ok(r[4] > 0.5 && r[12] > 0.34)
    for (const tipo of ['bosque', 'turbal'] as const) {
      for (let d = 0; d < 6; d++) {
        const v = b.clone()
        const pieza = { ...orientada(tipo, 76, 0, d), patron: 'curva' as const }
        v.put(pieza, 0, c)
        const coincide = (k + 3) % 6 === d || (k + 3) % 6 === (d + 2) % 6
        const plano = resolverLago(v, ORIGEN)
        assert.equal(plano.bocas[k], coincide)
        assert.equal(plano.abertura[k], coincide)
        assert.equal(riberas(ORIGEN, plano)[k]![cortesPlaya / 2] === 0, coincide)
        const sin = v.clone()
        const libre = { ...conCaleta(k), patron: 'libre' as const }
        sin.put(libre, 0, ORIGEN)
        assert.equal(resolverLago(sin, ORIGEN).bocas[k], false)
        assert.notEqual(firmaLago(v, ORIGEN), firmaLago(sin, ORIGEN))
        if (!coincide) continue
        const [nx, nz] = dirOf(k)
        for (const g of [agua(v, ORIGEN), costa(v, 'lacar')!]) {
          const pos = g.getAttribute('position')
          for (let i = 0; i < pos.count; i++) {
            if (pos.getY(i) < NIVEL_LAGO + 0.016) continue
            const l = APOTHEM - pos.getX(i) * nx - pos.getZ(i) * nz
            if (Math.abs(l) < 0.32) assert.ok(Math.abs(pos.getX(i) * nz - pos.getZ(i) * nx) >= 0.25 - 0.00001)
          }
          g.dispose()
        }
      }
    }
  }
})

test('dos caletas enfrentadas dibujan una única correntada que mantiene los canales y el Muelle despejados', () => {
  for (let k = 0; k < 6; k++) {
    for (let n = 0; n < 4; n++) {
      const b = new Partida().board
      const c = neighbor(ORIGEN, k)
      b.put(conCaleta(k, n, 32), 0, ORIGEN)
      b.put(conCaleta((k + 4) % 6, 3 - n, 48), 0, c)
      const antes = firmaLago(b, ORIGEN)
      assert.equal(resolverLago(b, ORIGEN).pasos[k]?.correntada, false)
      b.put(conCaleta((k + 3) % 6, 3 - n, 48), 0, c)
      assert.notEqual(firmaLago(b, ORIGEN), antes)
      const a = neighbor(ORIGEN, k + 1)
      b.put(ficha('lago', 45, 3)!, 0, a)
      if (n % 2) b.put(ficha('linde', 56)!, 0, neighbor(ORIGEN, k - 1))
      const plano = resolverLago(b, ORIGEN)
      assert.equal(plano.pasos[k]!.correntada, true)
      assert.equal(resolverLago(b, c).pasos[(k + 3) % 6]!.correntada, true)
      if (n % 2) {
        assert.equal(plano.centro, 'agua')
        assert.deepEqual(plano.pasos[k]!.extremos, ['libre', 'libre'])
      }
      const ga = agua(b, ORIGEN),
        gb = agua(b, c),
        gc = agua(b, a)
      const arista = borde(ga, k)
      assert.equal(arista.plano.size, 11)
      assert.equal(arista.espuma.size, 6)
      assert.deepEqual(arista, borde(gb, (k + 3) % 6))
      assert.deepEqual(borde(ga, (k + 1) % 6), borde(gc, (k + 4) % 6))
      ga.dispose()
      gb.dispose()
      gc.dispose()
    }
  }
})

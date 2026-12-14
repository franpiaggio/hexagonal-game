// Desde game/ se puede pasar el número de Semillas y, opcionalmente, tres metas.
// node --experimental-strip-types scripts/lagos-balance.ts 200 400 600 800
import assert from 'node:assert/strict'
import { paisajes, metasTravesia, TURNO_ESTRENO, LIMITE_PUENTES } from '../demos/09-dos-lagos/encargos.ts'
import { Partida, tipoDe, editable, vecinas, TURNOS, type Pieza } from '../demos/09-dos-lagos/partida.ts'
import type { Axial } from '../src/shared/hex.ts'
import { createRng } from '../src/shared/random.ts'

const maxTurnos = TURNOS + paisajes.length * TURNO_ESTRENO + LIMITE_PUENTES
const perfiles = ['azar', 'casual', 'inmediato', 'estrategia'] as const
type Perfil = (typeof perfiles)[number]
type Opcion = { cell: Axial; kind: Pieza; puntos: number; extra: number }

// Estimar cuántas esquinas abiertas quedan a una ficha de formar un trío.
// No se consulta la mano siguiente. El puntaje real siempre sale de Partida.
const pares = new Map<string, Set<number>>()
for (const [n, { trio }] of paisajes.entries()) {
  for (let i = 0; i < 3; i++) {
    const a = trio[i],
      b = trio[(i + 1) % 3]
    for (const k of [a + b, b + a]) {
      if (!pares.has(k)) pares.set(k, new Set())
      pares.get(k)!.add(n)
    }
  }
}
function potencial(p: Partida, cell: Axial, kind: Pieza) {
  const alrededor = vecinas(cell)
  const tipos = alrededor.map((c) => tipoDe(p.board.get(c)?.def))
  let n = 0
  for (let i = 0; i < 6; i++) {
    if (tipos[i] || !editable(alrededor[i])) continue
    for (const k of [(i + 5) % 6, (i + 1) % 6]) {
      const otra = tipos[k]
      if (!otra) continue
      const posibles = pares.get(kind + otra)
      if (!posibles) continue
      const activos = [...posibles].filter((j) => j < 3 || p.logros[j - 3])
      if (activos.length) n += activos.some((j) => !p.logros[j]) ? 14 : 7
    }
  }
  return n
}

function jugar(seed: number, perfil: Perfil) {
  const p = new Partida(seed)
  const rng = createRng(seed ^ 0xacf1)
  let turnos = 0
  let lagos = 0
  while (!p.fin) {
    const mano = p.mano
    const contexto = `Semilla ${seed}, ${perfil}, turno ${turnos + 1}`
    assert.equal(mano.length, 3, contexto)
    assert.equal(new Set(mano).size, 3, contexto)
    const opciones: Opcion[] = []
    const celdas = turnos ? p.abiertos : [{ q: 0, r: 0 }]
    for (const cell of celdas) {
      for (const kind of mano) {
        const jugada = p.calcular(cell, kind)
        if (jugada) opciones.push({ cell, kind, puntos: jugada.puntos, extra: jugada.extra })
      }
    }
    assert.equal(new Set(opciones.map((o) => o.kind)).size, mano.length, `Hay fichas sin lugar. ${contexto}`)
    // Mezclar antes de desempatar evita que el orden de las Celdas favorezca
    // una dirección. El perfil casual optimiza, en promedio, un turno de dos.
    rng.shuffle(opciones)
    let mejor = opciones[0]
    if (perfil !== 'azar' && (perfil !== 'casual' || rng.chance(0.5))) {
      let max = -Infinity
      for (const o of opciones) {
        let valor = o.puntos
        if (perfil === 'estrategia') {
          valor += 20 * o.extra
          if (p.restantes + o.extra > 1) valor += potencial(p, o.cell, o.kind)
        }
        if (valor > max) {
          max = valor
          mejor = o
        }
      }
    }
    const puntos = p.puntos
    const restantes = p.restantes
    assert.ok(p.place(mejor.cell, mejor.kind), contexto)
    assert.equal(p.puntos, puntos + mejor.puntos, contexto)
    assert.equal(p.restantes, restantes - 1 + mejor.extra, contexto)
    if (mejor.kind === 'lago') lagos++
    turnos++
    assert.ok(turnos <= maxTurnos, contexto)
  }
  assert.equal(p.restantes, 0)
  return {
    puntos: p.puntos,
    estrellas: p.estrellas,
    turnos,
    lagos,
    rutas: p.logros.filter(Boolean).length,
    tramos: p.logros.slice(6).filter(Boolean).length,
  }
}

const cantidad = Number(process.argv[2] ?? 100)
const metas = process.argv.length > 3 ? process.argv.slice(3).map(Number) : metasTravesia
assert.ok(Number.isSafeInteger(cantidad) && cantidad > 0, 'Indicá cuántas Semillas querés probar.')
assert.ok(metas.length === 3 && metas.every(Number.isFinite), 'Indicá tres puntajes para las estrellas.')
function resumir(perfil: Perfil) {
  const partidas = Array.from({ length: cantidad }, (_, i) => jugar(i + 1, perfil)).sort((a, b) => a.puntos - b.puntos)
  const percentil = (n: number) => partidas[Math.ceil((cantidad * n) / 100) - 1].puntos
  const media = (suma: number) => Math.round((10 * suma) / cantidad) / 10
  const porcentaje = (n: number) => media(100 * n) + '%'
  return {
    perfil,
    p10: percentil(10),
    p25: percentil(25),
    p50: percentil(50),
    p75: percentil(75),
    p90: percentil(90),
    máximo: percentil(100),
    turnos: media(partidas.reduce((n, p) => n + p.turnos, 0)),
    [`${maxTurnos} turnos`]: porcentaje(partidas.filter((p) => p.turnos === maxTurnos).length),
    tríos: media(partidas.reduce((a, p) => a + p.rutas, 0)),
    unaRuta: porcentaje(partidas.filter((p) => p.tramos).length),
    'tres estrellas del juego': porcentaje(partidas.filter((p) => p.estrellas === 3).length),
    'con lago': porcentaje(partidas.filter((p) => p.lagos > 0).length),
    ...Object.fromEntries(metas.map((m) => [`≥ ${m}`, porcentaje(partidas.filter((p) => p.puntos >= m).length)])),
  }
}
console.log(`Parajes · Semillas de 1 a ${cantidad} por perfil sin girar · percentiles de puntaje y turnos promedio`)
console.table(perfiles.map(resumir))

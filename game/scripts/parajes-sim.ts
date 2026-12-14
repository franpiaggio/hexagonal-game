// Node 24 · node scripts/parajes-sim.ts 300 [primeraSemilla] [perfil] [--v6]
// --v6 reproduce las reglas originales con las mismas Semillas y desempates.
// --sin-calles evita los encajes de camino mientras exista otra jugada.
// Cada perfil juega el mismo intervalo de Semillas. No consulta manos futuras.
// La salida es JSON por perfil. Para guardar cada partida, agregá --detalle.
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { createRng } from '../src/shared/random.ts'
import type { Axial } from '../src/shared/hex.ts'
import { Partida, TURNOS, editable, tipoDe, vecinas, type Pieza } from '../demos/09-dos-lagos/partida.ts'
import { LIMITE_PUENTES, PREMIO, TURNO_ESTRENO, paisajes, type Premio } from '../demos/09-dos-lagos/encargos.ts'
import { giroInicial, giros, salida, salidaDe } from '../demos/09-dos-lagos/conexiones.ts'
import { viajes } from '../demos/09-dos-lagos/regiones.ts'

const vigente = !process.argv.includes('--v6')
const sinCalles = process.argv.includes('--sin-calles')
const perfiles = ['casual', 'sinGiro', 'conGiro', 'tríosSinGiro', 'tríos', 'plan'] as const
type Perfil = (typeof perfiles)[number]
type Jugada = { celda: Axial; tipo: Pieza; premio: Premio }
const regiones = (p: Partida) => p.regiones.filter((r, i) => r.cantidad >= viajes[i].meta).length

// Para cada pareja de tipos, posibles tríos que aún faltan. Si se ocupa
// una esquina ya preparada, se pierde su oportunidad de completarse.
const pares = new Map<string, Set<number>>()
for (const [i, { trio }] of paisajes.entries()) {
  for (let j = 0; j < 3; j++) {
    const a = trio[j],
      b = trio[(j + 1) % 3]
    for (const k of [a + b, b + a]) {
      if (!pares.has(k)) pares.set(k, new Set())
      pares.get(k)!.add(i)
    }
  }
}
function potencial(p: Partida, celda: Axial, tipo: Pieza, premio: Premio, plan: boolean) {
  const alrededor = vecinas(celda)
  const vecinos = alrededor.map((v) => p.board.get(v))
  const lados = vecinos.map((v) => tipoDe(v?.def))
  const abiertas = new Set<number>()
  const tapadas = new Set<number>()
  const falta = (n: number) => !p.logros[n] && !premio.estrenos.includes(n)
  for (let i = 0; i < 6; i++) {
    const a = lados[i]
    if (!a) continue
    const b = lados[(i + 1) % 6]
    if (b) for (const n of pares.get(a + b) ?? []) if (falta(n)) tapadas.add(n)
    const huecos = [(i + 1) % 6, (i + 5) % 6].filter((j) => !lados[j] && editable(alrededor[j]))
    if (!huecos.length) continue
    for (const n of pares.get(tipo + a) ?? []) {
      if (!falta(n) || (n >= 3 && !p.logros[n - 3] && !premio.estrenos.includes(n - 3))) continue
      // Si se exige calle, el planificador mira si le queda lugar al
      // destino (o si las Casas futuras podrían mirar hacia él).
      if (plan && p.actualizada && (n === 1 || n === 2)) {
        const destino = n === 1 ? 'soto' : 'linde'
        if (tipo === destino || a === destino) {
          if ((tipo === 'pueblo' || a === 'pueblo') && !(premio.caminos & (1 << i))) continue
        } else {
          // El destino aún no llegó. Toda Casa del par tiene que mirar
          // hacia el mismo hueco. De i a i±1 se sale por el lado i±2.
          const posible = huecos.some(
            (j) =>
              (tipo !== 'pueblo' || salida(tipo, premio.patron, premio.giro, j) === 'camino') &&
              (a !== 'pueblo' || salidaDe(vecinos[i]!, (2 * j - i + 6) % 6) === 'camino'),
          )
          if (!posible) continue
        }
      }
      abiertas.add(n)
    }
  }
  return abiertas.size - 0.5 * tapadas.size
}

function elegir(p: Partida, perfil: Perfil, contexto: string) {
  const rng = createRng(p.seed ^ Math.imul(p.moves + 1, 0x85ebca6b))
  // Casual mira puntajes en la mitad de las manos, sin optimizar giros.
  const azar = perfil === 'casual' && rng.chance(0.5)
  const gira = perfil === 'conGiro' || perfil === 'tríos' || perfil === 'plan'
  const anticipa = perfil === 'plan' || perfil === 'tríos' || perfil === 'tríosSinGiro'
  let mejor: Jugada | undefined
  let maximo = -Infinity
  let hayAlternativa = false
  assert.equal(p.mano.length, 3, contexto)
  assert.equal(new Set(p.mano).size, 3, contexto)
  for (const tipo of p.mano) {
    const patron = p.patron(tipo)
    const inicial = giroInicial(patron)
    const total = gira ? giros(patron) : 1
    let jugable = false
    for (const celda of p.abiertos) {
      // El mismo desempate por Celda y ficha, independientemente de cuántos giros tenga.
      const desempate = rng()
      for (let i = 0; i < total; i++) {
        const giro = i === 0 ? inicial : (inicial + i) % total
        const v = p.calcular(celda, tipo, giro)
        if (!v) continue
        jugable = true
        let valor = azar ? 0 : v.puntos
        if (anticipa) {
          // Un giro puede cambiar los estrenos, los pedidos válidos y el
          // futuro de la pareja. Se estima por orientación, nunca por Celda.
          const esquinas = potencial(p, celda, tipo, v, perfil === 'plan')
          valor +=
            perfil !== 'plan'
              ? 200 * v.nuevos + 60 * esquinas + 60 * v.pedidos.length
              : 80 * v.nuevos +
                26 * esquinas +
                14 * v.encajes -
                10 * v.cortes +
                24 * v.cumplidos.length +
                12 * v.progreso.length +
                36 * v.pedidos.length +
                15 * v.servicios +
                20 * Number(v.puente)
        }
        if (sinCalles) {
          const encajeVial = v.encajes > 0 && v.caminos !== 0
          if (hayAlternativa && encajeVial) continue
          if (!hayAlternativa && !encajeVial) {
            maximo = -Infinity
            hayAlternativa = true
          }
        }
        if (valor + desempate <= maximo) continue
        maximo = valor + desempate
        mejor = { celda, tipo, premio: v }
      }
    }
    assert.ok(jugable, contexto + ' sin lugar para ' + tipo)
  }
  assert.ok(mejor, contexto)
  return mejor
}

export function jugar(seed: number, perfil: Perfil) {
  const p = new Partida(seed, false, false, vigente)
  const limite = TURNOS + (p.actualizada ? paisajes.length * TURNO_ESTRENO + LIMITE_PUENTES : paisajes.length * PREMIO)
  let trasSellos = 0,
    sinObjetivos = 0,
    extras = 0,
    giros = 0,
    cortes = 0,
    calles = 0,
    agua = 0
  let turnosConPedidos = 0,
    sinTrio = 0,
    primerTrio = 0,
    centro = 0,
    pueblo = 0,
    girosDecisivos = 0
  while (!p.fin) {
    const contexto = perfil + ', Semilla ' + seed + ', turno ' + (p.moves + 1)
    assert.ok(p.moves < limite, contexto)
    if (p.pedidos.length) turnosConPedidos++
    if (p.sellos === 3) {
      trasSellos++
      if (!p.pedidos.length) {
        sinTrio++
        if (regiones(p) === viajes.length) sinObjetivos++
      }
    }
    const { celda, tipo, premio: v } = elegir(p, perfil, contexto)
    const puntos = p.puntos + v.puntos
    const entregas = p.entregas + v.pedidos.length
    const servicios = p.servicios + v.servicios
    const restantes = p.restantes + v.extra - 1
    if (v.giro !== giroInicial(p.patron(tipo))) {
      giros++
      // Mismo hueco, misma ficha. ¿Se podía cumplir el objetivo sin girar?
      const inicial = p.calcular(celda, tipo)!
      if (v.estrenos.some((t) => !inicial.estrenos.includes(t)) || v.pedidos.length > inicial.pedidos.length) girosDecisivos++
    }
    assert.ok(p.place(celda, tipo, 0, v.giro), contexto)
    assert.equal(p.puntos, puntos, contexto)
    assert.equal(p.restantes, restantes, contexto)
    assert.deepEqual(p.regiones, v.regiones, contexto)
    if (p.actualizada) {
      assert.equal(p.entregas, entregas, contexto)
      assert.equal(p.servicios, servicios, contexto)
    }
    if (!primerTrio && v.nuevos) primerTrio = p.moves
    if (v.estrenos.includes(1)) centro = p.moves
    if (v.estrenos.includes(7)) pueblo = p.moves
    extras += v.extra
    cortes += v.cortes
    if (v.caminos) calles += v.encajes
    else agua += v.encajes
  }
  return {
    seed,
    perfil,
    puntos: p.puntos,
    estrellas: p.estrellas,
    turnos: p.moves,
    extras,
    giros,
    girosDecisivos,
    primerTrio,
    centro,
    pueblo,
    trios: p.logros.filter(Boolean).length,
    sellos: p.sellos,
    regiones: regiones(p),
    trasSellos,
    sinTrio,
    sinObjetivos,
    turnosConPedidos,
    entregas: p.entregas,
    servicios: p.servicios,
    puentes: p.puentes,
    cortes,
    calles,
    agua,
  }
}
type Datos = ReturnType<typeof jugar>
function resumen(filas: Datos[]) {
  const n = filas.length
  const metas = new Partida(filas[0].seed, false, false, vigente).metas
  const redondear = (x: number) => Math.round(x * 100) / 100
  const porcentaje = (predicado: (fila: Datos) => boolean) => redondear((100 * filas.filter(predicado).length) / n)
  const conSellos = filas.filter((r) => r.sellos === 3)
  const media = (f: (fila: Datos) => number, grupo = filas) =>
    grupo.length ? redondear(grupo.reduce((suma, fila) => suma + f(fila), 0) / grupo.length) : null
  const percentil = (valores: number[], pc: number) =>
    valores.sort((a, b) => a - b)[Math.ceil((valores.length * pc) / 100) - 1] ?? null
  const p = (pc: number) =>
    percentil(
      filas.map((r) => r.puntos),
      pc,
    )
  const turnoMediano = (meta: 'primerTrio' | 'centro' | 'pueblo') => percentil(filas.map((r) => r[meta]).filter(Boolean), 50)
  return {
    reglas: vigente ? 'actual' : 'v6',
    sinCalles,
    perfil: filas[0].perfil,
    partidas: n,
    primera: filas[0].seed,
    manos: filas.reduce((a, b) => a + b.turnos, 0),
    p10: p(10),
    p50: p(50),
    p90: p(90),
    metas,
    estrellasAlMenosPct: [1, 2, 3].map((i) => porcentaje((r) => r.estrellas >= i)),
    turnos: media((r) => r.turnos),
    extras: media((r) => r.extras),
    trios: media((r) => r.trios),
    turnoPrimerTrio: turnoMediano('primerTrio'),
    centroPct: porcentaje((r) => r.centro > 0),
    turnoCentro: turnoMediano('centro'),
    puebloPct: porcentaje((r) => r.pueblo > 0),
    turnoPueblo: turnoMediano('pueblo'),
    sellos: media((r) => r.sellos),
    tresSellosPct: porcentaje((r) => r.sellos === 3),
    tresEstrellasYSellosPct: porcentaje((r) => r.sellos === 3 && r.estrellas === 3),
    regiones: media((r) => r.regiones),
    puntosDeTresPct: porcentaje((r) => r.puntos >= metas[2]),
    servicios: media((r) => r.servicios),
    puentes: media((r) => r.puentes),
    dosPedidosPct: porcentaje((r) => r.entregas >= 2),
    entregas: media((r) => r.entregas),
    turnosConPedidos: media((r) => r.turnosConPedidos),
    mediaSinTrioTrasSellos: media((r) => r.sinTrio, conSellos),
    turnosSinTrio: filas.reduce((suma, r) => suma + r.sinTrio, 0),
    sinTrio20Pct: porcentaje((r) => r.sinTrio >= 20),
    mediaTrasTresSellos: media((r) => r.trasSellos, conSellos),
    sobran20Pct: porcentaje((r) => r.trasSellos >= 20),
    sinObjetivosPct: porcentaje((r) => r.sinObjetivos > 0),
    giros: media((r) => r.giros),
    girosDecisivos: media((r) => r.girosDecisivos),
    cortes: media((r) => r.cortes),
    calles: media((r) => r.calles),
    agua: media((r) => r.agua),
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2).filter((x) => x !== '--detalle' && x !== '--v6' && x !== '--sin-calles')
  const n = Number(args[0] ?? 100),
    primera = Number(args[1] ?? 1)
  assert.ok(Number.isSafeInteger(n) && n > 0 && Number.isSafeInteger(primera) && primera >= 0 && primera + n <= 2 ** 32)
  const seleccion = perfiles.filter((x) => !args[2] || x === args[2])
  assert.ok(seleccion.length, 'Perfiles válidos: ' + perfiles.join(', '))
  for (const perfil of seleccion) {
    const filas = Array.from({ length: n }, (_, i) => jugar(primera + i, perfil))
    if (process.argv.includes('--detalle')) for (const fila of filas) console.log(JSON.stringify(fila))
    console.log(JSON.stringify(resumen(filas)))
  }
}

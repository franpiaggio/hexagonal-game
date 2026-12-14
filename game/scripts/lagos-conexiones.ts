// Comparación histórica v6. En v7 girar también cambia los desbloqueos,
// las manos y la duración. Para medir ese efecto usá parajes-sim.ts.
// Node 24 · node scripts/lagos-conexiones.ts 100
// Agregá --especiales para elegir una especial siempre que aparezca.
// El control repite exactamente las fichas, las Celdas y las manos de la
// partida girada. El tercer jugador puede elegir otros lugares sin girar.
import assert from 'node:assert/strict'
import { neighbor, type Axial } from '../src/shared/hex.ts'
import { createRng } from '../src/shared/random.ts'
import { Partida, TURNOS, tipoDe, type Pieza } from '../demos/09-dos-lagos/partida.ts'
import { PREMIO, estrellas, paisajes, type Premio } from '../demos/09-dos-lagos/encargos.ts'
import { giros, orientable, patronDe, salidasDe, uneAgua, uneCamino } from '../demos/09-dos-lagos/conexiones.ts'
import { viajes } from '../demos/09-dos-lagos/regiones.ts'

type Jugada = { celda: Axial; tipo: Pieza; giro?: number; premio: Premio }
const estrategias = ['giro libre', 'mismas Celdas sin girar', 'sin girar, elige otras Celdas'] as const
const especiales = process.argv.includes('--especiales')
const cantidad = Number(process.argv.slice(2).find((arg) => arg !== '--especiales') ?? 100)
assert.ok(Number.isSafeInteger(cantidad) && cantidad > 0)

function estadisticas() {
  return {
    turnos: 0,
    puntos: 0,
    trios: 0,
    regiones: 0,
    estrellas: 0,
    encajes: 0,
    cortes: 0,
    dobles: 0,
    agua: 0,
    camino: 0,
    tresDeAgua: 0,
    tresDeCamino: 0,
    campo: 0,
    turbal: 0,
    pueblo: 0,
    giros: 0,
    bloqueos: 0,
    conEncaje: 0,
    soloGirando: 0,
    distintas: 0,
    especiales: 0,
    cortesMapa: 0,
    oferta: new Map<string, number>(),
    usadas: new Map<string, number>(),
  }
}
type Datos = ReturnType<typeof estadisticas>
const contar = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1)
const variante = (p: Partida, t: Pieza) => t + '/' + (p.patron(t) ?? 'especial')

// Valoramos completar tríos nuevos y conservar conexiones. No se conoce
// la próxima mano ni se favorece una ficha por tener más orientaciones.
const valor = (v: Premio) => v.puntos + 45 * v.nuevos + 7 * v.encajes - 4 * v.cortes
function elegir(p: Partida, girar: boolean, datos: Datos, ctx: string) {
  const rng = createRng(p.seed ^ Math.imul(p.moves + 1, 0x85ebca6b))
  let elegida: Jugada | undefined
  let maximo = -Infinity,
    inicial = false,
    posible = false
  assert.equal(p.mano.length, 3, ctx)
  assert.equal(new Set(p.mano).size, 3, ctx)
  for (const tipo of p.mano) {
    const total = girar ? giros(p.patron(tipo)) : 1
    const prioridad = especiales && !p.patron(tipo) ? 1000 : 0
    let lugares = 0
    for (const celda of p.abiertos) {
      const original = p.calcular(celda, tipo)
      if (!original) continue
      lugares++
      // Una única prioridad de desempate por Celda y tipo. Si el giro no
      // mejora la jugada se conserva la orientación que vino en la mano.
      const azar = rng()
      inicial ||= original.encajes > 0
      let premio = original
      let giro: number | undefined
      if (total > 1) {
        for (let k = 0; k < total; k++) {
          if (k === original.giro) continue
          const v = p.calcular(celda, tipo, k)
          assert.ok(v, ctx + ' giro bloqueado en ' + tipo)
          posible ||= v.encajes > 0
          if (valor(v) > valor(premio)) {
            premio = v
            giro = k
          }
        }
      }
      const puntos = prioridad + valor(premio) + azar
      if (puntos > maximo) {
        maximo = puntos
        elegida = { celda, tipo, giro, premio }
      }
    }
    if (!lugares) datos.bloqueos++
    assert.ok(lugares, ctx + ' sin lugar para ' + tipo)
  }
  if (inicial || posible) datos.conEncaje++
  if (!inicial && posible) datos.soloGirando++
  assert.ok(elegida, ctx)
  return elegida
}

function colocar(p: Partida, o: Jugada, datos: Datos, ctx: string) {
  const { celda, tipo, giro, premio } = o
  for (const t of p.mano) contar(datos.oferta, variante(p, t))
  contar(datos.usadas, variante(p, tipo))
  if (!p.patron(tipo)) datos.especiales++
  const antes = p.puntos
  assert.ok(p.place(celda, tipo, 0, giro), ctx)
  assert.equal(p.puntos, antes + premio.puntos, ctx)
  assert.deepEqual(p.regiones, premio.regiones, ctx)
  assert.ok(p.moves <= TURNOS + PREMIO * paisajes.length, ctx)
  datos.encajes += premio.encajes
  datos.cortes += premio.cortes
  if (premio.encajes >= 2) datos.dobles++
  if (giro !== undefined) datos.giros++
}

function terminar(p: Partida, datos: Datos) {
  assert.ok(p.fin)
  const trios = p.logros.filter(Boolean).length
  assert.equal(p.moves, TURNOS + PREMIO * trios)
  datos.turnos += p.moves
  datos.trios += trios
  datos.regiones += p.regiones.filter((a, i) => a.cantidad >= viajes[i].meta).length
  datos.puntos += p.puntos
  datos.estrellas += Number(estrellas(p.puntos) === 3)
  const tipos = new Set([...p.board.cells.values()].map(({ def }) => tipoDe(def)))
  datos.distintas += tipos.size
  datos.campo += Number(tipos.has('pradera'))
  datos.turbal += Number(tipos.has('turbal'))
  datos.pueblo += Number(p.regiones[2].cantidad >= viajes[2].meta)
  // Contar las conexiones de a tres sobre el tablero final, sin incluir
  // calles automáticas entre dos fichas especiales.
  let hayCamino = false,
    hayAgua = false
  for (const v of p.board.cells.values()) {
    let tramos = 0,
      cauces = 0
    for (let k = 0; k < 6; k++) {
      const w = p.board.get(neighbor(v.cell, k))
      if (!w || (!orientable(patronDe(v)) && !orientable(patronDe(w)))) continue
      if (k < 3 && !uneCamino(v, w, k) && !uneAgua(v, w, k) && (salidasDe(v).includes(k) || salidasDe(w).includes(k + 3)))
        datos.cortesMapa++
      if (uneCamino(v, w, k)) {
        tramos++
        if (k < 3) datos.camino++
      }
      if (uneAgua(v, w, k)) {
        cauces++
        if (k < 3) datos.agua++
      }
    }
    hayCamino ||= tramos >= 2
    hayAgua ||= cauces >= 2
  }
  assert.equal(datos.cortesMapa, datos.cortes, 'Cortes incorrectos en Semilla ' + p.seed)
  datos.tresDeCamino += Number(hayCamino)
  datos.tresDeAgua += Number(hayAgua)
  assert.equal(datos.camino + datos.agua, datos.encajes, 'El Mapa y los encajes cobrados difieren en la Semilla ' + p.seed)
  const copia = Partida.load(p.save())
  assert.ok(copia)
  assert.equal(copia.puntos, p.puntos)
  assert.deepEqual(copia.board.cells, p.board.cells)
}

const filas = estrategias.map(estadisticas)
for (let seed = 1; seed <= cantidad; seed++) {
  const giro = new Partida(seed, false, false, false),
    control = new Partida(seed, false, false, false),
    fijo = new Partida(seed, false, false, false)
  while (!giro.fin) {
    const ctx = 'Semilla ' + seed + ', turno ' + (giro.moves + 1)
    assert.deepEqual(control.mano, giro.mano, ctx)
    for (const t of giro.mano) assert.equal(control.patron(t), giro.patron(t), ctx)
    const jugada = elegir(giro, true, filas[0], ctx)
    const { celda, tipo } = jugada
    const premio = control.calcular(celda, tipo)
    assert.ok(premio, ctx)
    colocar(giro, jugada, filas[0], ctx)
    colocar(control, { celda, tipo, premio }, filas[1], ctx)
    assert.deepEqual(control.logros, giro.logros, ctx)
  }
  while (!fijo.fin) {
    const ctx = 'Semilla ' + seed + ' sin giro, turno ' + (fijo.moves + 1)
    colocar(fijo, elegir(fijo, false, filas[2], ctx), filas[2], ctx)
  }
  terminar(giro, filas[0])
  terminar(control, filas[1])
  terminar(fijo, filas[2])
}

const media = (x: number) => +(x / cantidad).toFixed(2)
const porcentaje = (x: number, n: number) => ((100 * x) / n).toFixed(1) + '%'
for (const [i, d] of filas.entries()) {
  console.log(
    JSON.stringify({
      version: 6,
      estrategia: estrategias[i],
      priorizaEspeciales: especiales,
      especiales: media(d.especiales),
      partidas: cantidad,
      manos: d.turnos,
      puntos: media(d.puntos),
      tresEstrellas: porcentaje(d.estrellas, cantidad),
      turnos: media(d.turnos),
      trios: media(d.trios),
      regiones: media(d.regiones),
      giros: media(d.giros),
      encajes: media(d.encajes),
      cortes: media(d.cortes),
      enlacesCamino: media(d.camino),
      enlacesAgua: media(d.agua),
      mapasConCaminoDeTres: porcentaje(d.tresDeCamino, cantidad),
      mapasConAguaDeTres: porcentaje(d.tresDeAgua, cantidad),
      turnosConVariosEncajes: media(d.dobles),
      tiposPorMapa: media(d.distintas),
      mapasConPradera: porcentaje(d.campo, cantidad),
      mapasConTurbal: porcentaje(d.turbal, cantidad),
      completanPueblo: porcentaje(d.pueblo, cantidad),
      ...(i === 1 ? {} : { fichasSinLugar: d.bloqueos, manosConEncajePosible: porcentaje(d.conEncaje, d.turnos) }),
      ...(i === 0 ? { manosQueExigenGirarParaEncajar: porcentaje(d.soloGirando, d.turnos) } : {}),
    }),
  )
}
const { oferta, usadas } = filas[0]
console.log(
  JSON.stringify({
    porPartidaConGiro: Object.fromEntries(
      [...oferta.keys()].sort().map((k) => [
        k,
        {
          ofrecidas: media(oferta.get(k)!),
          jugadas: media(usadas.get(k) ?? 0),
        },
      ]),
    ),
  }),
)

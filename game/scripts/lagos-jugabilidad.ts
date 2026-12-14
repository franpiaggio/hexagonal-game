import { viajes, contornoRegion } from '../demos/09-dos-lagos/regiones.ts'
// Desde game/ con Node 24 ejecutar node scripts/lagos-jugabilidad.ts 500
// Cada partida se repite con dado y sin dado. Se usa el motor de reglas
// de la demo, sin renderer. La Semilla determina los desempates de cada bot.
import assert from 'node:assert/strict'
import type { Axial } from '../src/shared/hex.ts'
import { createRng } from '../src/shared/random.ts'
import { variante } from '../src/shared/variante.ts'
import { Partida, TURNOS, cantidadDisenos, editable, tipoDe, vecinas, type Pieza } from '../demos/09-dos-lagos/partida.ts'
import { paisajes, PREMIO, LIMITE_PUENTES, TURNO_ESTRENO, type Premio } from '../demos/09-dos-lagos/encargos.ts'
import { giros } from '../demos/09-dos-lagos/conexiones.ts'
import { objetivosActuales } from '../demos/09-dos-lagos/objetivos.ts'

const perfiles = ['casual', 'constructor', 'objetivos'] as const
type Perfil = (typeof perfiles)[number]
type Opcion = { c: Axial; tipo: Pieza; giro?: number; premio: Premio }
type Objetivo = ReturnType<typeof objetivosActuales>[number]
const basicas: Pieza[] = ['pueblo', 'lago', 'monte', 'bosque']

// Preparar esquinas para un trío activo, sin adelantar la mano siguiente.
// Las parejas se arman sobre dos bordes consecutivos de una Celda libre.
function preparar(p: Partida, o: Opcion, activos: Objetivo[]) {
  const corona = vecinas(o.c)
  const lados = corona.map((c) => tipoDe(p.board.get(c)?.def))
  let valor = 0
  for (let i = 0; i < 6; i++) {
    if (lados[i] || !editable(corona[i])) continue
    for (const otro of [lados[(i + 1) % 6], lados[(i + 5) % 6]]) {
      if (!otro) continue
      if (
        activos.some(({ trio: t }) => {
          const j = t.findIndex((k) => k === o.tipo)
          return j >= 0 && t.some((k, index) => index !== j && k === otro)
        })
      )
        valor++
    }
  }
  return valor
}

function estado(p: Partida) {
  return [
    p.puntos,
    p.restantes,
    p.logros,
    p.mano,
    p.nuevas,
    p.abiertos,
    p.regiones,
    p.pedidos,
    p.entregas,
    p.servicios,
    p.puentes,
    p.estrellas,
    p.mano.map((t) => p.patron(t)),
  ]
}
function jugar(seed: number, clasico: boolean, perfil: Perfil) {
  const p = new Partida(seed, clasico)
  const dado = new Partida(seed, clasico)
  const rng = createRng(seed ^ 0xacf1)
  const visual = createRng(seed ^ 0x9e3779b1)
  const meta = clasico ? 3 : paisajes.length
  const porEstreno = clasico ? PREMIO : TURNO_ESTRENO
  const limite = TURNOS + porEstreno * meta + (clasico ? 0 : LIMITE_PUENTES)
  const ausencias = basicas.map(() => 0)
  const pares = new Set<Pieza>()
  const colocadas = new Set<Pieza>()
  let sequia = 0,
    manosConTrio = 0,
    variantes = 0,
    ediciones = 0,
    pruebas = 0,
    repetidas = 0,
    previa = ''
  while (!p.fin) {
    const ctx = [seed, clasico ? 'Clásico' : 'Travesía', perfil, p.moves + 1].join(' / ')
    assert.equal(p.mano.length, 3, ctx)
    assert.equal(new Set(p.mano).size, 3, ctx)
    const clave = [...p.mano].sort().join(',')
    if (previa === clave) repetidas++
    previa = clave
    basicas.forEach((k, i) => {
      ausencias[i] = p.mano.includes(k) ? 0 : ausencias[i] + 1
      sequia = Math.max(sequia, ausencias[i])
    })
    const opciones: Opcion[] = []
    const activos = objetivosActuales(p).filter((o) => !o.completo || o.pedido)
    for (const tipo of p.mano) {
      const antes = opciones.length
      const total = giros(p.patron(tipo))
      for (const c of p.abiertos) {
        for (let g = 0; g < total; g++) {
          const giro = total === 1 ? undefined : g
          const premio = p.calcular(c, tipo, giro)
          assert.deepEqual(dado.calcular(c, tipo, giro), premio, ctx)
          pruebas++
          if (premio) opciones.push({ c, tipo, giro, premio })
        }
      }
      assert.ok(opciones.length > antes, ctx + ' ' + tipo + ' sin lugar')
    }
    // Una pista dorada debe enumerar exactamente las fichas que sirven
    // para ese objetivo aunque haya varios disponibles a la vez.
    for (const { pedido, indice, posibles } of activos) {
      const fichas = p.mano.filter((k) =>
        opciones.some(
          ({ tipo, premio }) => tipo === k && (pedido ? premio.pedidos.includes(pedido) : premio.estrenos.includes(indice)),
        ),
      )
      assert.deepEqual(posibles, fichas, ctx)
    }
    if (activos.some((o) => o.posibles.length)) manosConTrio++
    // Casual maximiza puntos la mitad de los turnos. Constructor prioriza
    // conectar pares de los cuatro Terrenos básicos antes de densificar.
    // Objetivos prioriza estrenar tríos y preparar esquinas aún abiertas.
    const azar = perfil === 'casual' && rng.chance(0.5)
    const valor = (o: Opcion) => {
      const { tipo, premio } = o
      if (azar) return 0
      if (perfil === 'constructor' && basicas.includes(tipo)) {
        const nuevo = !pares.has(tipo)
        const unir = premio.iguales ? (nuevo ? 80 : 14) : nuevo && !colocadas.has(tipo) ? 32 : 0
        return premio.puntos + unir
      }
      if (perfil === 'objetivos')
        return premio.puntos + 100 * premio.nuevos + (p.restantes > 1 ? 18 * preparar(p, o, activos) : 0)
      return premio.puntos
    }
    let max = -Infinity
    let opcion = opciones[0]
    for (const o of rng.shuffle(opciones)) {
      const v = valor(o)
      if (v > max) {
        max = v
        opcion = o
      }
    }
    const { c, tipo, giro, premio } = opcion
    const n = visual.int(0, cantidadDisenos(tipo) - 1)
    if (n > 0) variantes++
    const antes = estado(p)
    const puntos = p.puntos
    const restantes = p.restantes
    const entregas = p.entregas
    const servicios = p.servicios
    assert.ok(p.place(c, tipo, 0, giro), ctx)
    if (!clasico) assert.deepEqual(p.regiones, premio.regiones, ctx)
    assert.ok(dado.place(c, tipo, n, giro), ctx)
    assert.equal(variante(dado.board.get(c)!.def), n, ctx)
    assert.equal(p.puntos, puntos + premio.puntos, ctx)
    assert.equal(p.restantes, restantes - 1 + premio.extra, ctx)
    assert.equal(p.entregas, entregas + premio.pedidos.length, ctx)
    assert.equal(p.servicios, servicios + premio.servicios, ctx)
    assert.ok(dado.undo(), ctx)
    assert.deepEqual(estado(dado), antes, ctx)
    assert.ok(dado.redo(), ctx)
    assert.deepEqual(estado(dado), estado(p), ctx)
    // También editar una ficha ya colocada. El historial de la segunda
    // partida queda más largo, pero la mano debe seguir sincronizada.
    if (!p.fin && cantidadDisenos(tipo) > 1 && p.moves % 3 === 1) {
      const nuevo = (n + 1) % cantidadDisenos(tipo)
      const previa = dado.previewDesign(c, nuevo)
      assert.equal(variante(dado.board.get(c)!.def), n, ctx)
      assert.ok(dado.setDesign(c, nuevo), ctx)
      assert.deepEqual(dado.board.cells, previa.cells, ctx)
      assert.ok(dado.undo(), ctx)
      assert.equal(variante(dado.board.get(c)!.def), n, ctx)
      assert.ok(dado.redo(), ctx)
      assert.equal(variante(dado.board.get(c)!.def), nuevo, ctx)
      assert.deepEqual(estado(dado), estado(p), ctx)
      ediciones++
    }
    colocadas.add(tipo)
    if (premio.iguales) pares.add(tipo)
    assert.ok(p.moves <= limite, ctx)
  }
  const cargada = Partida.load(dado.save())
  assert.ok(cargada)
  assert.deepEqual(cargada.board.cells, dado.board.cells)
  assert.deepEqual(estado(cargada), estado(p))
  const trios = p.logros.filter(Boolean).length
  assert.equal(p.moves, TURNOS + porEstreno * trios + Math.min(p.puentes, LIMITE_PUENTES))
  const metas = p.regiones.map((v, i) => v.cantidad >= viajes[i].meta)
  const macizos = basicas.map((tipo) =>
    p.cells.some((c) => tipoDe(p.board.get(c)?.def) === tipo && contornoRegion(p.board, c).length >= 3),
  )
  return {
    metas,
    macizos,
    puntos: p.puntos,
    turnos: p.moves,
    trios,
    completa: trios === meta,
    estrellas: p.estrellas,
    entregas: p.entregas,
    servicios: p.servicios,
    puentes: p.puentes,
    pares,
    manosConTrio,
    sequia,
    variantes,
    ediciones,
    pruebas,
    repetidas,
  }
}

const cantidad = Number(process.argv[2] ?? 100)
assert.ok(Number.isSafeInteger(cantidad) && cantidad > 0)
function resumir(perfil: Perfil, clasico: boolean) {
  const partidas = Array.from({ length: cantidad }, (_, i) => jugar(i + 1, clasico, perfil)).sort((a, b) => a.puntos - b.puntos)
  type Fila = (typeof partidas)[number]
  const suma = (f: (p: Fila) => number | boolean) => partidas.reduce((s, p) => s + Number(f(p)), 0)
  const media = (f: (p: Fila) => number) => +(suma(f) / cantidad).toFixed(2)
  const porcentaje = (n: number, total = cantidad) => ((n * 100) / total).toFixed(1) + '%'
  const manos = suma((p) => p.turnos)
  return {
    modo: clasico ? 'Clásico' : 'Travesía',
    perfil,
    partidas: cantidad,
    manos,
    jugadasEvaluadas: suma((p) => p.pruebas),
    dadoNoCero: suma((p) => p.variantes),
    ediciones: suma((p) => p.ediciones),
    manosRepetidas: suma((p) => p.repetidas),
    peorSequiaBasica: Math.max(...partidas.map((p) => p.sequia)),
    manosConObjetivoPosible: porcentaje(
      suma((p) => p.manosConTrio),
      manos,
    ),
    puntosP50: partidas[Math.ceil(cantidad / 2) - 1].puntos,
    turnos: media((p) => p.turnos),
    trios: media((p) => p.trios),
    todos: porcentaje(suma((p) => p.completa)),
    tresEstrellas: porcentaje(suma((p) => p.estrellas === 3)),
    ...(clasico
      ? {}
      : {
          pedidosCumplidos: media((p) => p.entregas),
          casasConServicio: media((p) => p.servicios),
          puentes: media((p) => p.puentes),
        }),
    ...Object.fromEntries(basicas.map((k) => ['par_' + k, porcentaje(suma((p) => p.pares.has(k)))])),
    ...Object.fromEntries(basicas.slice(1).map((k, i) => ['grupo3_' + k, porcentaje(suma((p) => p.macizos[i + 1]))])),
    ...(clasico ? {} : Object.fromEntries(viajes.map((v, i) => [v.titulo, porcentaje(suma((p) => p.metas[i]))]))),
    ...(clasico
      ? {}
      : {
          todasRegiones: porcentaje(suma((p) => p.metas.every(Boolean))),
          regiones: media((p) => p.metas.filter(Boolean).length),
        }),
    cuatroPares: porcentaje(suma((p) => basicas.every((k) => p.pares.has(k)))),
  }
}

for (const perfil of perfiles) {
  for (const clasico of [false, true]) console.log(JSON.stringify(resumir(perfil, clasico)))
}

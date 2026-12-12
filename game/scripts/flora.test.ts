import { type Group, type Mesh, MeshLambertMaterial } from 'three'
import { Landscape, release } from '../demos/06-valle/paisaje.ts'
import { arteDelMapa, maqueta, sinLagos } from '../demos/09-dos-lagos/maqueta.ts'
import test from 'node:test'
import assert from 'node:assert/strict'
import { neighbor, hexRegion, type Axial } from '../src/shared/hex.ts'
import { APOTHEM, dirOf, fieldOf, buildTile } from '../demos/05-juego/terrain.ts'
import { Partida, ORIGEN, ficha } from '../demos/09-dos-lagos/partida.ts'
import { firmaBosque, nivelDosel, perfilBosque, rodales, type Pie, type Arbol } from '../demos/09-dos-lagos/flora.ts'
import { arboleda } from '../demos/09-dos-lagos/arboleda.ts'
import { cauces } from '../demos/09-dos-lagos/mixtas.ts'
import { distanciaArroyo } from '../demos/09-dos-lagos/arroyos.ts'
import { cordillera } from '../demos/09-dos-lagos/cordillera.ts'

const lados = [0, 1, 2, 3, 4, 5]
const pies: Pie[] = lados.flatMap((lado) => {
  const [nx, nz] = dirOf(lado)
  return [
    { x: nx * 1.28, y: 0.1, z: nz * 1.28, r: 0.36 },
    { x: nx * 0.91 - nz * 0.47, y: 0.1, z: nz * 0.91 + nx * 0.47, r: 0.26 },
  ]
})

test('los dos lados de cada unión de Bosques acuerdan un árbol principal y separan las copas emergentes', () => {
  for (let a = 0; a < 6; a++)
    for (let b = 0; b < 6; b++)
      for (let lado = 0; lado < 6; lado++) {
        const mapa = new Partida().board
        const otro = neighbor(ORIGEN, lado)
        mapa.put(ficha('bosque', 123, a)!, 0, ORIGEN)
        mapa.put(ficha('bosque', 124 + lado, b)!, 0, otro)
        const izq = rodales(mapa.get(ORIGEN)!, pies, mapa)
        const der = rodales(mapa.get(otro)!, pies, mapa)
        assert.equal(izq[lado * 2].especie, der[((lado + 3) % 6) * 2].especie)
        for (let i = 0; i < pies.length; i += 2) assert.ok(izq[i].porte + izq[i + 1].porte < 4)
      }
})

test('al añadir Lago sólo cambia su frente, y en el límite arbolado del Cerro la lenga es baja', () => {
  const mapa = new Partida().board
  mapa.put(ficha('bosque', 151)!, 0, ORIGEN)
  const bosque = mapa.get(ORIGEN)!
  const anterior = rodales(bosque, pies, mapa)
  assert.equal(perfilBosque(bosque, mapa), 'Bosque mixto')
  for (let lado = 0; lado < 6; lado++) {
    const nuevo = mapa.clone()
    nuevo.put(ficha('lago', 234 + lado)!, 0, neighbor(ORIGEN, lado))
    assert.equal(perfilBosque(bosque, nuevo), 'Bosque de ribera')
    const plan = rodales(bosque, pies, nuevo)
    assert.equal(plan[lado * 2].especie, 'arrayan')
    for (const [i, arbol] of plan.entries()) if (arbol.lado !== lado) assert.deepEqual(arbol, anterior[i])
  }
  const cerro = { cell: ORIGEN, def: ficha('monte', 122)!, rot: 0 }
  const alto = rodales(
    cerro,
    pies.map((p) => ({ ...p, y: 0.72 })),
  )
  assert.ok(alto.every((a) => a.especie === 'lenga' && a.porte === 0))
})

test('los seis perfiles producen copas distintas y conservan los pies y especies entre estaciones', () => {
  const planes = new Set<string>()
  const anclas = new Set<string>()
  const especies = new Set<string>()
  for (let opcion = 0; opcion < 6; opcion++) {
    const mapa = new Partida().board
    mapa.put(ficha('bosque', 91, opcion)!, 0, ORIGEN)
    mapa.put(ficha('lago', 92)!, 0, neighbor(ORIGEN, 3))
    const p = mapa.get(ORIGEN)!
    const f = fieldOf(p)
    const { ground, soil, water } = buildTile(f, [f])
    const verano = arboleda(p, f, [f], ground, 'bariloche', mapa)
    const otono = arboleda(p, f, [f], ground, 'lacar', mapa)
    const plan: Arbol[] = verano.userData.rodales
    assert.deepEqual(plan, otono.userData.rodales)
    for (const a of plan) especies.add(a.especie)
    planes.add(JSON.stringify(plan.map((a) => a.especie)))
    const posiciones = (g: typeof verano) => JSON.stringify(g.userData.arboles.map(({ x, y, z }: Pie) => [x, y, z]))
    anclas.add(posiciones(verano))
    anclas.add(posiciones(otono))
    assert.ok(plan.length >= 12 && plan.length <= 22)
    assert.ok(verano.getAttribute('position').count < 11000)
    for (const g of [verano, otono]) {
      for (const att of ['position', 'normal', 'color']) assert.ok(g.getAttribute(att).array.every(Number.isFinite))
      g.dispose()
    }
    ground.dispose()
    soil.dispose()
    water?.dispose()
  }
  assert.equal(planes.size, 6)
  assert.equal(anclas.size, 1)
  for (const nombre of ['arrayan', 'nire', 'cipres', 'coihue', 'lenga', 'pehuen']) assert.ok(especies.has(nombre))
})

test('el Lago modifica la ribera en el Mapa igual que en la vista previa y deshacer conserva el bosque lejano', () => {
  const terreno = new Landscape()
  const inicial = new Partida().board
  const lejano = { q: -2, r: 1 }
  inicial.put(ficha('bosque', 37)!, 0, ORIGEN)
  inicial.put(ficha('bosque', 38)!, 0, lejano)
  function actualizar(mapa: Partida['board']) {
    terreno.art = arteDelMapa(mapa, 'bariloche', [])
    terreno.sync(sinLagos(mapa))
    return terreno.at(ORIGEN)!
  }
  const plan = (g: Group): Arbol[] => (g.children[2] as Mesh).geometry.userData.rodales
  const seco = plan(actualizar(inicial))
  const remoto = terreno.at(lejano)
  const conLago = inicial.clone()
  conLago.put(ficha('lago', 39)!, 0, neighbor(ORIGEN, 1))
  const material = new MeshLambertMaterial()
  const previa = maqueta(conLago, ORIGEN, 'bariloche', material)
  const humedo = plan(actualizar(conLago))
  assert.ok(humedo.some((a) => a.especie === 'arrayan' && a.lado === 1))
  assert.deepEqual(humedo, plan(previa.children[0] as Group))
  assert.notDeepEqual(humedo, seco)
  assert.equal(terreno.at(lejano), remoto)
  assert.deepEqual(plan(actualizar(inicial)), seco)
  release(previa)
  release(terreno.group)
  material.dispose()
})

test('la región se resuelve sin depender del orden de colocación y evita saltos de dos estratos', () => {
  const celdas = hexRegion(3)
  const alturas = new Set<number>()
  for (let seed = 0; seed < 24; seed++) {
    const a = new Partida().board,
      b = new Partida().board
    const agregar = (mapa: Partida['board'], celda: Axial) => {
      const n = seed * 300 + 150 + celda.q + 17 * celda.r
      mapa.put(ficha('bosque', n, seed % 2 ? n % 6 : 0)!, 0, celda)
    }
    for (const c of celdas) agregar(a, c)
    for (const c of [...celdas].reverse()) agregar(b, c)
    const firmas = celdas.map((c) => firmaBosque(a.get(c)!, a))
    for (const c of celdas) {
      const nivel = nivelDosel(a.get(c)!, a)
      alturas.add(nivel)
      for (const k of lados) {
        const otro = a.get(neighbor(c, k))
        if (otro) assert.ok(Math.abs(nivel - nivelDosel(otro, a)) <= 1)
      }
    }
    assert.deepEqual(
      [...celdas]
        .reverse()
        .map((c) => firmaBosque(b.get(c)!, b))
        .reverse(),
      firmas,
    )
    agregar(b, { q: 7, r: -4 })
    assert.deepEqual(
      celdas.map((c) => firmaBosque(b.get(c)!, b)),
      firmas,
    )
  }
  assert.equal(alturas.size, 3)
})

// Las posiciones de los pies se guardan en el sistema local de la ficha.
// En cada unión comparamos las copas en un marco y los colores en el otro.
function muestra(mapa: Partida['board'], c: Axial, lado: number) {
  const p = mapa.get(c)!
  const campo = fieldOf(p)
  const alrededor = lados.flatMap((k) => {
    const v = mapa.get(neighbor(c, k))
    return v ? [fieldOf(v)] : []
  })
  const { ground, soil, water } = buildTile(campo, [campo, ...alrededor])
  if (p.def.kind === 'monte') cordillera(ground, p, mapa)
  const g = arboleda(p, campo, [campo, ...alrededor], ground, 'bariloche', mapa)
  const pies: Pie[] = g.userData.arboles
  const [nx, nz] = dirOf(lado)
  const pos = ground.getAttribute('position')
  const color = ground.getAttribute('color')
  const borde: number[][] = []
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) - campo.cx,
      z = pos.getZ(i) - campo.cz
    const u = z * nx - x * nz
    if (x * nx + z * nz > APOTHEM && Math.abs(u) < 0.6) borde.push([u, color.getX(i), color.getY(i), color.getZ(i)])
  }
  assert.ok(g.getAttribute('position').count < 11000)
  for (const malla of [ground, soil, water, g]) malla?.dispose()
  return { pies, borde: borde.sort((a, b) => a[0] - b[0]) }
}

test('las masas de árboles y la sombra continúan entre Bosques en los seis rumbos', () => {
  for (const lado of lados)
    for (const arroyo of [false, true]) {
      const mapa = new Partida().board
      const c = neighbor(ORIGEN, lado)
      const primero = ficha('bosque', 87 + lado, lado)!
      if (arroyo) primero.rumbo = lado
      mapa.put(primero, 0, ORIGEN)
      mapa.put(ficha('bosque', 525 + lado, 5 - lado)!, 0, c)
      const a = muestra(mapa, ORIGEN, lado),
        b = muestra(mapa, c, (lado + 3) % 6)
      const [nx, nz] = dirOf(lado)
      const distancia = Math.min(
        ...a.pies.flatMap((u) => b.pies.map((v) => Math.hypot(u.x - v.x - 2 * APOTHEM * nx, u.z - v.z - 2 * APOTHEM * nz))),
      )
      assert.ok(distancia > 0.3 && distancia < 0.7)
      assert.equal(a.borde.length, b.borde.length)
      assert.ok(a.borde.length > 5)
      b.borde.reverse()
      for (let i = 0; i < a.borde.length; i++)
        for (const canal of [1, 2, 3]) {
          assert.ok(Math.abs(a.borde[i][canal] - b.borde[i][canal]) < (arroyo ? 0.002 : 0.00001))
        }
    }
})

test('el bosque deja libre el cauce al recibir arroyos por cada combinación de lados', () => {
  for (let mask = 0; mask < 64; mask++) {
    const mapa = new Partida().board
    mapa.put(ficha('bosque', 127 + mask * 40, mask % 6)!, 0, ORIGEN)
    for (const lado of lados) {
      const v = ficha('bosque', 345 + lado, lado)!
      if (mask & (1 << lado)) v.rumbo = (lado + 3) % 6
      mapa.put(v, 0, neighbor(ORIGEN, lado))
    }
    const agua = cauces(mapa.get(ORIGEN)!, mapa)
    assert.deepEqual(
      agua,
      lados.filter((lado) => mask & (1 << lado)),
    )
    const { pies } = muestra(mapa, ORIGEN, 0)
    assert.ok(pies.length >= 9 && pies.length <= 22)
    for (const pie of pies) assert.ok(distanciaArroyo(pie.x, pie.z, agua) > 0.35)
  }
})

test('la ladera dirige el arbolado hacia el Bosque y deja abierta la cumbre', () => {
  for (const lado of lados) {
    const mapa = new Partida().board
    const cerro = ficha('monte', 243 + 19 * lado, 18 + lado)!
    cerro.rumbo = lado
    mapa.put(cerro, 0, ORIGEN)
    mapa.put(ficha('bosque', 328 + 23 * lado, lado)!, 0, neighbor(ORIGEN, lado))
    const { pies } = muestra(mapa, ORIGEN, lado)
    const [nx, nz] = dirOf(lado)
    const frente = pies.filter((v) => nx * v.x + nz * v.z > 0.3)
    assert.ok(frente.length >= 6)
    assert.ok(frente.some((v) => nx * v.x + nz * v.z > 1.35))
    assert.ok(pies.every((v) => v.y <= 1.35))
  }
})

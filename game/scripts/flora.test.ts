import { type Group, type Mesh, MeshLambertMaterial } from 'three'
import { Landscape, release } from '../demos/06-valle/paisaje.ts'
import { arteDelMapa, maqueta, sinLagos } from '../demos/09-dos-lagos/maqueta.ts'
import test from 'node:test'
import assert from 'node:assert/strict'
import { neighbor } from '../src/shared/hex.ts'
import { dirOf, fieldOf, buildTile } from '../demos/05-juego/terrain.ts'
import { Partida, ORIGEN, ficha } from '../demos/09-dos-lagos/partida.ts'
import { perfilBosque, rodales, type Pie, type Arbol } from '../demos/09-dos-lagos/flora.ts'
import { arboleda } from '../demos/09-dos-lagos/arboleda.ts'

const pies: Pie[] = [0, 1, 2, 3, 4, 5].flatMap((lado) => {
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

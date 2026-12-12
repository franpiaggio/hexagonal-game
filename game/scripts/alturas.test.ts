import assert from 'node:assert/strict'
import test from 'node:test'
import { Board, type Placed } from '../demos/05-juego/rules.ts'
import { APOTHEM, buildTile, dirOf, fieldOf } from '../demos/05-juego/terrain.ts'
import { nivelCerro, relieve } from '../demos/09-dos-lagos/alturas.ts'
import { cordillera } from '../demos/09-dos-lagos/cordillera.ts'
import { ficha, SILUETAS } from '../demos/09-dos-lagos/partida.ts'
import { neighbor } from '../src/shared/hex.ts'
import { createRng } from '../src/shared/random.ts'

const centro = { q: 0, r: 0 }
const lados = [0, 1, 2, 3, 4, 5]

function terreno(b: Board, p: Placed) {
  const f = fieldOf(p)
  const campos = lados.flatMap((lado) => {
    const v = b.get(neighbor(p.cell, lado))
    return v && v.def.kind !== 'lago' ? [fieldOf(v)] : []
  })
  const { ground, soil } = buildTile(f, [f, ...campos])
  cordillera(ground, p, b)
  soil.dispose()
  ground.translate(-f.cx, 0, -f.cz)
  return ground
}

test('el nivel elegido modifica la altura y la nieve de las seis siluetas sin cambiar de familia', () => {
  const familias = new Set<number>()
  for (let silueta = 0; silueta < SILUETAS; silueta++) {
    let familia: number | undefined
    let anterior = 0
    for (const nivel of [1, 2, 3]) {
      const b = new Board(createRng(7))
      b.put(ficha('monte', 734, nivel * SILUETAS + silueta)!, 0, centro)
      const g = terreno(b, b.get(centro)!)
      const datos = g.userData.cordillera
      familia ??= datos.familia
      assert.equal(datos.familia, familia)
      familias.add(datos.familia)
      assert.equal(datos.nivel, nivel)
      const pos = g.getAttribute('position')
      const color = g.getAttribute('color')
      let cumbre = 0
      for (let i = 1; i < pos.count; i++) if (pos.getY(i) > pos.getY(cumbre)) cumbre = i
      const y = pos.getY(cumbre)
      assert.ok(y > anterior + 0.45 && y <= 4.5)
      if (nivel === 1) assert.ok(y > 1.5 && y < 2 && color.getZ(cumbre) < 0.6)
      if (nivel === 3) assert.ok(y > 3.5 && color.getZ(cumbre) > 0.6)
      anterior = y
      g.dispose()
    }
  }
  assert.equal(familias.size, SILUETAS)
})

test('WFC resuelve las 16.384 combinaciones de altura automática y manual en el primer anillo', () => {
  const b = new Board(createRng(2))
  const celdas = [centro, ...lados.map((lado) => neighbor(centro, lado))]
  for (const [i, c] of celdas.entries()) b.put(ficha('monte', 107 + i)!, 0, c)
  const piezas = celdas.map((c) => b.get(c)!)
  for (let caso = 0; caso < 4 ** 7; caso++) {
    for (const [i, p] of piezas.entries()) {
      const n = (caso >> (2 * i)) & 3
      p.def = ficha('monte', 107 + i, SILUETAS * n)!
    }
    const { nivel, nieve, pasos } = relieve(piezas[0], b)
    if (caso & 3) assert.equal(nivel, caso & 3)
    assert.ok(nieve < nivel && nieve >= nivel - 2)
    assert.equal(pasos.length, 6)
    for (const { cota, hombro } of pasos) {
      assert.ok(cota <= hombro && hombro <= cota + 1)
      assert.ok(hombro < nivel && hombro >= nivel - 2)
    }
  }
})

test('las orillas favorecen los faldeos y el Terreno a dos Celdas de distancia no afecta la altura', () => {
  let costa = 0
  let interior = 0
  const niveles = new Set<number>()
  for (let seed = 1; seed <= 128; seed++) {
    const b = new Board(createRng(seed))
    b.put(ficha('monte', seed * 300 + 150)!, 0, centro)
    const p = b.get(centro)!
    const aislado = nivelCerro(p, b)
    niveles.add(aislado)
    interior += aislado
    b.put(ficha('lago', seed + 19)!, 0, { q: 2, r: 0 })
    assert.equal(nivelCerro(p, b), aislado)
    b.put(ficha('lago', seed + 18)!, 0, { q: 1, r: 0 })
    costa += nivelCerro(p, b)
  }
  assert.equal(niveles.size, 3)
  assert.ok(costa < interior - 20)
})

function borde(g: ReturnType<typeof terreno>, lado: number) {
  const [nx, nz] = dirOf(lado)
  const p = g.getAttribute('position')
  const n = g.getAttribute('normal')
  const c = g.getAttribute('color')
  const muestras = []
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i)
    if (x * nx + z * nz < APOTHEM - 0.001) continue
    muestras.push([x * nz - z * nx, p.getY(i), n.getX(i), n.getY(i), n.getZ(i), c.getX(i), c.getY(i), c.getZ(i)])
  }
  return muestras.sort((a, b) => a[0] - b[0])
}

test('las tres alturas encajan en las seis direcciones, incluso con lagos junto a los pasos', () => {
  for (const nivel of [0, 1, 2, 3]) {
    const b = new Board(createRng(372))
    b.put(ficha('monte', 215, nivel * SILUETAS)!, 0, centro)
    for (const lado of lados) {
      const c = neighbor(centro, lado)
      const opcion = lado % 4
      if (lado === 4 && nivel === 0) b.put(ficha('lago', 22)!, 0, c)
      else b.put(ficha('monte', 340 + lado, opcion * SILUETAS + lado)!, lado, c)
    }
    const g = terreno(b, b.get(centro)!)
    for (const lado of lados) {
      const vecina = b.get(neighbor(centro, lado))!
      if (vecina.def.kind === 'lago') continue
      const h = terreno(b, vecina)
      const a = borde(g, lado)
      const b2 = borde(h, lado + 3).reverse()
      assert.equal(a.length, b2.length)
      assert.ok(a.some((v) => v[1] > 1))
      for (const [i, muestra] of a.entries()) {
        for (let j = 1; j < muestra.length; j++) assert.ok(Math.abs(muestra[j] - b2[i][j]) < 1e-4)
      }
      h.dispose()
    }
    g.dispose()
  }
})

test('la ladera se abre hacia el borde elegido sin cambiar de silueta, altitud ni manto', () => {
  for (const silueta of lados) {
    const b = new Board(createRng(27))
    const nivel = silueta % 4
    const def = ficha('monte', 734, nivel * SILUETAS + silueta)!
    b.put(def, 0, centro)
    const p = b.get(centro)!
    const inicial = relieve(p, b)
    let maxima: number | undefined
    let familia: number | undefined
    for (const rumbo of lados) {
      p.def = Object.assign({ ...def }, { rumbo })
      const g = terreno(b, p)
      const datos = g.userData.cordillera
      familia ??= datos.familia
      assert.equal(datos.familia, familia)
      assert.equal(datos.nivel, inicial.nivel)
      assert.equal(datos.manto, inicial.nieve)
      const [nx, nz] = dirOf(rumbo)
      const pos = g.getAttribute('position')
      const rgb = g.getAttribute('color')
      const frente: number[] = [],
        fondo: number[] = []
      let cima = 0,
        verde = 0
      for (let i = 0; i < pos.count; i++) {
        cima = Math.max(cima, pos.getY(i))
        const x = pos.getX(i),
          z = pos.getZ(i)
        const d = nx * x + nz * z
        if (Math.abs(d) < 0.46 || Math.abs(d) > 1.38 || Math.abs(nx * z - nz * x) > 0.65) continue
        if (d > 0) {
          frente.push(pos.getY(i))
          verde += rgb.getY(i) - rgb.getX(i)
        } else fondo.push(pos.getY(i))
      }
      maxima ??= cima
      const media = (a: number[]) => a.reduce((s, y) => s + y, 0) / a.length
      assert.ok(Math.abs(cima - maxima) < 0.001)
      assert.ok(media(fondo) > media(frente) + 0.32)
      assert.ok(verde / frente.length > 0.07)
      g.dispose()
    }
  }
})

test('una cadena con laderas opuestas, bosques y lagos mantiene las seis juntas a ras', () => {
  const origen = { q: -3, r: 2 }
  for (const lado of lados)
    for (const giro of lados) {
      const b = new Board(createRng(43))
      const vecina = neighbor(origen, lado)
      const a = ficha('monte', 441, giro * 4 + (lado % 4))!
      const c = ficha('monte', 442, 23 - giro * 4 - (lado % 4))!
      b.put(Object.assign(a, { rumbo: giro }), 0, origen)
      b.put(Object.assign(c, { rumbo: (giro + 3) % 6 }), 0, vecina)
      b.put(ficha('lago', 445)!, 0, neighbor(origen, lado + 1))
      b.put(ficha(giro % 2 ? 'monte' : 'bosque', 483)!, 0, neighbor(origen, lado - 1))
      const m = terreno(b, b.get(origen)!)
      const n = terreno(b, b.get(vecina)!)
      const x = borde(m, lado)
      const y = borde(n, lado + 3).reverse()
      assert.equal(x.length, y.length)
      assert.ok(x.some(([_, h]) => h > 1))
      for (const [i, muestra] of x.entries()) {
        for (let j = 1; j < muestra.length; j++) assert.ok(Math.abs(muestra[j] - y[i][j]) < 1e-4)
      }
      m.dispose()
      n.dispose()
    }
})

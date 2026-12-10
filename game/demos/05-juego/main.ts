import '../../src/shared/base.css'
import './style.css'
import {
  AgXToneMapping,
  BoxGeometry,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
} from 'three'
import { RenderPipeline, WebGPURenderer } from 'three/webgpu'
import {
  float,
  hash,
  length,
  mix,
  mrt,
  nodeObject,
  normalView,
  output,
  packNormalToRGB,
  pass,
  renderOutput,
  sample,
  saturation,
  screenUV,
  smoothstep,
  time,
  uniform,
  unpackRGBToNormal,
  vec2,
  vec3,
  vec4,
} from 'three/tsl'
import { ao } from 'three/addons/tsl/display/GTAONode.js'
import { bloom } from 'three/addons/tsl/display/BloomNode.js'
import { axialToWorld, key, type Axial } from '../../src/shared/hex.ts'
import { createRng } from '../../src/shared/random.ts'
import { HEX, NEED_ICON, STAR, STAR_ON, goalIcon } from './icons.ts'
import { MAPS, type MapDef } from './maps.ts'
import { mood as moodUniforms } from './materials.ts'
import { MOODS, type Mood } from './moods.ts'
import { Board, bestMove, makeDraw, offer, tileOf, type Outcome, type Placed, type TileDef } from './rules.ts'
import { APOTHEM, R, dirOf } from './terrain.ts'
import { loadHouses } from './village.ts'
import { loadKit } from './kit.ts'
import { World, dispose, type TileState } from './world.ts'

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T

// ------------------------------------------------------------------ renderer

const canvas = $<HTMLCanvasElement>('game')
const webgpu =
  !new URLSearchParams(location.search).has('webgl') &&
  (await Promise.race([
    navigator.gpu?.requestAdapter().then((a) => !!a, () => false) ?? Promise.resolve(false),
    new Promise<boolean>((r) => setTimeout(() => r(false), 6000)),
  ]))
const renderer = new WebGPURenderer({ canvas, antialias: true, forceWebGL: !webgpu })
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.toneMapping = AgXToneMapping
renderer.shadowMap.enabled = true
renderer.shadowMap.type = PCFShadowMap
await renderer.init()

const scene = new Scene()
const bgCenter = uniform(new Color('#5f7d86'))
const bgEdge = uniform(new Color('#16242a'))
scene.backgroundNode = mix(bgCenter, bgEdge, smoothstep(0.05, 0.9, length(screenUV.sub(vec2(0.5, 0.42)).mul(vec2(1.1, 1.0)))))

const hemi = new HemisphereLight('#dce9f0', '#6e6450', 1.2)
const sun = new DirectionalLight('#fff1dc', 3.3)
sun.castShadow = true
sun.shadow.mapSize.set(2048, 2048)
sun.shadow.bias = -0.0004
sun.shadow.normalBias = 0.03
sun.shadow.radius = 2
scene.add(hemi, sun, sun.target)

const camera = new PerspectiveCamera(24, window.innerWidth / window.innerHeight, 2, 400)
scene.add(camera)

// ------------------------------------------------------------------ post: AO, soft bloom, grade

const pipeline = new RenderPipeline(renderer)
pipeline.outputColorTransform = false
const scenePass = pass(scene, camera)
scenePass.setMRT(mrt({ output, normal: packNormalToRGB(normalView) }))
const sceneColor = scenePass.getTextureNode('output')
const normalTexture = scenePass.getTextureNode('normal')
const aoPass = ao(scenePass.getTextureNode('depth'), sample((uv) => unpackRGBToNormal(normalTexture.sample(uv))), camera)
aoPass.resolutionScale = 0.5
aoPass.radius.value = 0.35
aoPass.thickness.value = 0.6
const occlusion = nodeObject(aoPass).getTextureNode().r
const lit = vec4(sceneColor.rgb.mul(mix(float(1), occlusion, 0.75)), sceneColor.a)
const bloomStrength = uniform(0.05)
const glow = nodeObject(bloom(lit, 1, 0.55, 0.82)) as unknown as ReturnType<typeof vec4>
const display = renderOutput(lit.add(glow.mul(bloomStrength)))
const graded = saturation(display.rgb.sub(0.5).mul(1.06).add(0.5), 1.06)
const vignette = smoothstep(0.4, 1.05, length(screenUV.sub(0.5).mul(vec2(1.2, 1.0))))
const grain = hash(screenUV.x.mul(1913.7).add(screenUV.y.mul(7919.3)).add(time.mul(13.17))).sub(0.5).mul(0.014)
pipeline.outputNode = vec4(graded.mul(mix(float(1), float(0.8), vignette)).add(vec3(grain)), 1)

// ------------------------------------------------------------------ mood

const cloneMood = (m: Mood): Mood => {
  const out = { ...m } as Record<string, unknown>
  for (const k of Object.keys(out)) {
    const v = out[k]
    if (v instanceof Color || v instanceof Vector3) out[k] = v.clone()
  }
  return out as Mood
}
let targetMood = MOODS.dia
const mood = cloneMood(targetMood)

function blendMood(dt: number) {
  const a = 1 - Math.exp(-dt * 3)
  const m = mood as unknown as Record<string, unknown>
  const t = targetMood as unknown as Record<string, unknown>
  for (const k of Object.keys(t)) {
    const from = m[k]
    const to = t[k]
    if (from instanceof Color && to instanceof Color) from.lerp(to, a)
    else if (from instanceof Vector3 && to instanceof Vector3) from.lerp(to, a).normalize()
    else m[k] = (from as number) + ((to as number) - (from as number)) * a
  }
  bgCenter.value.copy(mood.bgCenter)
  bgEdge.value.copy(mood.bgEdge)
  sun.color.copy(mood.sunColor)
  sun.intensity = mood.sunIntensity
  hemi.color.copy(mood.hemiSky)
  hemi.groundColor.copy(mood.hemiGround)
  hemi.intensity = mood.hemiIntensity
  renderer.toneMappingExposure = mood.exposure
  bloomStrength.value = mood.bloom
  moodUniforms.grassTint.value.copy(mood.grassTint)
  moodUniforms.leafTint.value.copy(mood.leafTint)
  moodUniforms.needleTint.value.copy(mood.needleTint)
  moodUniforms.waterDeep.value.copy(mood.waterDeep)
  moodUniforms.waterShallow.value.copy(mood.waterShallow)
  moodUniforms.waterSky.value.copy(mood.waterSky)
  moodUniforms.snowLine.value = mood.snowLine
  moodUniforms.snowCover.value = mood.snowCover
  moodUniforms.ice.value = mood.ice
  moodUniforms.caustics.value = mood.caustics
  moodUniforms.saturation.value = mood.saturation
}

// ------------------------------------------------------------------ camera rig

const view = { yaw: 0.35, yawGoal: 0.35, elevation: 0.86, distance: 34, distanceGoal: 34, target: new Vector3(), targetGoal: new Vector3() }
const boardBounds = { minX: -4, maxX: 4, minZ: -4, maxZ: 4 }

function placeCamera() {
  const h = Math.cos(view.elevation) * view.distance
  camera.position.set(
    view.target.x + Math.sin(view.yaw) * h,
    view.target.y + Math.sin(view.elevation) * view.distance,
    view.target.z + Math.cos(view.yaw) * h,
  )
  camera.lookAt(view.target)
  // Sun follows the board so its shadow frustum stays tight.
  sun.position.copy(mood.sunDir).multiplyScalar(60).add(view.target)
  sun.target.position.copy(view.target)
}

function frameBoard(snap = false) {
  const cells = [...world_cells()]
  if (!cells.length) return
  let minX = Infinity
  let maxX = -Infinity
  let minZ = Infinity
  let maxZ = -Infinity
  for (const c of cells) {
    const [x, z] = axialToWorld(c.q, c.r, R)
    minX = Math.min(minX, x)
    maxX = Math.max(maxX, x)
    minZ = Math.min(minZ, z)
    maxZ = Math.max(maxZ, z)
  }
  Object.assign(boardBounds, { minX, maxX, minZ, maxZ })
  // Aim a little in front of the board's centre: the hand covers the bottom of the screen.
  view.targetGoal.set((minX + maxX) / 2 + Math.sin(view.yawGoal) * 3.4, 0, (minZ + maxZ) / 2 + Math.cos(view.yawGoal) * 3.4)
  const span = Math.max(maxX - minX, (maxZ - minZ) * 1.45) + R * 5
  view.distanceGoal = Math.min(80, Math.max(26, span / (2 * Math.tan((camera.fov * Math.PI) / 360)) / Math.max(0.9, camera.aspect * 0.75)))
  const sc = sun.shadow.camera
  const s = Math.max(maxX - minX, maxZ - minZ) / 2 + R * 5
  Object.assign(sc, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 160 })
  sc.updateProjectionMatrix()
  if (snap) {
    view.target.copy(view.targetGoal)
    view.distance = view.distanceGoal
  }
}

// ------------------------------------------------------------------ world + game state

const assetBase = new URL('../../assets/patagonia/', location.href).href
const [kit, houses] = await Promise.all([loadKit(`${assetBase}bosque.glb`), loadHouses(`${assetBase}casas/`)])
const world = new World(kit, houses)
scene.add(world.group)

type Anim = { obj: Object3D; t: number; delay: number; kind: 'drop' | 'bounce'; from: number }
const anims: Anim[] = []

type Slot = { def: TileDef; root: Group; inner: Group; rot: number; shown: number; t: number; out: boolean; lift: number }
const hand: (Slot | null)[] = [null, null, null]
const handRoot = new Group()
camera.add(handRoot)

let map: MapDef = MAPS[0]
let board = new Board(createRng(1))
let draw: () => TileDef = () => tileOf('pradera', 0)
/** Tiles left to place. Each turn offers three; placing one spends a turn, rewards add turns. */
let turns = 0
let selected = -1
let playing = false
let ended = false
/** The board plays itself, map after map, to show how one comes together. */
let auto = false
/** Bumped whenever a game starts or stops, so moves queued for an older game are dropped. */
let game = 0
const autoRng = createRng(7)
let hovered: Axial | undefined
let hoveredHand = -1

function* world_cells() {
  for (const p of board.cells.values()) yield p.cell
}

const stateOf = (p: Placed): TileState => {
  const id = key(p.cell.q, p.cell.r)
  return { level: board.villages.get(id)?.level ?? 1 }
}

function loadMap(def: MapDef, play: boolean) {
  game++
  map = def
  targetMood = MOODS[def.mood]
  clearHand()
  clearPreview()
  world.clear()
  anims.length = 0
  const seed = Math.floor(Math.random() * 1e9)
  board = new Board(createRng(seed))
  def.start.forEach((s, i) => board.put(tileOf(s.kind, -1 - i), s.rot ?? 0, { q: s.q, r: s.r }))
  board.settle()
  for (const p of board.cells.values()) world.add(p, stateOf)
  draw = makeDraw(createRng(seed + 1), def.kinds)
  turns = def.turns
  frameBoard(true)
  playing = play
  ended = false
  $('hud').hidden = !play
  $('pile').hidden = !play
  $('map-name').textContent = def.name
  $('end').hidden = true
  renderGoals()
  renderTags()
  updatePile()
  if (play) {
    // The starting tiles rise one after another.
    let i = 0
    for (const p of board.cells.values()) {
      const v = world.view(p.cell)!
      v.group.position.y = -6
      anims.push({ obj: v.group, t: 0, delay: 0.25 + i++ * 0.12, kind: 'drop', from: -6 })
    }
    setTimeout(deal, 700)
  }
}

// ------------------------------------------------------------------ hand

function clearHand() {
  for (let i = 0; i < 3; i++) {
    const s = hand[i]
    if (s) {
      handRoot.remove(s.root)
      dispose(s.inner)
    }
    hand[i] = null
  }
  selected = -1
  $('keys').hidden = true
}

function deal() {
  if (!playing || ended) return
  if (turns <= 0) return finish()
  // Three tiles that fit; the first one continues loose water or road when there is any.
  const offered = offer(board, draw)
  if (!offered.length) return finish()
  offered.forEach((def, i) => {
    const old = hand[i]
    if (old) {
      handRoot.remove(old.root)
      dispose(old.inner)
    }
    const inner = world.standalone({ def, rot: 0, cell: { q: 0, r: 0 } })
    inner.traverse((o) => {
      o.castShadow = false
      o.receiveShadow = false
      o.userData.slot = i
    })
    const root = new Group()
    root.add(inner)
    handRoot.add(root)
    hand[i] = { def, root, inner, rot: 0, shown: 0, t: -i * 0.08, out: false, lift: 0 }
  })
  updatePile()
  if (offered.length === 1 && !auto) select(0)
  if (auto) {
    const g = game
    setTimeout(() => g === game && autoMove(), 1100)
  }
}

/** The self-playing board picks a tile, turns it, shows where it goes, then lays it. */
function autoMove() {
  if (!auto || !playing || ended) return
  const slots = hand.map((s, i) => (s && !s.out ? i : -1)).filter((i) => i >= 0)
  const move = bestMove(board, slots.map((i) => hand[i]!.def), map.goals, autoRng)
  if (!move) return finish()
  const slot = slots[move.slot]
  const g = game
  select(slot)
  $('keys').hidden = true
  hovered = undefined
  hand[slot]!.rot = move.rot
  setTimeout(() => {
    if (g !== game) return
    hovered = move.cell
    previewKey = ''
    updatePreview()
    setTimeout(() => g === game && place(), 900)
  }, 600)
}

function discardHand(keep: number) {
  for (let i = 0; i < 3; i++) {
    const s = hand[i]
    if (!s || i === keep) continue
    s.out = true
    s.t = 0
  }
  selected = -1
  $('keys').hidden = true
}

function select(i: number) {
  if (!hand[i] || hand[i]!.out) return
  selected = selected === i ? -1 : i
  $('keys').hidden = selected < 0
  previewKey = ''
  updatePreview()
}

function rotate(step: number) {
  const s = hand[selected]
  if (!s) return
  s.rot += step
  previewKey = ''
  updatePreview()
}

function layoutHand(dt: number) {
  const D = 15
  const halfH = Math.tan((camera.fov * Math.PI) / 360) * D
  const scale = (halfH * 2 * 0.15) / (APOTHEM * 2)
  const spacing = APOTHEM * 2 * scale * 1.35
  const rest = new Vector3()
  for (let i = 0; i < 3; i++) {
    const s = hand[i]
    if (!s) continue
    s.t += dt
    const active = i === selected
    s.lift += ((active ? 1 : i === hoveredHand ? 0.4 : 0) - s.lift) * Math.min(1, dt * 12)
    rest.set((i - 1) * spacing, -halfH + halfH * 0.27 + s.lift * halfH * 0.13, -D)
    if (s.out) {
      // Discarded: sink and shrink out of view.
      const k = Math.min(1, s.t / 0.45)
      s.root.position.set(rest.x, rest.y - k * k * halfH * 0.6, rest.z)
      s.root.scale.setScalar(scale * (1 - k * 0.6))
      if (k >= 1) {
        handRoot.remove(s.root)
        dispose(s.inner)
        hand[i] = null
      }
      continue
    }
    const k = Math.max(0, Math.min(1, s.t / 0.5))
    const e = 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2
    s.root.position.set(rest.x, rest.y - (1 - e) * halfH * 0.5 + Math.sin(performance.now() / 700 + i) * halfH * 0.004, rest.z)
    s.root.scale.setScalar(scale * (0.6 + 0.4 * e) * (1 + s.lift * 0.12))
    s.shown += (s.rot * (Math.PI / 3) - s.shown) * Math.min(1, dt * 14)
    // Tilt towards the viewer, keep the tile turned the same way the board is seen.
    s.root.rotation.set(0.78, 0, 0)
    s.inner.rotation.y = s.shown - view.yaw
  }
}

// ------------------------------------------------------------------ preview on the board

let preview: Group | undefined
let previewKey = ''
const markers = new Group()
const markerGeo = new BoxGeometry(0.06, 0.05, R * 0.62)
const MARK = { match: new Color('#9fd38a'), miss: new Color('#f0c27a'), blocked: new Color('#e2725b') }
for (let k = 0; k < 6; k++) {
  const bar = new Mesh(markerGeo, new MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95 }))
  const [dx, dz] = dirOf(k)
  bar.position.set(dx * APOTHEM * 0.985, 0, dz * APOTHEM * 0.985)
  bar.rotation.y = (k * Math.PI) / 3
  markers.add(bar)
}
markers.visible = false
scene.add(markers)

function clearPreview() {
  if (preview) {
    scene.remove(preview)
    dispose(preview)
    preview = undefined
  }
  markers.visible = false
  previewKey = ''
}

function updatePreview() {
  const s = hand[selected]
  if (!s || !hovered || !board.isOpen(hovered) || ended) {
    clearPreview()
    return
  }
  const k = `${s.def.id}|${s.rot}|${hovered.q},${hovered.r}`
  if (k === previewKey) return
  clearPreview()
  previewKey = k
  const placed: Placed = { def: s.def, rot: ((s.rot % 6) + 6) % 6, cell: hovered }
  preview = world.preview(placed)
  scene.add(preview)
  const fit = board.fit(s.def, placed.rot, hovered)
  const [x, z] = axialToWorld(hovered.q, hovered.r, R)
  markers.position.set(x, 0.42, z)
  markers.visible = true
  markers.children.forEach((m, i) => {
    const state = fit.edges[i]
    m.visible = state !== null
    if (state) ((m as Mesh).material as MeshBasicMaterial).color.copy(MARK[state])
  })
}

// ------------------------------------------------------------------ placing

function place() {
  const s = hand[selected]
  if (!s || !hovered || !board.isOpen(hovered) || ended) return
  const rot = ((s.rot % 6) + 6) % 6
  const fit = board.fit(s.def, rot, hovered)
  if (!fit.valid) {
    if (preview) anims.push({ obj: preview, t: 0, delay: 0, kind: 'bounce', from: 0 })
    return
  }
  const cell = hovered
  const out = board.place(s.def, rot, cell)
  turns--
  clearPreview()
  const v = world.add(board.get(cell)!, stateOf)
  v.group.position.y = 0.9
  anims.push({ obj: v.group, t: 0, delay: 0, kind: 'drop', from: 0.9 })
  // The chosen tile leaves the hand for the board; the other two are let go.
  handRoot.remove(s.root)
  dispose(s.inner)
  hand[selected] = null
  discardHand(-1)
  reward(out, cell)
  frameBoard()
  renderGoals()
  renderTags()
  updatePile()
  if (map.goals.every((g) => board.done(g))) {
    setTimeout(finish, 1600)
    return
  }
  setTimeout(deal, 520)
}

function reward(out: Outcome, cell: Axial) {
  turns += out.tiles
  const bounce = (c: Axial, delay: number) => {
    const v = world.view(c)
    if (v) anims.push({ obj: v.group, t: 0, delay, kind: 'bounce', from: 0 })
  }
  const refresh = (c: Axial, delay: number) => {
    world.refresh(c, stateOf(board.get(c)!))
    const v = world.view(c)
    if (v) anims.push({ obj: v.group, t: 0, delay, kind: 'bounce', from: 0 })
  }
  let delay = 0.35
  for (const c of [...out.grown, ...out.linked]) refresh(c, (delay += 0.08))
  // A forest that grew a step lifts briefly, tile by tile.
  out.forests.forEach((c, i) => bounce(c, 0.3 + i * 0.05))
  out.basins.forEach((cells) => cells.forEach((c, i) => refresh(c, 0.4 + i * 0.07)))
  if (out.tiles > 0) gain(cell, out.tiles)
}

// ------------------------------------------------------------------ HUD

function goalProgress(i: number) {
  const g = map.goals[i]
  return Math.min(board.progress(g), g.n)
}
let lastDone: boolean[] = []

function renderGoals() {
  const ol = $('goals')
  const circ = 2 * Math.PI * 27
  if (ol.children.length !== map.goals.length || ol.dataset.map !== map.id) {
    ol.dataset.map = map.id
    ol.innerHTML = map.goals
      .map(
        (g) => `<li class="goal">${goalIcon(g)}
          <svg class="ring" viewBox="0 0 62 62"><circle class="track" cx="31" cy="31" r="27"/><circle class="fill" cx="31" cy="31" r="27" stroke-dasharray="${circ}" stroke-dashoffset="${circ}"/></svg>
          <span class="count"></span></li>`,
      )
      .join('')
    lastDone = map.goals.map(() => false)
  }
  map.goals.forEach((g, i) => {
    const li = ol.children[i] as HTMLElement
    const p = goalProgress(i)
    const done = p >= g.n
    li.querySelector<SVGCircleElement>('.fill')!.style.strokeDashoffset = String(circ * (1 - p / g.n))
    li.querySelector('.count')!.textContent = `${p}/${g.n}`
    li.classList.toggle('done', done)
    if (done && !lastDone[i]) {
      li.classList.add('pop')
      setTimeout(() => li.classList.remove('pop'), 350)
    }
    lastDone[i] = done
  })
}

function updatePile() {
  const n = turns
  $('pile-n').textContent = String(n)
  $('pile').classList.toggle('low', n <= 3)
}

const tags = $('tags')
const needTags = new Map<string, HTMLElement>()

function renderTags() {
  for (const [id, el] of needTags) {
    if (!board.villages.has(id)) {
      el.remove()
      needTags.delete(id)
    }
  }
  for (const [id, v] of board.villages) {
    let el = needTags.get(id)
    if (!el) {
      el = document.createElement('div')
      el.className = 'need'
      tags.appendChild(el)
      needTags.set(id, el)
    }
    const dots = [1, 2, 3].map((l) => `<i class="${l <= v.level ? 'on' : ''}"></i>`).join('')
    el.innerHTML = (v.need ? `<div class="bubble">${NEED_ICON[v.need]}</div>` : '') + `<div class="dots">${dots}</div>`
    el.hidden = !playing
  }
}

const projected = new Vector3()
function toScreen(x: number, y: number, z: number) {
  projected.set(x, y, z).project(camera)
  return [(projected.x * 0.5 + 0.5) * window.innerWidth, (-projected.y * 0.5 + 0.5) * window.innerHeight, projected.z] as const
}

function placeTags() {
  for (const [id, el] of needTags) {
    const p = board.cells.get(id)
    if (!p) continue
    const [x, z] = axialToWorld(p.cell.q, p.cell.r, R)
    const [sx, sy] = toScreen(x, 1.15, z)
    el.style.left = `${sx}px`
    el.style.top = `${sy}px`
  }
}

function gain(cell: Axial, n: number) {
  const [x, z] = axialToWorld(cell.q, cell.r, R)
  const [sx, sy] = toScreen(x, 0.8, z)
  const el = document.createElement('div')
  el.className = 'gain'
  el.innerHTML = `+${n}${HEX}`
  el.style.left = `${sx}px`
  el.style.top = `${sy}px`
  tags.appendChild(el)
  setTimeout(() => el.remove(), 1700)
}

// ------------------------------------------------------------------ menu + end

const STORE = 'juego-fichas-estrellas'
const stars = (): Record<string, number> => JSON.parse(localStorage.getItem(STORE) ?? '{}')

function renderMenu() {
  const best = stars()
  $('maps').innerHTML = MAPS.map(
    (m, i) => `<button class="map-card" data-i="${i}" type="button">
      <span class="name">${m.name}</span>
      <span class="mini">${[0, 1, 2].map((s) => (s < (best[m.id] ?? 0) ? STAR_ON : STAR)).join('')}</span>
    </button>`,
  ).join('') +
    `<button class="map-card" data-auto type="button"><span class="name">Automático</span></button>`
  $('maps')
    .querySelectorAll<HTMLButtonElement>('.map-card')
    .forEach((b) => {
      if (b.dataset.auto !== undefined) {
        b.onclick = () => start(MAPS[0], true)
        return
      }
      const def = MAPS[Number(b.dataset.i)]
      b.onmouseenter = () => {
        if (map !== def) loadMap(def, false)
      }
      b.onclick = () => start(def)
    })
}

function start(def: MapDef, self = false) {
  auto = self
  $('menu').classList.add('leaving')
  setTimeout(() => ($('menu').hidden = true), 600)
  loadMap(def, true)
  canvas.focus()
}

function showMenu() {
  playing = false
  auto = false
  game++
  clearHand()
  clearPreview()
  renderMenu()
  $('menu').hidden = false
  $('menu').classList.remove('leaving')
  $('hud').hidden = true
  $('pile').hidden = true
  $('end').hidden = true
  renderTags()
}

function finish() {
  if (ended) return
  ended = true
  clearHand()
  clearPreview()
  if (auto) {
    // Show the finished map a moment, then on to the next one.
    const g = game
    setTimeout(() => g === game && loadMap(MAPS[(MAPS.indexOf(map) + 1) % MAPS.length], true), 3500)
    return
  }
  const n = map.goals.filter((g) => board.done(g)).length
  const best = stars()
  best[map.id] = Math.max(best[map.id] ?? 0, n)
  localStorage.setItem(STORE, JSON.stringify(best))
  $('end-name').textContent = map.name
  $('end-stars').innerHTML = [0, 1, 2].map((i) => (i < n ? STAR_ON : STAR)).join('')
  $('end').hidden = false
}

$('back').onclick = showMenu
$('to-maps').onclick = showMenu
$('again').onclick = () => loadMap(map, true)

// ------------------------------------------------------------------ input

const raycaster = new Raycaster()
const ground = new Plane(new Vector3(0, 1, 0), 0)
const pointer = new Vector2()
let drag: { x: number; y: number; button: number; moved: boolean } | undefined

function cellAt(x: number, z: number): Axial {
  const r = -z / (1.5 * R)
  const q = x / (Math.sqrt(3) * R) - r / 2
  const s = -q - r
  let rq = Math.round(q)
  let rr = Math.round(r)
  const rs = Math.round(s)
  const dq = Math.abs(rq - q)
  const dr = Math.abs(rr - r)
  const ds = Math.abs(rs - s)
  if (dq > dr && dq > ds) rq = -rr - rs
  else if (dr > ds) rr = -rq - rs
  return { q: rq, r: rr }
}

function aim(e: PointerEvent) {
  pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
  raycaster.setFromCamera(pointer, camera)
}

function handAt(): number {
  const hit = raycaster.intersectObject(handRoot, true)[0]
  return hit ? (hit.object.userData.slot ?? -1) : -1
}

canvas.addEventListener('pointerdown', (e) => {
  drag = { x: e.clientX, y: e.clientY, button: e.button, moved: false }
  canvas.setPointerCapture(e.pointerId)
})

canvas.addEventListener('pointermove', (e) => {
  if (drag) {
    const dx = e.clientX - drag.x
    const dy = e.clientY - drag.y
    if (!drag.moved && Math.hypot(dx, dy) > 5) drag.moved = true
    if (drag.moved) {
      if (drag.button === 2) {
        view.yawGoal -= dx * 0.006
      } else {
        // Pan along the ground, in the camera's heading.
        const k = view.distance * 0.0016
        const c = Math.cos(view.yaw)
        const s = Math.sin(view.yaw)
        view.targetGoal.x -= (dx * c + dy * s) * k
        view.targetGoal.z -= (-dx * s + dy * c) * k
        view.targetGoal.x = Math.min(boardBounds.maxX + 4, Math.max(boardBounds.minX - 4, view.targetGoal.x))
        view.targetGoal.z = Math.min(boardBounds.maxZ + 6, Math.max(boardBounds.minZ - 4, view.targetGoal.z))
      }
      drag.x = e.clientX
      drag.y = e.clientY
    }
  }
  aim(e)
  if (auto) return
  hoveredHand = playing ? handAt() : -1
  canvas.style.cursor = hoveredHand >= 0 ? 'pointer' : ''
  const hit = new Vector3()
  let cell: Axial | undefined
  if (hoveredHand < 0 && raycaster.ray.intersectPlane(ground, hit)) cell = cellAt(hit.x, hit.z)
  const changed = (cell && key(cell.q, cell.r)) !== (hovered && key(hovered.q, hovered.r))
  hovered = cell && board.isOpen(cell) ? cell : undefined
  if (changed) updatePreview()
})

canvas.addEventListener('pointerup', (e) => {
  const d = drag
  drag = undefined
  if (!d || d.moved || !playing || auto) return
  aim(e)
  if (d.button === 2) {
    rotate(-1)
    return
  }
  const slot = handAt()
  if (slot >= 0) {
    select(slot)
    return
  }
  place()
})
canvas.addEventListener('contextmenu', (e) => e.preventDefault())

canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    view.distanceGoal = Math.min(90, Math.max(16, view.distanceGoal * Math.exp(e.deltaY * 0.0012)))
  },
  { passive: false },
)

window.addEventListener('keydown', (e) => {
  if (!playing || auto) return
  const k = e.key.toLowerCase()
  if (k === 'q') rotate(1)
  else if (k === 'e' || k === 'r') rotate(-1)
  else if (k === '1' || k === '2' || k === '3') select(Number(k) - 1)
  else if (k === 'escape') select(selected)
})

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})

// ------------------------------------------------------------------ loop

const easeOutBack = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2
let last = performance.now()

renderer.setAnimationLoop(() => {
  const now = performance.now()
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  blendMood(dt)

  if (!playing && $('menu').hidden === false) view.yawGoal += dt * 0.05
  const a = 1 - Math.exp(-dt * 6)
  view.yaw += (view.yawGoal - view.yaw) * a
  view.distance += (view.distanceGoal - view.distance) * a
  view.target.lerp(view.targetGoal, a)
  placeCamera()

  for (let i = anims.length - 1; i >= 0; i--) {
    const an = anims[i]
    if (an.delay > 0) {
      an.delay -= dt
      continue
    }
    an.t = Math.min(1, an.t + dt / (an.kind === 'drop' ? 0.45 : 0.4))
    if (an.kind === 'drop') {
      an.obj.position.y = an.from * (1 - easeOutBack(an.t))
    } else {
      an.obj.position.y = Math.sin(an.t * Math.PI) * 0.22 * (1 - an.t * 0.5)
    }
    if (an.t >= 1) {
      an.obj.position.y = an.obj === preview ? an.obj.position.y : 0
      anims.splice(i, 1)
    }
  }

  if (preview) preview.position.y = 0.32 + Math.sin(now / 320) * 0.03
  layoutHand(dt)
  placeTags()
  pipeline.render()
})

frameBoard(true)
loadMap(MAPS[0], false)
showMenu()

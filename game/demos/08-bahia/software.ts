// Canvas fallback for the island. The sea and the sky live on a separate layer.
import {
  BackSide,
  Color,
  DirectionalLight,
  DoubleSide,
  Frustum,
  HemisphereLight,
  Matrix3,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  Vector3,
} from 'three'

const channel = new Uint8ClampedArray(4097)
const color = new Color()
for (let i = 0; i < channel.length; i++) channel[i] = 255 * color.setRGB(i / 4096, 0, 0).convertLinearToSRGB().r
const encode = (v: number) => channel[Math.min(4096, Math.max(0, (v * 4096) | 0))]

// World-space ripples are continuous across tiles and stay put when orbiting.
const noise = new Float32Array(128 * 128)
for (let i = 0; i < noise.length; i++) {
  const h = Math.imul(i ^ 7351, 0x7feb352d)
  noise[i] = (Math.imul(h ^ (h >>> 15), 0x846ca68b) >>> 0) / 4294967296
}
function wave(x: number, z: number) {
  const i = Math.floor(x),
    j = Math.floor(z)
  const a = i & 127,
    b = (i + 1) & 127,
    c = (j & 127) * 128,
    d = ((j + 1) & 127) * 128
  const u = x - i,
    v = z - j
  return (noise[c + a] * (1 - u) + noise[c + b] * u) * (1 - v) + (noise[d + a] * (1 - u) + noise[d + b] * u) * v
}
type Lake = { deep: Color; shallow: Color; sky: Color }
const defaultLake: Lake = {
  deep: new Color(0.012, 0.155, 0.29),
  shallow: new Color(0.014, 0.425, 0.491),
  sky: new Color(0.64, 0.86, 0.85),
}

export class Software {
  readonly shadowMap = { needsUpdate: true }
  readonly domElement: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private ratio = 1
  private image?: ImageData
  private depth = new Float32Array(0)
  private scratch = new Float32Array(0)
  private frustum = new Frustum()
  private projection = new Matrix4()
  private shadowProjection = new Matrix4()
  private viewToShadow = new Matrix4()
  private shadows = new Float32Array(0)
  private shadowSize = 0
  private bias = 0
  private contrast = 1
  private sunDirection = new Vector3()
  private skyDirection = new Vector3()
  private sunColor = new Color()
  private sky = new Color()
  private ground = new Color()
  private shadowLight?: DirectionalLight
  private origin = new Vector3()
  private ab = new Vector3()
  private ac = new Vector3()
  private rayX = 0
  private rayY = 0
  private offsetX = 0
  private offsetY = 0
  private near = 0
  private far = 0

  constructor(canvas: HTMLCanvasElement) {
    this.domElement = canvas
    this.ctx = canvas.getContext('2d', { alpha: true })!
  }

  setPixelRatio(n: number) {
    this.ratio = n
  }

  setSize(w: number, h: number) {
    const width = Math.max(1, Math.round(w * this.ratio))
    const height = Math.max(1, Math.round(h * this.ratio))
    if (this.image?.width === width && this.image.height === height) return
    this.domElement.width = width
    this.domElement.height = height
    this.image = this.ctx.createImageData(width, height)
    this.depth = new Float32Array(width * height)
  }

  render(scene: Scene, cam: PerspectiveCamera) {
    const image = this.image
    if (!image) return
    scene.updateMatrixWorld()
    cam.updateWorldMatrix(true, false)
    const meshes: Mesh[] = []
    let sun: DirectionalLight | undefined
    this.sky.setHex(0)
    this.ground.setHex(0)
    scene.traverseVisible((o) => {
      if (!cam.layers.test(o.layers)) return
      if (o instanceof Mesh) meshes.push(o)
      else if (o instanceof DirectionalLight) sun = o
      else if (o instanceof HemisphereLight) {
        this.skyDirection.setFromMatrixPosition(o.matrixWorld).normalize()
        this.sky.copy(o.color).multiplyScalar(o.intensity / Math.PI)
        this.ground.copy(o.groundColor).multiplyScalar(o.intensity / Math.PI)
      }
    })
    if (sun) {
      sun.target.updateWorldMatrix(true, false)
      this.sunDirection
        .setFromMatrixPosition(sun.matrixWorld)
        .sub(new Vector3().setFromMatrixPosition(sun.target.matrixWorld))
        .normalize()
      this.sunColor.copy(sun.color).multiplyScalar(sun.intensity / Math.PI)
    } else this.sunColor.setHex(0)

    // The light sees casters outside the camera's frustum. Its orthographic
    // depth buffer is independent of the player's camera and survives pans.
    if (sun?.castShadow && (this.shadowMap.needsUpdate || this.shadowLight !== sun)) {
      const shadow = sun.shadow
      shadow.updateMatrices(sun)
      const camera = shadow.camera
      this.shadowProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      this.frustum.setFromProjectionMatrix(this.shadowProjection)
      const n = (this.shadowSize = Math.min(1536, shadow.mapSize.x))
      if (this.shadows.length !== n * n) this.shadows = new Float32Array(n * n)
      this.shadows.fill(2)
      const texel = (camera.right - camera.left) / n
      this.bias = 2 * (Math.max(texel * 0.75, shadow.normalBias) / (camera.far - camera.near) - shadow.bias)
      this.contrast = shadow.intensity
      for (const m of meshes) {
        if (m.castShadow && (!m.frustumCulled || this.frustum.intersectsObject(m))) {
          this.draw(m, this.shadowProjection, n, n, this.shadows)
        }
      }
      this.shadowMap.needsUpdate = false
    }
    this.shadowLight = sun?.castShadow ? sun : undefined
    const { width, height, data } = image
    const p = cam.projectionMatrix.elements
    this.rayX = 2 / (width * p[0])
    this.rayY = -2 / (height * p[5])
    this.offsetX = (1 / width - 1 + p[8]) / p[0]
    this.offsetY = (1 - 1 / height + p[9]) / p[5]
    this.near = -1 / cam.near
    this.far = -1 / cam.far
    this.viewToShadow.multiplyMatrices(this.shadowProjection, cam.matrixWorld)
    this.projection.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)
    this.frustum.setFromProjectionMatrix(this.projection)
    data.fill(0)
    this.depth.fill(0)
    // Opaque surfaces fill the depth buffer from front to back, so a close
    // view of the harbour skips shading the hills and trees behind it.
    const visible: { mesh: Mesh; distance: number }[] = []
    for (const m of meshes) {
      if (m.frustumCulled && !this.frustum.intersectsObject(m)) continue
      const center = m.geometry.boundingSphere?.center
      const z = (center ? this.origin.copy(center) : this.origin.set(0, 0, 0))
        .applyMatrix4(m.matrixWorld)
        .applyMatrix4(cam.matrixWorldInverse).z
      const transparent = !Array.isArray(m.material) && m.material.transparent
      visible.push({ mesh: m, distance: transparent ? cam.far + z : -z - cam.far })
    }
    visible.sort((a, b) => a.mesh.renderOrder - b.mesh.renderOrder || a.distance - b.distance)
    for (const { mesh } of visible) {
      this.draw(mesh, this.projection, width, height, this.depth, data)
    }
    this.ctx.putImageData(image, 0, 0)
  }

  // Reconstruct the position along the perspective ray, then transform it
  // into the sun's camera. Bilinear depth comparisons soften the shadow edge.
  private visibility(x: number, y: number, distance: number) {
    const m = this.viewToShadow.elements
    const u = this.rayX * x + this.offsetX
    const v = this.rayY * y + this.offsetY
    const n = this.shadowSize
    const sx = ((m[0] * u + m[4] * v - m[8]) * distance + m[12] + 1) * n * 0.5 - 0.5
    const sy = (1 - m[13] - (m[1] * u + m[5] * v - m[9]) * distance) * n * 0.5 - 0.5
    const sz = (m[2] * u + m[6] * v - m[10]) * distance + m[14] - this.bias
    if (sx < 0 || sy < 0 || sx >= n - 1 || sy >= n - 1 || sz > 1 || sz < -1) return 1
    const i = (sy | 0) * n + (sx | 0)
    const a = sx - (sx | 0),
      b = sy - (sy | 0)
    const map = this.shadows
    const top = (map[i] < sz ? 1 - a : 0) + (map[i + 1] < sz ? a : 0)
    const bottom = (map[i + n] < sz ? 1 - a : 0) + (map[i + n + 1] < sz ? a : 0)
    return 1 - this.contrast * (top * (1 - b) + bottom * b)
  }

  private draw(mesh: Mesh, view: Matrix4, w: number, h: number, z: Float32Array, rgba?: Uint8ClampedArray) {
    const g = mesh.geometry,
      mat = mesh.material
    if (Array.isArray(mat) || !mat.visible || mat.opacity <= 0) return
    const water = mat instanceof ShaderMaterial && g.getAttribute('depth')
    const lambert = mat instanceof MeshLambertMaterial
    if (!water && !lambert && !(mat instanceof MeshBasicMaterial)) return
    const lake: Lake = water ? (mat.userData.lake ?? defaultLake) : defaultLake
    const tint = mat instanceof ShaderMaterial ? lake.shallow : mat.color
    const time = water ? (mat.uniforms.time?.value ?? mat.uniforms.t?.value ?? 0) : 0
    const world = mesh.matrixWorld.elements
    const m = new Matrix4().multiplyMatrices(view, mesh.matrixWorld).elements
    const xyz = g.getAttribute('position').array
    const normals = g.getAttribute('normal')?.array
    const colors = mat.vertexColors ? g.getAttribute('color')?.array : null
    const count = xyz.length / 3
    const idx = g.index?.array
    const lit = !!rgba && lambert
    const flat = lit && (mat.flatShading || !normals)
    const shadows = lit && this.shadowLight && mesh.receiveShadow
    const stride = lit && !flat ? 5 : 3
    if (this.scratch.length < count * stride) this.scratch = new Float32Array(count * stride)
    const v = this.scratch
    const normalMatrix = new Matrix3().getNormalMatrix(mesh.matrixWorld)
    const normal = normalMatrix.elements
    const sun = this.sunDirection,
      sky = this.skyDirection
    for (let i = 0, j = 0; i < xyz.length; i += 3, j += stride) {
      const x = xyz[i],
        y = xyz[i + 1],
        d = xyz[i + 2]
      // -1/w is affine in screen space, with better depth precision than
      // NDC Z for distant tiles. The light pass uses ordinary orthographic Z.
      const clipW = rgba ? m[3] * x + m[7] * y + m[11] * d + m[15] : 1
      if (clipW <= 0) {
        v[j + 2] = 0
        continue
      }
      const invW = 1 / clipW
      v[j] = ((m[0] * x + m[4] * y + m[8] * d + m[12]) * invW + 1) * w * 0.5
      v[j + 1] = (1 - (m[1] * x + m[5] * y + m[9] * d + m[13]) * invW) * h * 0.5
      v[j + 2] = rgba ? -invW : m[2] * x + m[6] * y + m[10] * d + m[14]
      if (!lit || flat) continue
      const nx = normals[i],
        ny = normals[i + 1],
        nz = normals[i + 2]
      const a = normal[0] * nx + normal[3] * ny + normal[6] * nz
      const b = normal[1] * nx + normal[4] * ny + normal[7] * nz
      const c = normal[2] * nx + normal[5] * ny + normal[8] * nz
      const invLength = 1 / Math.sqrt(a * a + b * b + c * c || 1)
      v[j + 3] = (a * sun.x + b * sun.y + c * sun.z) * invLength
      v[j + 4] = (a * sky.x + b * sky.y + c * sky.z) * invLength
    }

    const flip = mesh.matrixWorld.determinant() < 0
    const limit = Math.min(idx ? idx.length : count, g.drawRange.start + g.drawRange.count)
    const low = rgba ? this.near : -1,
      high = rgba ? this.far : 1
    for (let i = g.drawRange.start; i < limit; i += 3) {
      const ia = idx ? idx[i] : i,
        ib = idx ? idx[i + 1] : i + 1,
        ic = idx ? idx[i + 2] : i + 2
      const a = ia * stride,
        b = ib * stride,
        c = ic * stride
      const za = v[a + 2],
        zb = v[b + 2],
        zc = v[c + 2]
      if (rgba && (!za || !zb || !zc)) continue
      if (Math.max(za, zb, zc) < low || Math.min(za, zb, zc) > high) continue
      const x0 = v[a],
        x1 = v[b],
        x2 = v[c]
      const left = Math.max(0, Math.ceil(Math.min(x0, x1, x2) - 0.5))
      const right = Math.min(w - 1, Math.floor(Math.max(x0, x1, x2) - 0.5))
      if (left > right) continue
      const y0 = v[a + 1],
        y1 = v[b + 1],
        y2 = v[c + 1]
      const top = Math.max(0, Math.ceil(Math.min(y0, y1, y2) - 0.5))
      const bottom = Math.min(h - 1, Math.floor(Math.max(y0, y1, y2) - 0.5))
      if (top > bottom) continue
      const area = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2)
      if (Math.abs(area) < 1e-7) continue
      const back = area > 0 !== flip
      if (rgba && mat.side !== DoubleSide && back !== (mat.side === BackSide)) continue
      const sign = back ? -1 : 1
      const ax = (y1 - y2) / area,
        ay = (x2 - x1) / area
      const bx = (y2 - y0) / area,
        by = (x0 - x2) / area
      const p = ia * 3,
        q = ib * 3,
        r = ic * 3
      let faceSun = 0,
        faceSky = 0
      if (flat) {
        this.origin.fromArray(xyz, p)
        this.ab.fromArray(xyz, q).sub(this.origin)
        this.ac.fromArray(xyz, r).sub(this.origin)
        const face = this.ab.cross(this.ac).applyNormalMatrix(normalMatrix)
        faceSun = face.dot(sun)
        faceSky = face.dot(sky)
      }
      for (let y = top; y <= bottom; y++) {
        let u = ax * (left + 0.5 - x2) + ay * (y + 0.5 - y2)
        let s = bx * (left + 0.5 - x2) + by * (y + 0.5 - y2)
        for (let x = left; x <= right; x++, u += ax, s += bx) {
          const f = 1 - u - s
          if (u < -0.00001 || s < -0.00001 || f < -0.00001) continue
          const at = y * w + x
          const depth = u * za + s * zb + f * zc
          if (depth < low || depth > high || ((!rgba || mat.depthTest) && depth >= z[at])) continue
          if (!rgba || mat.depthWrite) z[at] = depth
          if (!rgba) continue
          // Perspective-correct weights for colour, light and water attributes.
          const distance = -1 / depth
          const wa = -u * za * distance,
            wb = -s * zb * distance,
            wc = 1 - wa - wb
          let red: number, green: number, blue: number
          if (water) {
            const d = wa * water.array[ia] + wb * water.array[ib] + wc * water.array[ic]
            const lx = wa * xyz[p] + wb * xyz[q] + wc * xyz[r]
            const lz = wa * xyz[p + 2] + wb * xyz[q + 2] + wc * xyz[r + 2]
            const wx = world[0] * lx + world[8] * lz + world[12]
            const wz = world[2] * lx + world[10] * lz + world[14]
            const ripple =
              wave(wx * 5 + time * 0.4, wz * 34 + time * 0.35) * 0.64 + wave(wx * 9 - time * 0.48, wz * 49 - time * 0.8) * 0.36
            const k = Math.max(0, Math.min(1, (d - 0.015) / 0.26))
            const foam = Math.max(0, 1 - d * 28)
            const shine = 0.04 + ripple * 0.09 + foam * ripple * 0.52 + Math.max(0, ripple - 0.74) * 2.7
            red = lake.shallow.r * (1 - k) + lake.deep.r * k + lake.sky.r * shine
            green = lake.shallow.g * (1 - k) + lake.deep.g * k + lake.sky.g * shine
            blue = lake.shallow.b * (1 - k) + lake.deep.b * k + lake.sky.b * shine
          } else {
            red = tint.r
            green = tint.g
            blue = tint.b
            if (colors) {
              red *= wa * colors[p] + wb * colors[q] + wc * colors[r]
              green *= wa * colors[p + 1] + wb * colors[q + 1] + wc * colors[r + 1]
              blue *= wa * colors[p + 2] + wb * colors[q + 2] + wc * colors[r + 2]
            }
            if (lit) {
              let direct = Math.max(0, sign * (flat ? faceSun : wa * v[a + 3] + wb * v[b + 3] + wc * v[c + 3]))
              if (shadows && direct > 0) direct *= this.visibility(x, y, distance)
              const up = 0.5 + 0.5 * sign * (flat ? faceSky : wa * v[a + 4] + wb * v[b + 4] + wc * v[c + 4])
              red *= this.ground.r * (1 - up) + this.sky.r * up + this.sunColor.r * direct
              green *= this.ground.g * (1 - up) + this.sky.g * up + this.sunColor.g * direct
              blue *= this.ground.b * (1 - up) + this.sky.b * up + this.sunColor.b * direct
            }
          }
          const dst = at * 4
          const opacity = mat.opacity
          if (opacity < 1 && rgba[dst + 3]) {
            const under = ((1 - opacity) * rgba[dst + 3]) / 255
            const alpha = opacity + under
            rgba[dst] = (encode(red) * opacity + rgba[dst] * under) / alpha
            rgba[dst + 1] = (encode(green) * opacity + rgba[dst + 1] * under) / alpha
            rgba[dst + 2] = (encode(blue) * opacity + rgba[dst + 2] * under) / alpha
            rgba[dst + 3] = 255 * alpha
          } else {
            rgba[dst] = encode(red)
            rgba[dst + 1] = encode(green)
            rgba[dst + 2] = encode(blue)
            rgba[dst + 3] = 255 * opacity
          }
        }
      }
    }
  }
}

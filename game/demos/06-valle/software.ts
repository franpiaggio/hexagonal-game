// A small orthographic rasterizer for browsers without WebGL 2. Draws the same
// indexed meshes as the GPU path. Static between gestures to save power.
import { Color, DirectionalLight, Matrix4, Mesh, MeshLambertMaterial, OrthographicCamera, Scene, ShaderMaterial } from 'three'

const N = 1024
const channel = new Uint8ClampedArray(4097)
for (let i = 0; i < channel.length; i++) channel[i] = 255 * new Color(i / 4096, 0, 0).convertLinearToSRGB().r
const encode = (v: number) => channel[Math.min(4096, Math.max(0, (v * 4096) | 0))]
const pv = (camera: OrthographicCamera) => new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)

export class Software {
  readonly shadowMap = { needsUpdate: false }
  readonly domElement: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private ratio = 1
  private width = 0
  private height = 0
  private shadows = new Float32Array(0)
  private shadowProjection = new Matrix4()
  private image?: ImageData
  private depth = new Float32Array(0)
  private scratch = new Float32Array(0)
  constructor(canvas: HTMLCanvasElement) {
    this.domElement = canvas
    this.ctx = canvas.getContext('2d')!
  }

  setPixelRatio(n: number) {
    this.ratio = Math.min(n > 1 ? n : 2, Math.sqrt(3600000 / (innerWidth * innerHeight)))
  }
  setSize(w: number, h: number) {
    this.width = this.domElement.width = Math.round(w * this.ratio)
    this.height = this.domElement.height = Math.round(h * this.ratio)
  }
  render(scene: Scene, cam: OrthographicCamera) {
    scene.updateMatrixWorld()
    cam.updateMatrixWorld()
    const w = this.width,
      h = this.height
    const sun = scene.children.find((o) => o instanceof DirectionalLight) as DirectionalLight
    const meshes: Mesh[] = []
    scene.traverseVisible((o) => {
      if (o instanceof Mesh) meshes.push(o)
    })
    meshes.sort((a, b) => a.renderOrder - b.renderOrder)
    if (sun.castShadow && this.shadowMap.needsUpdate) {
      sun.shadow.updateMatrices(sun)
      this.shadowProjection = pv(sun.shadow.camera)
      if (!this.shadows.length) this.shadows = new Float32Array(N * N)
      this.shadows.fill(2)
      for (const m of meshes) if (m.castShadow) this.draw(m, this.shadowProjection, N, N, this.shadows)
      this.shadowMap.needsUpdate = false
    }
    const matrix = pv(cam)
    if (!this.image || this.image.width !== w || this.image.height !== h) {
      this.image = this.ctx.createImageData(w, h)
      this.depth = new Float32Array(w * h)
    } else this.image.data.fill(0)
    this.depth.fill(2)
    for (const m of meshes) this.draw(m, matrix, w, h, this.depth, this.image.data, sun.castShadow)
    this.ctx.putImageData(this.image, 0, 0)
  }
  private draw(mesh: Mesh, view: Matrix4, w: number, h: number, z: Float32Array, rgba?: Uint8ClampedArray, lit = false) {
    const g = mesh.geometry,
      mat = mesh.material
    if (Array.isArray(mat)) return
    const m = new Matrix4().multiplyMatrices(view, mesh.matrixWorld).elements
    const xyz = g.getAttribute('position').array
    const normals = g.getAttribute('normal')?.array
    const colors = g.getAttribute('color')?.array
    const depth = g.getAttribute('depth')?.array
    const shadow = g.getAttribute('delta')?.array
    const c = mat instanceof ShaderMaterial ? { r: 0, g: 0, b: 0 } : (mat as MeshLambertMaterial).color
    const light = lit && mesh.receiveShadow ? new Matrix4().multiplyMatrices(this.shadowProjection, mesh.matrixWorld).elements : null
    const count = xyz.length / 3
    const stride = 9
    if (this.scratch.length < count * stride) this.scratch = new Float32Array(count * stride)
    const v = this.scratch
    const model = mesh.matrixWorld.elements
    const lambert = mat instanceof MeshLambertMaterial
    const water = mat instanceof ShaderMaterial && depth
    const palette = water ? (mat.userData.lake as { deep: Color; shallow: Color; sky: Color } | undefined) : undefined
    for (let i = 0; i < count; i++) {
      const p = i * 3,
        j = i * stride,
        x = xyz[p],
        y = xyz[p + 1],
        zz = xyz[p + 2]
      v[j] = (m[0] * x + m[4] * y + m[8] * zz + m[12] + 1) * (w / 2)
      v[j + 1] = (1 - m[1] * x - m[5] * y - m[9] * zz - m[13]) * (h / 2)
      v[j + 2] = m[2] * x + m[6] * y + m[10] * zz + m[14]
      if (!rgba) continue
      if (shadow) {
        v[j + 3] = shadow[2 * i]
        v[j + 4] = shadow[2 * i + 1]
        continue
      }
      if (water) {
        v[j + 3] = depth[i]
        continue
      }
      let diffuse = 0
      if (lambert) {
        const nx = normals[p] * model[0] + normals[p + 2] * model[8],
          ny = normals[p + 1],
          nz = normals[p] * model[2] + normals[p + 2] * model[10]
        const sign = view.elements[2] * nx + view.elements[6] * ny + view.elements[10] * nz > 0 ? -1 : 1
        diffuse = Math.max(0, (-0.65 * nx + 0.72 * ny + 0.2 * nz) * sign)
      }
      v[j + 3] = colors ? colors[p] : c.r
      v[j + 4] = colors ? colors[p + 1] : c.g
      v[j + 5] = colors ? colors[p + 2] : c.b
      v[j + 6] = diffuse
      if (light) {
        v[j + 7] = (light[0] * x + light[4] * y + light[8] * zz + light[12] + 1) * N * 0.5
        v[j + 8] = (1 - light[1] * x - light[5] * y - light[9] * zz - light[13]) * N * 0.5
        // The light projection is orthographic, recover its depth from screen
        // coordinates below using the inverse view for each triangle.
      }
    }
    const idx = g.index?.array
    const len = idx ? idx.length : count
    const inv = light ? new Matrix4().multiplyMatrices(this.shadowProjection, view.clone().invert()).elements : null
    for (let i = 0; i < len; i += 3) {
      const a = (idx ? idx[i] : i) * stride,
        b = (idx ? idx[i + 1] : i + 1) * stride,
        d = (idx ? idx[i + 2] : i + 2) * stride
      const x0 = v[a],
        y0 = v[a + 1],
        x1 = v[b],
        y1 = v[b + 1],
        x2 = v[d],
        y2 = v[d + 1]
      const l = Math.max(0, Math.ceil(Math.min(x0, x1, x2) - 0.5)),
        r = Math.min(w - 1, Math.floor(Math.max(x0, x1, x2) - 0.5))
      if (l > r) continue
      const t = Math.max(0, Math.ceil(Math.min(y0, y1, y2) - 0.5)),
        end = Math.min(h - 1, Math.floor(Math.max(y0, y1, y2) - 0.5))
      if (t > end) continue
      const area = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2)
      if (Math.abs(area) < 1e-7) continue
      const ax = (y1 - y2) / area,
        ay = (x2 - x1) / area,
        bx = (y2 - y0) / area,
        by = (x0 - x2) / area
      for (let y = t; y <= end; y++) {
        let u = ax * (l + 0.5 - x2) + ay * (y + 0.5 - y2),
          s = bx * (l + 0.5 - x2) + by * (y + 0.5 - y2)
        for (let x = l; x <= r; x++, u += ax, s += bx) {
          const f = 1 - u - s
          if (u < -0.00001 || s < -0.00001 || f < -0.00001) continue
          const at = y * w + x
          const zz = u * v[a + 2] + s * v[b + 2] + f * v[d + 2]
          if (mat.depthTest && zz >= z[at]) continue
          if (!rgba || mat.depthWrite) z[at] = zz
          if (!rgba) continue
          let red = u * v[a + 3] + s * v[b + 3] + f * v[d + 3],
            green = u * v[a + 4] + s * v[b + 4] + f * v[d + 4],
            blue = u * v[a + 5] + s * v[b + 5] + f * v[d + 5]
          let opacity = mat.opacity
          if (shadow) {
            const dx = Math.abs(red),
              dy = Math.abs(green)
            const dist = Math.max(dx, 0.5 * dx + 0.866 * dy)
            if (dist >= 2.79) continue
            opacity = 0.5 * Math.min(1, (2.79 - dist) / 1.19)
            red = 0.005
            green = 0.035
            blue = 0.042
          } else if (water) {
            const k = Math.min(1, red / 0.26),
              surf = Math.max(0, 1 - red * 16)
            const ripple =
              Math.sin(0.14 * x + 0.36 * y + Math.sin(0.17 * y) + Math.sin(x * 0.089)) *
              Math.sin(0.044 * x - 0.68 * y + Math.sin(0.041 * x + 0.048 * y) * 4)
            const flash = ripple > 0.9 ? 0.23 : ripple * 0.031
            if (palette) {
              const { deep, shallow, sky } = palette
              const glint = flash + 0.27 * surf
              red = shallow.r * (1 - k) + deep.r * k + sky.r * glint
              green = shallow.g * (1 - k) + deep.g * k + sky.g * glint
              blue = shallow.b * (1 - k) + deep.b * k + sky.b * glint
            } else {
              red = 0.012 + 0.29 * surf + flash
              green = 0.57 - 0.4 * k + 0.27 * surf + flash
              blue = 0.61 - 0.31 * k + 0.18 * surf + flash
            }
          } else if (lambert) {
            let lightness = u * v[a + 6] + s * v[b + 6] + f * v[d + 6]
            if (inv && lightness > 0.001) {
              const sx = (u * v[a + 7] + s * v[b + 7] + f * v[d + 7]) | 0
              const sy = (u * v[a + 8] + s * v[b + 8] + f * v[d + 8]) | 0
              const sz = inv[2] * ((2 * x + 1) / w - 1) + inv[6] * (1 - (2 * y + 1) / h) + inv[10] * zz + inv[14]
              if (this.shadows[sy * N + sx] < sz - 0.0013) lightness *= 0.075
            }
            red *= 0.51 + 0.94 * lightness
            green *= 0.53 + 0.73 * lightness
            blue *= 0.56 + 0.47 * lightness
          }
          const dst = at * 4
          const under = ((1 - opacity) * rgba[dst + 3]) / 255
          const alpha = opacity + under
          if (under > 0) {
            rgba[dst] = (encode(red) * opacity + rgba[dst] * under) / alpha
            rgba[dst + 1] = (encode(green) * opacity + rgba[dst + 1] * under) / alpha
            rgba[dst + 2] = (encode(blue) * opacity + rgba[dst + 2] * under) / alpha
          } else {
            rgba[dst] = encode(red)
            rgba[dst + 1] = encode(green)
            rgba[dst + 2] = encode(blue)
          }
          rgba[dst + 3] = 255 * alpha
        }
      }
    }
  }
}

import { Color, ShaderMaterial, type BufferGeometry } from 'three'
import { fbm, valueNoise } from '../../src/shared/random.ts'
import { MOODS, type Mood } from '../05-juego/moods.ts'
import type { MoodId } from '../05-juego/maps.ts'
import { clock, type Art } from '../06-valle/paisaje.ts'
import { bosque } from './bosque.ts'
import { caserio } from './caserio.ts'

// El lago usa coordenadas del mundo para que las ondas crucen las uniones
// y el reflejo se mantenga del lado del sol al girar la cámara.
function lago(m: Mood) {
  const lake = new ShaderMaterial({
    uniforms: {
      time: clock,
      deep: { value: m.waterDeep },
      shallow: { value: m.waterShallow },
      sky: { value: m.waterSky },
      light: { value: m.sunDir },
      sparkle: { value: m.caustics },
    },
    vertexShader: `
      attribute float depth;
      attribute float shore;
      varying vec4 lake;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        lake=vec4(p.xz,depth,shore);
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader: `
      uniform float time, sparkle;
      uniform vec3 deep, shallow, sky, light;
      varying vec4 lake;
      float hash(vec2 p){
        vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
        v+=dot(v,v.yzx+33.33);
        return fract((v.x+v.y)*v.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                   mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main() {
        vec2 p=lake.xy;
        float d=lake.z;
        float swell=noise(p*vec2(1.4,3.2)+vec2(.09*time,0.));
        float a=noise(p*vec2(5.,34.)+vec2(time*.4,2.*swell+.35*time));
        float b=noise(p*vec2(9.,49.)-vec2(.48*time,.8*time));
        float wave=.64*a+.36*b;
        float facing=max(0.,-(viewMatrix*vec4(light,0.)).z);
        float glint=smoothstep(.72-.09*facing,.96,wave);
        float foam=1.-smoothstep(.004,.033,d);
        float edge=1.-smoothstep(0.,.018,abs(lake.w+.09+.04*sin(time*1.2+1.8*p.x+3.*swell)));
        vec3 color=mix(shallow,deep,smoothstep(.015,.275,d+.048*(swell-.5)));
        color=mix(color,sky,.045+.09*swell+.08*facing);
        color*=.9+.17*wave+.05*swell;
        color+=sky*(.52*foam*wave+.16*edge+.72*glint*sparkle);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  })
  lake.userData.lake = { deep: m.waterDeep, shallow: m.waterShallow, sky: m.waterSky }
  return lake
}
const white = new Color('#f8f6ed'),
  granite = new Color('#60616a')
const unit = (x: number) => Math.min(1, Math.max(0, x))
function suelo(g: BufferGeometry, m: Mood) {
  const pos = g.getAttribute('position'),
    color = g.getAttribute('color'),
    normal = g.getAttribute('normal')
  const c = new Color()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      h = pos.getY(i),
      z = pos.getZ(i)
    const n = fbm(x * 1.45, z * 1.45, 1820, 3) - 0.5
    const grit = valueNoise(x * 12, z * 12, 531) - 0.5
    const slope = 1 - normal.getY(i)
    c.fromBufferAttribute(color, i)
    if (c.g > c.r) c.multiply(m.grassTint)
    if (h > 0.32) {
      const rock = unit(1.7 * (h - 0.35) + n * 0.66)
      c.lerp(granite, rock * (0.2 + 0.55 * slope))
      const snow = unit(5 * (h - m.snowLine * 0.79 + 0.5 * n + 0.14 * grit - 0.58 * slope))
      c.lerp(white, snow)
    }
    c.multiplyScalar(1 + 0.23 * n + 0.14 * grit)
    color.setXYZ(i, c.r, c.g, c.b)
  }
}

const styles = new Map<MoodId, Art>()
export function arte(id: MoodId): Art {
  const cached = styles.get(id)
  if (cached) return cached
  const m = MOODS[id]
  const art: Art = {
    key: id,
    light: m,
    water: lago(m),
    ground: (g) => suelo(g, m),
    town: (p, f, fields, l) => caserio(p, f, fields, l, id),
    flora: (p, own, fields, ground, town) => bosque(p, own, fields, ground, id, town?.userData.plots),
  }
  styles.set(id, art)
  return art
}

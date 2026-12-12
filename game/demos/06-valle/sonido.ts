const KEY = 'valle-austral:mute'
const Context = globalThis.AudioContext ?? (globalThis as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
type Effect = 'tap' | 'rotate' | 'place' | 'reward' | 'undo' | 'finish' | 'no'

// Dos muestras mono cortas, generadas una sola vez. El golpe de madera tiene un
// ataque de ruido y dos resonancias. La cuerda tiene parciales de caída desigual.
function sample(ctx: AudioContext, wood: boolean) {
  const length = Math.ceil(ctx.sampleRate * (wood ? 0.16 : 0.94))
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  let noise = 0
  for (let i = 0; i < length; i++) {
    const t = i / ctx.sampleRate
    const a = 2 * Math.PI * (wood ? 330 : 440) * t
    const attack = Math.min(1, t / (wood ? 0.0009 : 0.004))
    if (wood) {
      noise = noise * 0.69 + (Math.random() * 2 - 1) * 0.31
      data[i] =
        attack * (0.47 * Math.sin(a) * Math.exp(-46 * t) + 0.26 * Math.sin(a * 2.76) * Math.exp(-88 * t) + noise * Math.exp(-128 * t))
    } else {
      data[i] =
        attack *
        (0.48 * Math.sin(a) * Math.exp(-7.8 * t) +
          0.15 * Math.sin(a * 2.006) * Math.exp(-12 * t) +
          0.09 * Math.sin(a * 4.15) * Math.exp(-22 * t))
    }
  }
  return buffer
}

export class Sonido {
  private muted = false
  private ctx?: AudioContext
  private out?: GainNode
  private wood?: AudioBuffer
  private string?: AudioBuffer

  constructor() {
    try {
      this.muted = localStorage.getItem(KEY) === '1'
    } catch {
      /* Modo privado. */
    }
  }

  get active() {
    return !this.muted && !!Context
  }

  toggle() {
    this.muted = !this.muted
    try {
      localStorage.setItem(KEY, this.muted ? '1' : '0')
    } catch {
      /* Preferencia de sesión. */
    }
    if (this.muted) {
      // Al reactivar, ninguna nota pendiente de la cadencia anterior llega a la salida.
      this.out?.disconnect()
      this.out = undefined
    } else this.play('tap')
  }

  play(name: Effect) {
    if (!this.active || !Context) return
    try {
      // Se crea y reanuda dentro del gesto del jugador, también al volver de una interrupción en iOS.
      const ctx = (this.ctx ??= new Context())
      if (ctx.state !== 'running') void ctx.resume().catch(() => {})
      if (!this.out) {
        this.out = ctx.createGain()
        this.out.connect(ctx.destination)
      }
      const out = this.out
      const now = ctx.currentTime
      const hit = (wood: boolean, semitones: number, volume: number, delay = 0) => {
        const src = ctx.createBufferSource()
        src.buffer = wood ? (this.wood ??= sample(ctx, true)) : (this.string ??= sample(ctx, false))
        src.playbackRate.value = 2 ** (semitones / 12)
        const gain = ctx.createGain()
        gain.gain.value = volume
        src.connect(gain).connect(out)
        src.start(now + delay)
      }
      switch (name) {
        case 'tap':
          hit(true, 6, 0.21)
          break
        case 'rotate':
          hit(true, 3, 0.16)
          hit(true, 8, 0.13, 0.042)
          break
        case 'no':
          hit(true, -5, 0.17)
          hit(true, -8, 0.13, 0.075)
          break
        case 'undo':
          hit(false, 0, 0.13)
          hit(false, -5, 0.12, 0.085)
          break
        case 'place':
          hit(true, -3, 0.38)
          hit(false, -7, 0.17, 0.018)
          break
        case 'finish':
        case 'reward': {
          const final = name === 'finish'
          const notes = final ? [-7, 0, 4, 7, 12, 9, 5] : [0, 4, 9]
          notes.forEach((n, i) => {
            const t = 0.04 + i * (final ? 0.15 : 0.096)
            hit(false, n, 0.19, t)
            hit(false, n, 0.036, t + 0.22)
          })
        }
      }
    } catch {
      /* El juego sigue si el navegador no concede una salida de audio. */
    }
  }
}

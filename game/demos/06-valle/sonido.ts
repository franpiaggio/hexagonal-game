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

// Un único ambiente mono de 1,9 MiB. No se programan eventos por ola ni por trino.
function orilla(ctx: AudioContext) {
  const rate = 11025
  const buffer = ctx.createBuffer(1, rate * 45, rate)
  const data = buffer.getChannelData(0)
  let espuma = 0,
    agua = 0,
    fondo = 0
  for (let start = 0; start < data.length;) {
    const span = Math.floor(rate * (3.5 + Math.random() * 3.2))
    const level = 0.016 + Math.random() * 0.014
    for (let i = start; i < start + span && i < data.length; i++) {
      // Oleaje bajo y algo de espuma al romper, sin graves sostenidos.
      const t = (i - start) / span
      const x = Math.min(t / 0.31, (1 - t) / 0.69)
      const swell = x * x * (3 - 2 * x)
      espuma += 0.66 * (Math.random() * 2 - 1 - espuma)
      agua += 0.23 * (espuma - agua)
      fondo += 0.085 * (agua - fondo)
      const fade = Math.min(1, i / rate, (data.length - i) / rate)
      data[i] = fade * (0.006 + level * swell) * (agua - fondo + 0.15 * swell * (espuma - agua))
    }
    start += span
  }
  // Dos llamadas lejanas, cortas y levemente distintas cada vez que se genera el valle.
  for (const when of [7, 28]) {
    let start = Math.floor(rate * (when + Math.random() * 5))
    const base = 1240 + Math.random() * 260
    for (const sweep of [310, -200, 115]) {
      const span = Math.floor(rate * (0.09 + Math.random() * 0.08))
      let phase = 0
      for (let i = 0; i < span; i++) {
        const t = i / span
        phase += ((2 * Math.PI) / rate) * (base + sweep * (t - 0.4) + 56 * Math.sin(6 * t))
        const note = 0.005 * Math.sin(phase) * Math.sin(Math.PI * t) ** 2
        data[start + i] += note
        data[start + i + 1500] += note * 0.12
      }
      start += span + Math.floor(rate * (0.036 + Math.random() * 0.06))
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
  private lake?: AudioBufferSourceNode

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
    if (this.muted) this.pause()
    else this.play('tap')
  }

  private pause() {
    // El contexto deja de procesar audio. Al volver, la orilla se conecta a una
    // salida nueva, sin las notas pendientes de la cadencia anterior.
    this.lake?.disconnect()
    this.out?.disconnect()
    this.out = undefined
    void this.ctx?.suspend().catch(() => {})
  }

  private output(ctx: AudioContext) {
    if (ctx.state !== 'running') void ctx.resume().catch(() => {})
    if (!this.out) {
      this.out = ctx.createGain()
      this.out.connect(ctx.destination)
      this.lake?.connect(this.out)
    }
    return this.out
  }

  play(name: Effect) {
    if (!this.active || !Context || globalThis.document?.hidden) return
    try {
      // Se crea y reanuda dentro del gesto del jugador, también al volver de una interrupción en iOS.
      if (!this.ctx) {
        const ctx = (this.ctx = new Context())
        globalThis.document?.addEventListener('visibilitychange', () => {
          if (document.hidden) this.pause()
          else if (this.active) this.output(ctx)
        })
      }
      const ctx = this.ctx
      const out = this.output(ctx)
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
      if (!this.lake) {
        const src = ctx.createBufferSource()
        src.buffer = orilla(ctx)
        src.loop = true
        src.connect(out)
        src.start()
        this.lake = src
      }
    } catch {
      /* El juego sigue si el navegador no concede una salida de audio. */
    }
  }
}

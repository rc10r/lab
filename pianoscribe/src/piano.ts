// A small piano-like synthesiser on Web Audio — no samples, so the page stays
// one offline file. Each note is a pair of slightly detuned oscillators with
// a struck-string harmonic series, a filter that closes as the note rings
// (a hammer's brightness fades faster than its pitch), and a two-stage decay
// that is longer in the bass than in the treble.

export class Piano {
  private out: AudioNode
  private waves = new Map<number, PeriodicWave>()

  constructor(
    readonly ctx: BaseAudioContext = new AudioContext(),
    private voice: 'piano' | 'flute' = 'piano',
  ) {
    const master = this.ctx.createGain()
    master.gain.value = 0.8
    const comp = this.ctx.createDynamicsCompressor()
    comp.threshold.value = -18
    comp.ratio.value = 4
    master.connect(comp).connect(this.ctx.destination)
    this.out = master
  }

  /** Fewer, weaker overtones as the pitch rises, as on the instrument. */
  private wave(midi: number): PeriodicWave {
    const band = Math.min(8, Math.max(0, Math.floor((midi - 21) / 11)))
    let w = this.waves.get(band)
    if (!w) {
      const count = Math.max(4, 22 - band * 2)
      const rolloff = 1.0 + band * 0.12
      const real = new Float32Array(count + 1)
      const imag = new Float32Array(count + 1)
      for (let n = 1; n <= count; n++) {
        // A string struck about an eighth of the way along has weak 8th, 16th… partials.
        imag[n] = (Math.abs(Math.sin((n * Math.PI) / 8)) * 0.8 + 0.2) / n ** rolloff
      }
      w = this.ctx.createPeriodicWave(real, imag)
      this.waves.set(band, w)
    }
    return w
  }

  /** Schedule one note. `at` is in the context's time; returns nothing to stop — close the piano. */
  note(midi: number, at: number, seconds: number, velocity = 0.7) {
    if (this.voice === 'flute') return this.blow(midi, at, seconds, velocity)
    const ctx = this.ctx
    const freq = 440 * 2 ** ((midi - 69) / 12)
    const hold = Math.max(seconds, 0.08)
    const ring = 3.2 * 2 ** (-(midi - 40) / 22) // seconds for the tail to fall away
    const release = 0.18
    const end = at + hold + release
    const peak = 0.16 * velocity * (midi < 48 ? 1.15 : 1)

    const amp = ctx.createGain()
    amp.gain.setValueAtTime(0, at)
    amp.gain.linearRampToValueAtTime(peak, at + 0.005)
    amp.gain.setTargetAtTime(peak * 0.45, at + 0.005, 0.07)
    amp.gain.setTargetAtTime(0.0001, at + 0.2, ring)
    amp.gain.cancelScheduledValues(at + hold)
    amp.gain.setTargetAtTime(0, at + hold, release / 4)

    const tone = ctx.createBiquadFilter()
    tone.type = 'lowpass'
    tone.Q.value = 0.5
    const open = Math.min(16000, freq * 10 + 1500)
    tone.frequency.setValueAtTime(open, at)
    tone.frequency.setTargetAtTime(Math.min(open, freq * 2.5 + 400), at, 0.25 + ring * 0.15)

    for (const cents of [-2.5, 2.5]) {
      const osc = ctx.createOscillator()
      osc.setPeriodicWave(this.wave(midi))
      osc.frequency.value = freq
      osc.detune.value = cents
      osc.connect(tone)
      osc.start(at)
      osc.stop(end + 0.1)
    }
    tone.connect(amp).connect(this.out)
  }

  /** A flute-like voice: a soft start, a held tone with few overtones, vibrato once it settles. */
  private blow(midi: number, at: number, seconds: number, velocity: number) {
    const ctx = this.ctx
    const freq = 440 * 2 ** ((midi - 69) / 12)
    const hold = Math.max(seconds, 0.12)
    const peak = 0.2 * velocity
    let w = this.waves.get(-1)
    if (!w) {
      w = ctx.createPeriodicWave(new Float32Array(7), new Float32Array([0, 1, 0.45, 0.18, 0.07, 0.03, 0.015]))
      this.waves.set(-1, w)
    }
    const amp = ctx.createGain()
    amp.gain.setValueAtTime(0, at)
    amp.gain.linearRampToValueAtTime(peak, at + 0.05)
    amp.gain.setTargetAtTime(peak * 0.85, at + 0.05, 0.3)
    amp.gain.cancelScheduledValues(at + hold)
    amp.gain.setTargetAtTime(0, at + hold, 0.03)

    const osc = ctx.createOscillator()
    osc.setPeriodicWave(w)
    osc.frequency.value = freq
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 5.2
    const depth = ctx.createGain() // cents
    depth.gain.setValueAtTime(0, at + 0.15)
    depth.gain.linearRampToValueAtTime(9, at + 0.45)
    lfo.connect(depth).connect(osc.detune)
    const tone = ctx.createBiquadFilter()
    tone.type = 'lowpass'
    tone.frequency.value = Math.min(12000, freq * 5)
    osc.connect(tone).connect(amp).connect(this.out)
    for (const o of [osc, lfo]) {
      o.start(at)
      o.stop(at + hold + 0.3)
    }
  }

  close() {
    if (this.ctx instanceof AudioContext) void this.ctx.close()
  }
}

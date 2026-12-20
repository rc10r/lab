// Streaming note detection with Spotify's Basic Pitch model (Apache-2.0),
// run in the browser with TensorFlow.js. The library's own `evaluateModel`
// wants the whole recording up front; this feeds it the same overlapping
// two-second windows as audio arrives.

import * as tf from '@tensorflow/tfjs'
import { outputToNotesPoly } from '@spotify/basic-pitch/esm/toMidi.js'
import modelJson from '@spotify/basic-pitch/model/model.json'
import weights from './weights'
import { SAMPLE_RATE } from './capture'
import type { Note } from './notation'

const FFT_HOP = 256
const WINDOW = SAMPLE_RATE * 2 - FFT_HOP // 43 844 samples in, 172 frames out
const OVERLAP_FRAMES = 30
const TRIM = OVERLAP_FRAMES / 2
const HOP = WINDOW - OVERLAP_FRAMES * FFT_HOP
const FRAMES_PER_WINDOW = 172 - OVERLAP_FRAMES
const SILENCE_RMS = 1e-4
// Frames at a window's trailing edge that live detection leaves for the next pass.
const EDGE = 8

export type Instrument = 'piano' | 'flute'
// A concert flute sounds from B3 (with a B foot) to about D7.
const FLUTE_LOW = 59
const FLUTE_HIGH = 98

interface Raw {
  startFrame: number
  durationFrames: number
  pitchMidi: number
  amplitude: number
}

/** `sensitivity` 0..1: higher catches softer notes. */
function decode(frames: number[][], onsets: number[][], sensitivity: number, instrument: Instrument): Raw[] {
  const onsetThresh = 0.8 - 0.55 * sensitivity
  const frameThresh = 0.4 - 0.2 * sensitivity
  // The "melodia trick" pass is for melodic contours and is quadratic in the
  // recording's length, so it is off. On a piano every note has an onset, and
  // inferring more from jumps in frame energy would re-trigger a held note
  // when one of its overtones is struck. A flute slurs from note to note with
  // no attack at all, so there the inferred onsets are what separates them.
  return outputToNotesPoly(frames, onsets, onsetThresh, frameThresh, 5, instrument === 'flute', null, null, false)
}

/** Remove what the instrument cannot have played. Notes must be sorted by start. */
export function cleanUp(notes: Note[], instrument: Instrument): Note[] {
  if (instrument === 'flute') {
    return monophonic(dropOvertones(notes.filter((n) => n.pitch >= FLUTE_LOW && n.pitch <= FLUTE_HIGH)))
  }
  return mergeRetriggers(dropOvertones(notes))
}

let modelPromise: Promise<tf.GraphModel> | null = null

export function loadModel(): Promise<tf.GraphModel> {
  if (modelPromise) return modelPromise
  // The weights are embedded in the page, so it works as one file, offline.
  const bytes = Uint8Array.from(atob(weights), (c) => c.charCodeAt(0))
  const m = modelJson as any
  modelPromise = tf
    .loadGraphModel(
      tf.io.fromMemory({
        modelTopology: m.modelTopology,
        weightSpecs: m.weightsManifest[0].weights,
        weightData: bytes.buffer,
        format: m.format,
        generatedBy: m.generatedBy,
        convertedBy: m.convertedBy,
      }),
    )
    .then(async (model) => {
      // The first inference compiles shaders and can take seconds; pay for it
      // here rather than during the first two seconds of music.
      const warm = tf.tidy(() => model.execute(tf.zeros([1, WINDOW, 1]), 'Identity_1') as tf.Tensor)
      await warm.data()
      warm.dispose()
      return model
    })
  modelPromise.catch(() => {
    modelPromise = null
  })
  return modelPromise
}

/** Seconds at which kept frame `f` starts. */
function frameTime(f: number): number {
  const w = Math.floor(f / FRAMES_PER_WINDOW)
  return (w * HOP + (f % FRAMES_PER_WINDOW) * FFT_HOP) / SAMPLE_RATE
}

export class Transcriber {
  private frames: number[][] = []
  private onsets: number[][] = []
  // Audio not yet consumed, starting at the next window's first sample. The
  // stream is led by half an overlap of silence, as the reference does.
  private pending = new Float32Array((OVERLAP_FRAMES * FFT_HOP) / 2)
  // The audio just before `pending`, kept to give the last window context.
  private before = new Float32Array(0)
  private busy: Promise<void> = Promise.resolve()
  /** seconds of audio received */
  seconds = 0
  /** peak level of the most recent chunk, 0..1 */
  level = 0

  constructor(private model: tf.GraphModel) {}

  push(samples: Float32Array) {
    const next = new Float32Array(this.pending.length + samples.length)
    next.set(this.pending)
    next.set(samples, this.pending.length)
    this.pending = next
    this.seconds += samples.length / SAMPLE_RATE
    let peak = 0
    for (let i = 0; i < samples.length; i++) peak = Math.max(peak, Math.abs(samples[i]))
    this.level = peak
  }

  /** True when enough audio is buffered for another window. */
  get ready(): boolean {
    return this.pending.length >= WINDOW
  }

  /** Process every complete window; with `flush`, the padded remainder too. */
  process(flush = false, onProgress?: (done: number, total: number) => void): Promise<void> {
    this.busy = this.busy.then(async () => {
      const total = Math.ceil(this.pending.length / HOP)
      let done = 0
      while (this.pending.length >= WINDOW) {
        await this.runWindow(this.pending.subarray(0, WINDOW), TRIM, FRAMES_PER_WINDOW)
        this.before = this.pending.slice(0, HOP)
        this.pending = this.pending.slice(HOP)
        onProgress?.(++done, total)
      }
      if (flush && this.pending.length > TRIM * FFT_HOP) {
        // The model normalises each window, so a mostly-empty last window
        // reads differently from its neighbour and splits held notes at the
        // seam. Slide the window back over audio already heard instead, and
        // keep only the frames that are new.
        const last = new Float32Array(WINDOW)
        const lead = Math.min(this.before.length, WINDOW - this.pending.length)
        last.set(this.before.subarray(this.before.length - lead))
        last.set(this.pending, lead)
        const keep = Math.ceil(this.pending.length / FFT_HOP) - TRIM
        await this.runWindow(last, Math.round(lead / FFT_HOP) + TRIM, keep)
        this.pending = new Float32Array(0)
        this.before = new Float32Array(0)
      }
    })
    return this.busy
  }

  private async runWindow(win: Float32Array, from: number, keep: number) {
    let sum = 0
    for (let i = 0; i < win.length; i++) sum += win[i] * win[i]
    if (Math.sqrt(sum / win.length) < SILENCE_RMS) {
      for (let i = 0; i < keep; i++) {
        this.frames.push(new Array(88).fill(0))
        this.onsets.push(new Array(88).fill(0))
      }
      return
    }
    const [f, o] = tf.tidy(() => {
      const input = tf.tensor3d(win, [1, WINDOW, 1])
      const out = this.model.execute(input, ['Identity_1', 'Identity_2']) as tf.Tensor3D[]
      return out.map((t) => t.squeeze([0]))
    })
    const [fa, oa] = (await Promise.all([f.array(), o.array()])) as number[][][]
    f.dispose()
    o.dispose()
    this.frames.push(...fa.slice(from, from + keep))
    this.onsets.push(...oa.slice(from, from + keep))
    // Let the page paint between windows.
    await new Promise((r) => setTimeout(r, 0))
  }

  /** Notes heard so far. */
  notes(sensitivity: number, instrument: Instrument = 'piano'): Note[] {
    if (this.frames.length < 3) return []
    const notes = decode(this.frames, this.onsets, sensitivity, instrument)
      .map((n) => ({
        start: frameTime(n.startFrame),
        duration: frameTime(n.startFrame + n.durationFrames) - frameTime(n.startFrame),
        pitch: n.pitchMidi,
        amp: n.amplitude,
      }))
      .sort((a, b) => a.start - b.start || a.pitch - b.pitch)
    return cleanUp(notes, instrument)
  }
}

// Semitones from a fundamental to its 2nd..6th harmonics.
const HARMONICS = [12, 19, 24, 28, 31]

/**
 * A loud note's overtones are often reported as quiet notes of their own,
 * struck at the same instant. Drop a note that sits on a harmonic of a
 * clearly stronger simultaneous one.
 */
export function dropOvertones(notes: Note[]): Note[] {
  return notes.filter(
    (n) =>
      !notes.some(
        (f) =>
          Math.abs(f.start - n.start) < 0.06 &&
          HARMONICS.includes(n.pitch - f.pitch) &&
          n.amp < 0.75 * f.amp,
      ),
  )
}

/**
 * Striking a note on an overtone of one still sounding (a D over a held G a
 * twelfth below) can read as the lower note being struck again. Where a note
 * picks up exactly where the same pitch left off, at that very instant and no
 * stronger than before, treat it as the first one still ringing.
 */
export function mergeRetriggers(notes: Note[]): Note[] {
  const out: Note[] = []
  const lastOf = new Map<number, Note>()
  for (const n of notes) {
    const prev = lastOf.get(n.pitch)
    const continues = prev && Math.abs(prev.start + prev.duration - n.start) < 0.05
    if (
      prev &&
      continues &&
      n.amp < 0.9 * prev.amp &&
      notes.some((h) => Math.abs(h.start - n.start) < 0.06 && HARMONICS.includes(h.pitch - n.pitch))
    ) {
      prev.duration = n.start + n.duration - prev.start
      continue
    }
    out.push(n)
    lastOf.set(n.pitch, n)
  }
  return out
}

/**
 * One note at a time, for an instrument that cannot play two. Of notes that
 * start together the stronger is kept; a note is cut where the next begins;
 * a quiet blip wholly inside a longer note is a ghost.
 */
export function monophonic(notes: Note[]): Note[] {
  const out: Note[] = []
  for (const n of notes) {
    const prev = out[out.length - 1]
    if (!prev || n.start >= prev.start + prev.duration) out.push({ ...n })
    else if (n.start - prev.start < 0.06) {
      if (n.amp > prev.amp) out[out.length - 1] = { ...n }
    } else if (n.amp < 0.5 * prev.amp && n.start + n.duration <= prev.start + prev.duration) continue
    else {
      prev.duration = n.start - prev.start
      out.push({ ...n })
    }
  }
  return out
}

/**
 * Low-latency onsets for practice mode. Instead of walking the recording in
 * fixed steps, it re-reads the latest two seconds as often as the machine
 * allows and reports each note once, a tenth of a second or so after it was
 * struck (plus however long one analysis takes).
 */
export class LiveDetector {
  // The last few seconds of audio, newest at the end.
  private ring = new Float32Array(SAMPLE_RATE * 8)
  private total = 0
  // Sample up to which audio has been analysed.
  private done = 0
  private busy = false
  // pitch -> time of the last onset reported for it
  private reported = new Map<number, number>()
  level = 0

  constructor(private model: tf.GraphModel) {}

  push(samples: Float32Array) {
    const n = Math.min(samples.length, this.ring.length)
    this.ring.copyWithin(0, n)
    this.ring.set(samples.subarray(samples.length - n), this.ring.length - n)
    this.total += samples.length
    let peak = 0
    for (let i = 0; i < samples.length; i++) peak = Math.max(peak, Math.abs(samples[i]))
    this.level = peak
  }

  /** Notes struck since the last call, oldest first; null while an analysis is running. */
  async poll(sensitivity: number, instrument: Instrument = 'piano'): Promise<{ pitch: number; time: number; amp: number }[] | null> {
    if (this.busy) return null
    // Each pass trusts frames TRIM..164 of its window, so it may advance by at
    // most that span: a machine slower than real time then falls behind
    // rather than skipping audio. Only when it is seconds behind does it jump.
    const span = (172 - EDGE - TRIM - 2) * FFT_HOP
    let end = Math.min(this.total, this.done + span)
    if (this.total - end > this.ring.length - WINDOW) end = this.total
    if (end - this.done < 4 * FFT_HOP) return null
    this.busy = true
    try {
      const win = new Float32Array(WINDOW)
      const from = this.ring.length - (this.total - end) - WINDOW
      win.set(this.ring.subarray(from, from + WINDOW))
      const firstWindow = this.done === 0
      this.done = end
      const start = (end - WINDOW) / SAMPLE_RATE
      let sum = 0
      for (let i = 0; i < win.length; i++) sum += win[i] * win[i]
      if (Math.sqrt(sum / win.length) < SILENCE_RMS) return []
      const [f, o] = tf.tidy(() => {
        const out = this.model.execute(tf.tensor3d(win, [1, WINDOW, 1]), ['Identity_1', 'Identity_2']) as tf.Tensor3D[]
        return out.map((t) => t.squeeze([0]))
      })
      const [frames, onsets] = (await Promise.all([f.array(), o.array()])) as number[][][]
      f.dispose()
      o.dispose()
      // Too close to either edge to trust: the next pass, or the last one, has it.
      const last = frames.length - EDGE
      const first = firstWindow ? 0 : TRIM
      const heard = decode(frames, onsets, sensitivity, instrument)
        .filter((n) => n.startFrame >= first && n.startFrame <= last)
        .map((n) => ({
          start: start + (n.startFrame * FFT_HOP) / SAMPLE_RATE,
          duration: (n.durationFrames * FFT_HOP) / SAMPLE_RATE,
          pitch: n.pitchMidi,
          amp: n.amplitude,
        }))
        .sort((a, b) => a.start - b.start)
      const fresh = []
      for (const n of instrument === 'flute' ? cleanUp(heard, instrument) : dropOvertones(heard)) {
        const before = this.reported.get(n.pitch)
        // The same note is seen again in every pass until it leaves the window.
        if (before !== undefined && n.start - before < 0.15) continue
        this.reported.set(n.pitch, n.start)
        fresh.push({ pitch: n.pitch, time: n.start, amp: n.amp })
      }
      return fresh
    } finally {
      this.busy = false
    }
  }
}

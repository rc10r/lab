// Turns detected notes (seconds, MIDI pitch) into a grand-staff score in ABC
// notation: tempo estimate, beat-following quantisation, key detection, hand
// split, measure layout with ties and rests. Pure functions, no DOM.

export interface Note {
  /** onset, seconds */
  start: number
  /** seconds */
  duration: number
  /** MIDI pitch, 21..108 on a piano */
  pitch: number
  /** 0..1 */
  amp: number
}

export interface SheetOptions {
  /** quarter notes per minute; null = estimate from the notes */
  bpm: number | null
  meter: [number, number]
  /** quantisation grid, in sixteenths: 1 = sixteenth, 2 = eighth */
  grid: 1 | 2
  /** MIDI pitch at and above which a note goes to the right hand */
  split: number
  /** key signature as sharps (+) or flats (-); null = detect */
  key: number | null
  title: string
  /** 2 = grand staff split at `split` (default); 1 = everything on a treble staff */
  staves?: 1 | 2
}

/** A chord (or single note) in one hand, as written on the sheet. */
export interface ScoreEvent {
  /** 0 = right hand, 1 = left hand */
  staff: number
  /** start and length, in sixteenths from the first bar line */
  q: number
  dur: number
  pitches: number[]
}

export interface Sheet {
  abc: string
  bpm: number
  key: number
  measures: number
  /** everything written, both hands */
  events: ScoreEvent[]
  /**
   * Per staff, one entry per note or rest symbol in the order it is written:
   * the index into `events` it belongs to (tied symbols share one), -1 for a
   * rest. This is how a drawn symbol is found again for highlighting.
   */
  symbols: number[][]
}

interface Cluster {
  t: number
  notes: Note[]
}

interface QNote {
  q: number
  dur: number
  pitch: number
}

interface StaffEvent {
  q: number
  dur: number
  pitches: number[]
}

/** Notes struck together (within 40 ms) are one rhythmic event. */
function clusterOnsets(notes: Note[]): Cluster[] {
  const sorted = [...notes].sort((a, b) => a.start - b.start)
  const clusters: Cluster[] = []
  for (const n of sorted) {
    const last = clusters[clusters.length - 1]
    if (last && n.start - last.t < 0.04) last.notes.push(n)
    else clusters.push({ t: n.start, notes: [n] })
  }
  return clusters
}

/**
 * Tempo from the intervals between nearby onsets: the beat period that most
 * onset pairs are a whole number of beats (or half / quarter beats) apart,
 * with a mild preference for moderate tempi to settle octave ambiguity.
 */
export function estimateTempo(notes: Note[]): number {
  const clusters = clusterOnsets(notes).slice(0, 400)
  if (clusters.length < 6) return 100
  const diffs: number[] = []
  for (let i = 0; i < clusters.length; i++) {
    for (let j = i + 1; j < clusters.length; j++) {
      const d = clusters[j].t - clusters[i].t
      if (d > 4) break
      diffs.push(d)
    }
  }
  if (diffs.length === 0) return 100
  let best = 100
  let bestScore = -Infinity
  for (let bpm = 50; bpm <= 180; bpm += 0.5) {
    const w = (2 * Math.PI * bpm) / 60
    let s = 0
    for (const d of diffs) {
      s += Math.cos(w * d) + 0.5 * Math.cos(2 * w * d) + 0.25 * Math.cos(4 * w * d)
    }
    const prior = Math.exp(-0.5 * (Math.log2(bpm / 105) / 0.7) ** 2)
    const score = (s / diffs.length) * prior
    if (score > bestScore) {
      bestScore = score
      best = bpm
    }
  }
  return Math.round(best)
}

/** Key signature (sharps +, flats -) whose major scale covers the most notes. */
export function detectKey(notes: Note[]): number {
  const hist = new Array(12).fill(0)
  for (const n of notes) hist[n.pitch % 12] += Math.max(n.duration, 0.05)
  const major = [0, 2, 4, 5, 7, 9, 11]
  let best = 0
  let bestScore = -1
  for (const k of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6]) {
    const tonic = (((7 * k) % 12) + 12) % 12
    let score = 0
    for (const d of major) score += hist[(tonic + d) % 12]
    if (score > bestScore + 1e-9) {
      bestScore = score
      best = k
    }
  }
  return best
}

/**
 * Snap onsets to the grid while following the player: each onset is placed
 * relative to the previous one, and the grid's phase and period are nudged by
 * the error, so a slightly wrong tempo or a slow drift does not accumulate.
 */
function quantize(notes: Note[], bpm: number, grid: number): QNote[] {
  const nominal = (60 / bpm / 4) * grid
  let step = nominal
  const clusters = clusterOnsets(notes)
  const out: QNote[] = []
  if (clusters.length === 0) return out
  let anchorT = clusters[0].t
  let anchorPos = 0
  let lastQ = 0
  for (const c of clusters) {
    const pos = anchorPos + (c.t - anchorT) / step
    const q = Math.max(lastQ, Math.round(pos))
    const err = pos - q
    const dq = q - lastQ
    if (dq > 0 && dq <= 16 / grid) {
      step = Math.min(nominal * 1.15, Math.max(nominal * 0.85, step * (1 + (0.1 * err) / dq)))
    }
    anchorPos = q + err * 0.5
    anchorT = c.t
    lastQ = q
    for (const n of c.notes) {
      out.push({
        q: q * grid,
        dur: Math.max(1, Math.round(n.duration / step)) * grid,
        pitch: n.pitch,
      })
    }
  }
  return out
}

/** One rhythmic line per staff: chords, each lasting until the next at most. */
function staffEvents(qnotes: QNote[], measure: number, grid: number): StaffEvent[] {
  const byQ = new Map<number, StaffEvent>()
  for (const n of qnotes) {
    let ev = byQ.get(n.q)
    if (!ev) {
      ev = { q: n.q, dur: 0, pitches: [] }
      byQ.set(n.q, ev)
    }
    if (!ev.pitches.includes(n.pitch)) ev.pitches.push(n.pitch)
    ev.dur = Math.max(ev.dur, n.dur)
  }
  const events = [...byQ.values()].sort((a, b) => a.q - b.q)
  events.forEach((ev, i) => {
    ev.pitches.sort((a, b) => a - b)
    const next = events[i + 1]
    if (next) {
      const gap = next.q - ev.q
      // Longer than the gap: cut. At least half of it: read as legato, fill.
      if (ev.dur > gap || ev.dur * 2 >= gap) ev.dur = gap
    }
    // A note that overhangs a barline by one grid step is rounding, not a tie.
    const over = (ev.q + ev.dur) % measure
    if (over > 0 && over <= grid && ev.dur > over) ev.dur -= over
  })
  return events
}

const SIZES = [16, 12, 8, 6, 4, 3, 2, 1]

/** Split a duration starting at `pos` in a measure into writable note values. */
function decompose(pos: number, len: number, measure: number, compound: boolean): number[] {
  const alignOf = (l: number): number => {
    if (compound) return { 12: 12, 6: 6, 4: 6, 3: 3, 2: 2, 1: 1 }[l] ?? 0
    switch (l) {
      case 16:
        return 16
      case 12:
        return measure === 12 ? 12 : 16
      case 8:
        return measure === 16 ? 8 : 4
      case 6:
      case 4:
      case 3:
        return 4
      default:
        return l
    }
  }
  const chunks: number[] = []
  while (len > 0) {
    for (const l of SIZES) {
      const a = alignOf(l)
      if (a === 0 || l > len || l > measure - pos || pos % a !== 0) continue
      // In 4/4, keep the middle of the bar visible.
      if (!compound && measure === 16 && pos > 0 && pos < 8 && pos + l > 8) continue
      chunks.push(l)
      pos += l
      len -= l
      break
    }
  }
  return chunks
}

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
const LETTER_PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
const SHARP_SPELL: [string, number][] = [
  ['C', 0], ['C', 1], ['D', 0], ['D', 1], ['E', 0], ['F', 0],
  ['F', 1], ['G', 0], ['G', 1], ['A', 0], ['A', 1], ['B', 0],
]
const FLAT_SPELL: [string, number][] = [
  ['C', 0], ['D', -1], ['D', 0], ['E', -1], ['E', 0], ['F', 0],
  ['G', -1], ['G', 0], ['A', -1], ['A', 0], ['B', -1], ['B', 0],
]
export const KEY_NAMES = ['Cb', 'Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#']

function keyAccidentals(key: number): Record<string, number> {
  const acc: Record<string, number> = {}
  for (const l of LETTERS) acc[l] = 0
  const sharps = 'FCGDAEB'
  const flats = 'BEADGCF'
  for (let i = 0; i < Math.abs(key); i++) {
    if (key > 0) acc[sharps[i]] = 1
    else acc[flats[i]] = -1
  }
  return acc
}

/** Writes pitches as ABC, tracking which accidentals are in force in the bar. */
class Speller {
  private keyAcc: Record<string, number>
  private barAcc = new Map<string, number>()

  constructor(private key: number) {
    this.keyAcc = keyAccidentals(key)
  }

  newBar() {
    this.barAcc.clear()
  }

  note(midi: number): string {
    const pc = midi % 12
    let letter = ''
    let acc = 0
    for (const l of LETTERS) {
      if ((LETTER_PC[l] + this.keyAcc[l] + 12) % 12 === pc) {
        letter = l
        acc = this.keyAcc[l]
        break
      }
    }
    if (!letter) [letter, acc] = (this.key >= 0 ? SHARP_SPELL : FLAT_SPELL)[pc]
    const octave = Math.floor((midi - acc) / 12) - 1
    const id = `${letter}${octave}`
    const inForce = this.barAcc.get(id) ?? this.keyAcc[letter]
    let mark = ''
    if (inForce !== acc) {
      mark = acc === 1 ? '^' : acc === -1 ? '_' : '='
      this.barAcc.set(id, acc)
    }
    const name =
      octave >= 5
        ? letter.toLowerCase() + "'".repeat(octave - 5)
        : letter + ','.repeat(4 - octave)
    return mark + name
  }
}

function writeStaff(
  events: StaffEvent[],
  totalMeasures: number,
  measure: number,
  compound: boolean,
  key: number,
  firstId: number,
): { bars: string[]; symbols: number[] } {
  // Flatten to a gapless run of segments: chords and the rests between them.
  const segs: { q: number; dur: number; pitches: number[] | null; id: number }[] = []
  let cursor = 0
  events.forEach((ev, i) => {
    if (ev.q > cursor) segs.push({ q: cursor, dur: ev.q - cursor, pitches: null, id: -1 })
    segs.push({ q: ev.q, dur: ev.dur, pitches: ev.pitches, id: firstId + i })
    cursor = ev.q + ev.dur
  })
  const end = totalMeasures * measure
  if (cursor < end) segs.push({ q: cursor, dur: end - cursor, pitches: null, id: -1 })
  const symbols: number[] = []

  const beat = compound ? 6 : 4
  const bars: string[] = Array.from({ length: totalMeasures }, () => '')
  const speller = new Speller(key)
  let currentBar = -1
  for (const seg of segs) {
    let q = seg.q
    let left = Math.min(seg.dur, end - seg.q)
    while (left > 0) {
      const bar = Math.floor(q / measure)
      const pos = q - bar * measure
      if (bar !== currentBar) {
        speller.newBar()
        currentBar = bar
      }
      const inBar = Math.min(left, measure - pos)
      let p = pos
      const chunks = decompose(pos, inBar, measure, compound)
      chunks.forEach((len, i) => {
        const lastOfNote = left - inBar === 0 && i === chunks.length - 1
        let tok: string
        if (!seg.pitches) tok = 'z'
        else {
          const names = seg.pitches.map((m) => speller.note(m))
          tok = names.length > 1 ? `[${names.join('')}]` : names[0]
        }
        if (len !== 1) tok += len
        if (seg.pitches && !lastOfNote) tok += '-'
        bars[bar] += (p > 0 && p % beat === 0 ? ' ' : '') + tok
        symbols.push(seg.id)
        p += len
      })
      q += inBar
      left -= inBar
    }
  }
  return { bars, symbols }
}

export function toSheet(notes: Note[], opts: SheetOptions): Sheet {
  const piano = notes.filter((n) => n.pitch >= 21 && n.pitch <= 108)
  const bpm = opts.bpm ?? estimateTempo(piano)
  const key = opts.key ?? detectKey(piano)
  const [num, den] = opts.meter
  const measure = (num * 16) / den
  const compound = den === 8 && num % 3 === 0

  const q = quantize(piano, bpm, opts.grid)
  const single = opts.staves === 1
  const right = staffEvents(single ? q : q.filter((n) => n.pitch >= opts.split), measure, opts.grid)
  const left = single ? [] : staffEvents(q.filter((n) => n.pitch < opts.split), measure, opts.grid)
  const lastEnd = Math.max(0, ...[...right, ...left].map((e) => e.q + e.dur))
  const measures = Math.max(1, Math.ceil(lastEnd / measure))

  const staves: [string, string, StaffEvent[]][] = single
    ? [['RH', 'treble', right]]
    : [
        ['RH', 'treble', right],
        ['LH', 'bass', left],
      ]
  const lines = [
    'X:1',
    `T:${opts.title || 'Untitled'}`,
    `M:${num}/${den}`,
    'L:1/16',
    `Q:1/4=${bpm}`,
    `K:${KEY_NAMES[key + 7]}`,
    ...(single ? ['V:RH clef=treble'] : ['%%score {RH | LH}', 'V:RH clef=treble', 'V:LH clef=bass']),
  ]
  const events: ScoreEvent[] = []
  const symbols: number[][] = []
  staves.forEach(([id, , staff], staffIndex) => {
    const { bars, symbols: written } = writeStaff(staff, measures, measure, compound, key, events.length)
    for (const e of staff) events.push({ staff: staffIndex, q: e.q, dur: e.dur, pitches: e.pitches })
    symbols.push(written)
    lines.push(`[V:${id}]`)
    for (let i = 0; i < bars.length; i += 4) {
      const row = bars.slice(i, i + 4).join(' | ')
      lines.push(row + (i + 4 >= bars.length ? ' |]' : ' |'))
    }
  })
  return { abc: lines.join('\n'), bpm, key, measures, events, symbols }
}

// Refining a sheet by playing the piece again. Each take is transcribed on its
// own; later takes are warped onto the first one's clock (people do not play
// twice at the same tempo), and a note is kept when most takes agree on it.
// A wrong key or a ghost note in one take is outvoted; so is a note the
// detector missed once.

import type { Note } from './notation'

interface Cluster {
  t: number
  pitches: Set<number>
}

function clusters(notes: Note[]): Cluster[] {
  const out: Cluster[] = []
  for (const n of [...notes].sort((a, b) => a.start - b.start)) {
    const last = out[out.length - 1]
    if (last && n.start - last.t < 0.04) last.pitches.add(n.pitch)
    else out.push({ t: n.start, pitches: new Set([n.pitch]) })
  }
  return out
}

function similarity(a: Set<number>, b: Set<number>): number {
  let both = 0
  for (const p of a) if (b.has(p)) both++
  return both / (a.size + b.size - both)
}

const GAP = -0.4

/**
 * Match the moments of two performances of the same piece (global sequence
 * alignment on what was struck at each moment), and return pairs of times
 * [take, reference] where they agree.
 */
function anchors(ref: Cluster[], take: Cluster[]): [number, number][] {
  const n = ref.length
  const m = take.length
  const score = new Float32Array((n + 1) * (m + 1))
  const from = new Uint8Array((n + 1) * (m + 1)) // 1 = match, 2 = skip ref, 3 = skip take
  const at = (i: number, j: number) => i * (m + 1) + j
  for (let i = 1; i <= n; i++) {
    score[at(i, 0)] = i * GAP
    from[at(i, 0)] = 2
  }
  for (let j = 1; j <= m; j++) {
    score[at(0, j)] = j * GAP
    from[at(0, j)] = 3
  }
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      // Nothing in common is worse than skipping both.
      const diag = score[at(i - 1, j - 1)] + 2 * similarity(ref[i - 1].pitches, take[j - 1].pitches) - 0.9
      const up = score[at(i - 1, j)] + GAP
      const left = score[at(i, j - 1)] + GAP
      const best = Math.max(diag, up, left)
      score[at(i, j)] = best
      from[at(i, j)] = best === diag ? 1 : best === up ? 2 : 3
    }
  }
  const pairs: [number, number][] = []
  let i = n
  let j = m
  while (i > 0 || j > 0) {
    const f = from[at(i, j)]
    if (f === 1) {
      if (similarity(ref[i - 1].pitches, take[j - 1].pitches) > 0) pairs.push([take[j - 1].t, ref[i - 1].t])
      i--
      j--
    } else if (f === 2) i--
    else j--
  }
  return pairs.reverse()
}

/**
 * The take's notes on the reference's clock, or null when the two do not look
 * like the same piece (fewer than half of the reference's moments found).
 */
export function alignTake(reference: Note[], take: Note[]): Note[] | null {
  const ref = clusters(reference)
  const pairs = anchors(ref, clusters(take))
  if (pairs.length < 2 || pairs.length < ref.length / 2) return null
  // Piecewise-linear time map through the anchors, extended at both ends.
  const map = (t: number): number => {
    let k = 1
    while (k < pairs.length - 1 && pairs[k][0] < t) k++
    const [t0, r0] = pairs[k - 1]
    const [t1, r1] = pairs[k]
    return t1 === t0 ? r0 : r0 + ((t - t0) * (r1 - r0)) / (t1 - t0)
  }
  return take.map((n) => {
    const start = map(n.start)
    return { ...n, start, duration: Math.max(0.03, map(n.start + n.duration) - start) }
  })
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b)
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2
}

/** Notes most takes agree on. All takes must already be on one clock. */
export function consensus(takes: Note[][]): Note[] {
  if (takes.length === 1) return takes[0]
  // Two takes can only confirm each other; from three, a majority decides.
  const need = takes.length <= 2 ? takes.length : Math.floor(takes.length / 2) + 1
  const pool = takes
    .flatMap((notes, take) => notes.map((note) => ({ note, take })))
    .sort((a, b) => a.note.pitch - b.note.pitch || a.note.start - b.note.start)
  const out: Note[] = []
  let group: typeof pool = []
  const close = () => {
    if (new Set(group.map((g) => g.take)).size >= need) {
      out.push({
        pitch: group[0].note.pitch,
        start: median(group.map((g) => g.note.start)),
        duration: median(group.map((g) => g.note.duration)),
        amp: group.reduce((s, g) => s + g.note.amp, 0) / group.length,
      })
    }
    group = []
  }
  for (const item of pool) {
    const first = group[0]
    const same =
      first &&
      first.note.pitch === item.note.pitch &&
      item.note.start - first.note.start < 0.1 &&
      !group.some((g) => g.take === item.take)
    if (!same) close()
    group.push(item)
  }
  close()
  return out.sort((a, b) => a.start - b.start || a.pitch - b.pitch)
}

/** Merge takes onto the first one's clock; takes that do not match it are left out. */
export function mergeTakes(takes: Note[][]): Note[] {
  if (takes.length <= 1) return takes[0] ?? []
  const aligned = [takes[0]]
  for (const take of takes.slice(1)) {
    const a = alignTake(takes[0], take)
    if (a) aligned.push(a)
  }
  return consensus(aligned)
}

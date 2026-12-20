import { expect, test } from 'bun:test'
import type { Note } from './notation'
import { alignTake, mergeTakes } from './takes'

// [beat, beats, pitch]
const TUNE: [number, number, number][] = [
  [0, 1, 72], [1, 1, 74], [2, 1, 76], [3, 1, 77], [4, 2, 79], [6, 2, 76],
  [8, 0.5, 77], [8.5, 0.5, 76], [9, 0.5, 74], [9.5, 0.5, 72], [10, 2, 74],
  [0, 4, 48], [0, 4, 55], [4, 4, 53], [8, 4, 55],
]

/** A performance at `bpm`, starting at `t0`, with every onset nudged by up to `jitter` seconds. */
function play(tune: typeof TUNE, bpm: number, t0 = 0.4, jitter = 0): Note[] {
  const beat = 60 / bpm
  let seed = bpm
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 2
  return tune.map(([b, len, pitch]) => ({ start: t0 + b * beat + rand() * jitter, duration: len * beat * 0.9, pitch, amp: 0.7 }))
}
// Order by the beat a note falls on (jitter must not reorder a chord), then by pitch.
const pitchesInOrder = (notes: Note[]) =>
  [...notes]
    .sort((a, b) => Math.round(a.start * 10) - Math.round(b.start * 10) || a.pitch - b.pitch)
    .map((n) => n.pitch)
    .join(' ')
const want = pitchesInOrder(play(TUNE, 100))

test('puts a faster take on the reference clock', () => {
  const ref = play(TUNE, 100)
  const aligned = alignTake(ref, play(TUNE, 132, 2.0))!
  aligned.forEach((n, i) => expect(Math.abs(n.start - ref[i].start)).toBeLessThan(0.01))
})

test('rejects a take of something else', () => {
  const other: typeof TUNE = TUNE.map(([b, len, p]) => [b, len, p + 1 + (b % 3)])
  expect(alignTake(play(TUNE, 100), play(other, 100))).toBeNull()
})

test('three takes outvote a wrong note, a ghost and a missed note', () => {
  const wrongKey: typeof TUNE = TUNE.map(([b, len, p]) => (b === 1 && p === 74 ? [b, len, 73] : [b, len, p]))
  const ghost: typeof TUNE = [...TUNE, [4, 2, 91]]
  const missed = TUNE.filter(([b, , p]) => !(b === 6 && p === 76))
  const merged = mergeTakes([play(wrongKey, 100, 0.4, 0.015), play(ghost, 84, 1.1, 0.015), play(missed, 118, 0.2, 0.015)])
  expect(pitchesInOrder(merged)).toBe(want)
})

test('two takes keep only what both contain', () => {
  const ghost: typeof TUNE = [...TUNE, [4, 2, 91]]
  const other: typeof TUNE = [...TUNE, [9, 0.5, 60]]
  expect(pitchesInOrder(mergeTakes([play(ghost, 100), play(other, 92, 0.9)]))).toBe(want)
})

test('a take that does not match is ignored, not merged', () => {
  const other: typeof TUNE = TUNE.map(([b, len, p]) => [b, len, p + 1 + (b % 3)])
  expect(pitchesInOrder(mergeTakes([play(TUNE, 100), play(other, 100)]))).toBe(want)
})

import { expect, test } from 'bun:test'
import { Follower } from './follow'
import type { ScoreEvent } from './notation'

// Right hand C D E F over a held left-hand C–G, then a right-hand chord.
const score: ScoreEvent[] = [
  { staff: 0, q: 0, dur: 4, pitches: [72] },
  { staff: 0, q: 4, dur: 4, pitches: [74] },
  { staff: 0, q: 8, dur: 4, pitches: [76] },
  { staff: 0, q: 12, dur: 4, pitches: [77] },
  { staff: 0, q: 16, dur: 8, pitches: [72, 76, 79] },
  { staff: 1, q: 0, dur: 16, pitches: [48, 55] },
]
const h = (pitch: number, time: number) => ({ pitch, time, amp: 0.7 })

test('advances only when every note of a step is heard', () => {
  const f = new Follower(score)
  expect(f.current.sort()).toEqual([0, 5])
  f.hear([h(72, 0), h(48, 0)])
  expect(f.current.sort()).toEqual([0, 5])
  f.hear([h(55, 0.01)])
  expect(f.current).toEqual([1])
  expect(f.verdicts.get(0)).toBe('ok')
  expect(f.verdicts.get(5)).toBe('ok')
})

test('a perfect run is all right, with no wrong notes', () => {
  const f = new Follower(score)
  f.hear([h(48, 0), h(55, 0), h(72, 0), h(74, 0.5), h(76, 1), h(77, 1.5), h(72, 2), h(76, 2), h(79, 2)])
  expect(f.done).toBe(true)
  expect([f.right, f.missed, f.wrong]).toEqual([6, 0, 0])
})

test('counts a wrong key and waits', () => {
  const f = new Follower(score)
  f.hear([h(48, 0), h(55, 0), h(72, 0)])
  f.hear([h(73, 0.5)])
  expect(f.wrong).toBe(1)
  expect(f.lastWrong).toBe(73)
  expect(f.current).toEqual([1])
})

test('a skipped note is marked missed and the page moves on', () => {
  const f = new Follower(score)
  f.hear([h(48, 0), h(55, 0), h(72, 0)])
  f.hear([h(76, 1)]) // D was skipped
  expect(f.verdicts.get(1)).toBe('miss')
  expect(f.verdicts.get(2)).toBe('ok')
  expect(f.current).toEqual([3])
  expect(f.wrong).toBe(0)
})

test('an incomplete chord is a miss once the player moves on', () => {
  const f = new Follower([...score, { staff: 0, q: 24, dur: 4, pitches: [84] }])
  f.hear([h(48, 0), h(55, 0), h(72, 0), h(74, 0.5), h(76, 1), h(77, 1.5)])
  f.hear([h(72, 2), h(79, 2)])
  f.hear([h(84, 3)])
  expect(f.verdicts.get(4)).toBe('miss')
  expect(f.done).toBe(true)
})

test('overtones and re-heard notes are not wrong notes', () => {
  const f = new Follower(score)
  // 60 and 67 are the 2nd and 3rd harmonics of the left-hand C
  f.hear([h(48, 0), h(55, 0), h(72, 0), h(60, 0), h(67, 0)])
  // the held G is reported again as the D a twelfth above it is struck
  f.hear([h(55, 0.5), h(74, 0.5)])
  expect(f.wrong).toBe(0)
  expect(f.current).toEqual([2])
})

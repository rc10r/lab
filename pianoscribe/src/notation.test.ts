import { expect, test } from 'bun:test'
import { detectKey, estimateTempo, type Note, type SheetOptions, toSheet } from './notation'

const opts: SheetOptions = {
  bpm: null,
  meter: [4, 4],
  grid: 1,
  split: 60,
  key: null,
  title: 't',
}

function seq(pitches: (number | number[])[], beat: number, hold = 0.9, t0 = 0.3): Note[] {
  return pitches.flatMap((p, i) =>
    [p].flat().map((pitch) => ({ start: t0 + i * beat, duration: beat * hold, pitch, amp: 0.5 })),
  )
}

function staff(abc: string, id: string): string {
  const lines = abc.split('\n')
  const from = lines.indexOf(`[V:${id}]`) + 1
  const to = lines.findIndex((l, i) => i >= from && l.startsWith('[V:'))
  return lines.slice(from, to === -1 ? undefined : to).join(' ')
}

test('estimates the tempo of steady quarter notes', () => {
  expect(estimateTempo(seq([60, 62, 64, 65, 67, 69, 71, 72], 0.5))).toBe(120)
  expect(estimateTempo(seq(Array(12).fill(60), 60 / 84))).toBe(84)
})

test('detects key signatures', () => {
  expect(detectKey(seq([60, 62, 64, 65, 67, 69, 71, 72], 0.5))).toBe(0)
  expect(detectKey(seq([62, 64, 66, 67, 69, 71, 73, 74], 0.5))).toBe(2)
  expect(detectKey(seq([65, 67, 69, 70, 72, 74, 76, 77], 0.5))).toBe(-1)
})

test('writes a C major scale in quarters', () => {
  const sheet = toSheet(seq([60, 62, 64, 65, 67, 69, 71, 72], 0.5), opts)
  expect(sheet.bpm).toBe(120)
  expect(sheet.measures).toBe(2)
  expect(staff(sheet.abc, 'RH')).toBe('C4 D4 E4 F4 | G4 A4 B4 c4 |]')
  expect(staff(sheet.abc, 'LH')).toBe('z16 | z16 |]')
})

test('splits hands, writes chords, ties over the barline', () => {
  const notes: Note[] = [
    ...seq([[60, 64, 67], 72, 74, 76], 0.5),
    // left hand: a note held for six beats from beat 1
    { start: 0.3, duration: 3.0, pitch: 48, amp: 0.5 },
    ...seq([72, 72, 72, 72], 0.5, 0.9, 2.3),
  ]
  const sheet = toSheet(notes, { ...opts, bpm: 120 })
  expect(staff(sheet.abc, 'RH')).toBe('[CEG]4 c4 d4 e4 | c4 c4 c4 c4 |]')
  expect(staff(sheet.abc, 'LH')).toBe('C,16- | C,8 z8 |]')
})

test('spells accidentals once per bar and honours the key', () => {
  const sheet = toSheet(seq([66, 66, 65, 66, 66, 61, 70, 66], 0.5), { ...opts, bpm: 120, key: 1 })
  // G major: F# is in the signature, F natural needs a mark, then F# again.
  expect(staff(sheet.abc, 'RH')).toBe('F4 F4 =F4 ^F4 | F4 ^C4 ^A4 F4 |]')
})

test('follows a tempo that is 3% off the nominal one', () => {
  const pitches = Array.from({ length: 64 }, (_, i) => 60 + (i % 5))
  const sheet = toSheet(seq(pitches, 0.5 * 1.03), { ...opts, bpm: 120 })
  expect(sheet.measures).toBe(16)
  expect(staff(sheet.abc, 'RH')).not.toContain('z')
})

test('eighths, sixteenths and rests', () => {
  const s = 0.125
  const notes: Note[] = [
    { start: 0, duration: s * 2, pitch: 60, amp: 1 },
    { start: s * 2, duration: s * 2, pitch: 62, amp: 1 },
    { start: s * 4, duration: s, pitch: 64, amp: 1 },
    { start: s * 5, duration: s, pitch: 65, amp: 1 },
    { start: s * 6, duration: s, pitch: 67, amp: 1 },
    { start: s * 7, duration: s, pitch: 69, amp: 1 },
    // a beat of silence, then a short note
    { start: s * 12, duration: s * 2, pitch: 72, amp: 1 },
  ]
  const sheet = toSheet(notes, { ...opts, bpm: 120 })
  expect(staff(sheet.abc, 'RH')).toBe('C2D2 EFGA z4 c2z2 |]')
})

test('a note overhanging the barline by a sixteenth does not open a new bar', () => {
  const notes: Note[] = [{ start: 0, duration: 2.1, pitch: 72, amp: 1 }]
  const sheet = toSheet(notes, { ...opts, bpm: 120 })
  expect(sheet.measures).toBe(1)
  expect(staff(sheet.abc, 'RH')).toBe("c16 |]")
})

test('maps every written symbol back to its event', () => {
  const notes: Note[] = [
    ...seq([[60, 64, 67], 72, 74, 76], 0.5),
    { start: 0.3, duration: 3.0, pitch: 48, amp: 0.5 },
    ...seq([72, 72, 72, 72], 0.5, 0.9, 2.3),
  ]
  const sheet = toSheet(notes, { ...opts, bpm: 120 })
  expect(sheet.events.length).toBe(9)
  // right hand: eight symbols, one per event
  expect(sheet.symbols[0]).toEqual([0, 1, 2, 3, 4, 5, 6, 7])
  // left hand: C,16- | C,8 z8 — two tied symbols of one event, then a rest
  expect(sheet.symbols[1]).toEqual([8, 8, -1])
  expect(sheet.events[8]).toEqual({ staff: 1, q: 0, dur: 24, pitches: [48] })
})

test('a single staff takes every note and writes no bass voice', () => {
  const notes = [48, 60, 72, 84].map((pitch, i) => ({ start: i * 0.6, duration: 0.55, pitch, amp: 0.7 }))
  const sheet = toSheet(notes, { bpm: 100, meter: [4, 4], grid: 1, split: 60, key: 0, title: '', staves: 1 })
  expect(sheet.abc).not.toContain('V:LH')
  expect(sheet.symbols.length).toBe(1)
  expect(sheet.events.map((e) => e.staff)).toEqual([0, 0, 0, 0])
})

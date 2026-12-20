// The test piece and a synthesiser for it: decaying harmonic tones, 16-bit mono WAV.
const fs = require('node:fs')

const BPM = 100
const BEAT = 60 / BPM
// [start beat, beats, MIDI pitch]
const PIECE = [
  [0, 1, 72], [1, 1, 74], [2, 1, 76], [3, 1, 77],
  [4, 2, 79], [6, 2, 76],
  [8, 0.5, 77], [8.5, 0.5, 76], [9, 0.5, 74], [9.5, 0.5, 72],
  [10, 0.5, 74], [10.5, 0.5, 76], [11, 0.5, 77], [11.5, 0.5, 79],
  [12, 4, 84],
  [0, 4, 48], [0, 4, 55],
  [4, 4, 53],
  [8, 2, 55], [10, 2, 43],
  [12, 4, 48], [12, 4, 52], [12, 4, 55],
]

function synthWav(file, piece = PIECE, bpm = BPM) {
  const BEAT = 60 / bpm
  const rate = 44100
  const lead = 0.5
  const total = Math.ceil((lead + 16 * BEAT + 1.5) * rate)
  const pcm = new Float32Array(total)
  for (const [beat, beats, midi] of piece) {
    const f = 440 * 2 ** ((midi - 69) / 12)
    const start = Math.round((lead + beat * BEAT) * rate)
    const len = Math.round(beats * BEAT * rate)
    for (let i = 0; i < len + 0.1 * rate && start + i < total; i++) {
      const t = i / rate
      const release = i > len ? Math.exp(-(i - len) / (0.02 * rate)) : 1
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 1.6) * release
      let s = 0
      for (let h = 1; h <= 6; h++) s += Math.sin(2 * Math.PI * f * h * t) * Math.exp(-t * h * 0.8) / h ** 1.3
      pcm[start + i] += 0.16 * env * s
    }
  }
  return writeWav(file, pcm, rate)
}

function writeWav(file, pcm, rate) {
  const total = pcm.length
  const buf = Buffer.alloc(44 + total * 2)
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + total * 2, 4); buf.write('WAVEfmt ', 8)
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22)
  buf.writeUInt32LE(rate, 24); buf.writeUInt32LE(rate * 2, 28); buf.writeUInt16LE(2, 32)
  buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(total * 2, 40)
  for (let i = 0; i < total; i++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, pcm[i])) * 32767), 44 + i * 2)
  fs.writeFileSync(file, buf)
  return total / rate
}


// A slurred, monophonic line in the flute's range: [start beat, beats, MIDI pitch].
const FLUTE = [
  [0, 1, 74], [1, 1, 76], [2, 1, 78], [3, 1, 79],
  [4, 2, 81], [6, 1, 79], [7, 1, 78],
  [8, 0.5, 76], [8.5, 0.5, 78], [9, 0.5, 79], [9.5, 0.5, 81], [10, 2, 86],
  [12, 1, 83], [13, 1, 81], [14, 2, 74],
]

/** Flute-like tones: soft attack, sustained, few harmonics, vibrato, a little breath; no gap between notes. */
function synthFlute(file, piece = FLUTE, bpm = BPM) {
  const beat = 60 / bpm
  const rate = 44100
  const lead = 0.5
  const total = Math.ceil((lead + 16 * beat + 1.5) * rate)
  const pcm = new Float32Array(total)
  let seed = 7
  const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1
  for (const [b, beats, midi] of piece) {
    const f = 440 * 2 ** ((midi - 69) / 12)
    const start = Math.round((lead + b * beat) * rate)
    const len = Math.round(beats * beat * rate)
    let phase = 0
    for (let i = 0; i < len + 0.04 * rate && start + i < total; i++) {
      const t = i / rate
      const vib = 1 + 0.004 * Math.min(1, t / 0.3) * Math.sin(2 * Math.PI * 5.2 * t)
      phase += (2 * Math.PI * f * vib) / rate
      const env = Math.min(1, t / 0.04) * (i > len ? Math.max(0, 1 - (i - len) / (0.04 * rate)) : 1)
      const s = Math.sin(phase) + 0.45 * Math.sin(2 * phase) + 0.18 * Math.sin(3 * phase) + 0.06 * Math.sin(4 * phase)
      pcm[start + i] += 0.2 * env * (s + 0.03 * noise())
    }
  }
  return writeWav(file, pcm, rate)
}

module.exports = { BPM, BEAT, PIECE, FLUTE, synthWav, synthFlute }

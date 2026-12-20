declare module '@spotify/basic-pitch/esm/toMidi.js' {
  export interface NoteEvent {
    startFrame: number
    durationFrames: number
    pitchMidi: number
    amplitude: number
  }
  export function outputToNotesPoly(
    frames: number[][],
    onsets: number[][],
    onsetThresh?: number,
    frameThresh?: number,
    minNoteLen?: number,
    inferOnsets?: boolean,
    maxFreq?: number | null,
    minFreq?: number | null,
    melodiaTrick?: boolean,
    energyTolerance?: number,
  ): NoteEvent[]
}

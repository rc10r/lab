# Pianoscribe — specification

How the page meets [`prd.md`](prd.md). Source file names are relative to `src/`.

## Shape

A static, single-file web app. Vite builds `index.html` + `src/main.ts` and
`vite-plugin-singlefile` inlines every script, style and the model into
`dist/index.html`. There is no backend and no network request at run time.

```
audio ──capture.ts──▶ 22 050 Hz mono ──transcriber.ts──▶ notes (s, MIDI pitch, amp)
                                                              │
                              takes.ts (align + vote) ◀───────┤ one list per take
                                                              ▼
                                   notation.ts ──▶ ABC + events ──abcjs──▶ SVG
                                                              │
                         piano.ts (Play) ◀────────────────────┤
                         follow.ts (Practice) ◀── LiveDetector┘
```

## Audio in — `capture.ts`

- Microphone: `getUserMedia` with echo cancellation, noise suppression and
  automatic gain **off** (they mangle music).
- System / tab audio: `getDisplayMedia({ audio: true })`; the video track is
  dropped. Chromium only: Firefox and Safari offer the share but never its
  sound, so there (no `suppressLocalAudioPlayback` constraint) the option is
  disabled rather than asking for a permission that cannot help. The browser shows its picker on every call, so the
  share is kept after Stop and reused by the next Listen, until the source is
  changed, the sheet is cleared or the share is ended from the browser.
- The model is preloaded shortly after the page opens. A share is asked for
  straight from the click, before waiting for the model: the browser only
  offers one while the click is recent. The microphone is opened after it.
- File: `decodeAudioData`, mixed to mono.
- Everything is brought to 22 050 Hz mono, the model's rate: the `AudioContext`
  is created at that rate, with a linear resampler when the browser refuses.
- Samples leave the audio thread through an `AudioWorklet` loaded from a blob
  URL; where that is refused (pages opened from `file://`) a
  `ScriptProcessorNode` does the same job.

## Notes — `transcriber.ts`

The detector is Spotify's Basic Pitch graph model on TensorFlow.js (WebGL),
with weights embedded as base64 and loaded with `tf.io.fromMemory`. One warm-up
inference runs at load so shader compilation is not paid during the music.

- **Windows.** 43 844 samples (≈2 s) in, 172 frames out (hop 256 samples,
  ≈11.6 ms). Consecutive windows overlap by 30 frames; 15 are trimmed from each
  side. The `Transcriber` feeds windows as audio arrives, so a sheet can be
  drawn while listening. The last, partial window is slid back over audio
  already heard rather than zero-padded, which would split held notes.
- **Decoding.** The library's `outputToNotesPoly`, minimum note 5 frames, no
  "melodia trick". Thresholds come from the sensitivity slider `s` in 0..1:
  onset `0.8 − 0.55·s`, frame `0.4 − 0.2·s`.
- **Clean-up, piano.** `dropOvertones` removes a note sitting on the 2nd–6th
  harmonic of a simultaneous (±60 ms) note at least a third louder;
  `mergeRetriggers` joins a note to the same pitch it continues when the
  "re-strike" coincides with a struck overtone. Onsets are not inferred from
  energy jumps, for the same reason.
- **Clean-up, flute.** Onsets *are* inferred (a slur has no attack); notes
  outside MIDI 59–98 (B3–D7) are dropped; `dropOvertones`; then `monophonic`:
  of notes starting within 60 ms the louder stays, a note ends where the next
  begins, and a blip under half the loudness wholly inside a longer note is
  dropped.
- **Live detection** (`LiveDetector`, for Practice). An 8 s ring buffer; each
  pass analyses the latest window ending at most 147 frames after the previous
  one, so a slow machine falls behind instead of skipping audio. Notes within
  8 frames of the trailing edge wait for the next pass; a pitch reported in the
  last 0.15 s is not reported again.

## Score — `notation.ts`

Pure functions from notes to a `Sheet`: ABC text plus the list of written
events and, per staff, which event each drawn symbol belongs to.

1. **Tempo** (`estimateTempo`): the beat period, 50–180 bpm, for which the
   intervals between nearby onsets best fit whole, half and quarter beats, with
   a log-normal preference around 105 bpm to settle half/double ambiguity.
2. **Key** (`detectKey`): the major scale covering the most sounding time.
3. **Quantisation**: onsets within 40 ms are one event; each event is placed on
   the sixteenth (or eighth) grid relative to the previous one, and the grid's
   phase and period follow the player within ±15 %.
4. **Staves**: piano — two, split at a fixed pitch; flute — one treble staff.
   Each staff is one rhythmic line: a chord lasts until the next, at most.
5. **Bars**: durations are split into writable values with ties, respecting the
   beat and, in 4/4, the middle of the bar; rests fill gaps; accidentals are
   tracked per bar against the key signature.

abcjs engraves the ABC. After drawing, `main.ts` walks abcjs's note and rest
elements per staff in written order and pairs them with `Sheet.symbols`, which
is how Play and Practice colour a specific note.

## Play — `piano.ts`

Web Audio, no samples. Events are scheduled one second ahead on a 40 ms timer;
the same timer lights the events sounding now.

- **Piano voice**: two oscillators ±2.5 cents apart with a struck-string
  harmonic series (fewer overtones as pitch rises), a low-pass that closes as
  the note rings, a two-stage decay longer in the bass, a compressor.
- **Flute voice**: one oscillator with six weak harmonics, a 50 ms attack, a
  held level, vibrato (5.2 Hz, ±9 cents) fading in after 150 ms.

## Practice — `follow.ts`

The score becomes *steps*: everything written to start at the same instant,
both hands. The `Follower` waits at a step until its pitches are heard.

- A heard pitch matching the current step, or one of the next two (so an
  unheard step cannot stall the page), marks that note right; steps passed over
  are marked missed.
- Anything else is a wrong key — unless it is explained as an overtone of an
  expected note, or a note just played still ringing.
- Verdicts are per written event: `ok` (green), `miss` (red); the current step
  is blue.

## Takes — `takes.ts`

Each take keeps its own `Transcriber`; the sheet is `mergeTakes` of all of them.

1. **Moments.** Each take is reduced to its onset clusters (40 ms).
2. **Alignment.** Needleman–Wunsch between the first take's moments and the new
   one's; the match score is `2·J − 0.9` with `J` the Jaccard similarity of the
   two pitch sets, gap −0.4. A take is rejected when fewer than half of the
   first take's moments find a partner.
3. **Clock.** Matched moments are anchors of a piecewise-linear map from the
   take's time to the first take's, so tempo may differ and drift.
4. **Vote.** Notes of one pitch within 0.1 s, from different takes, are one
   candidate. It is kept when it appears in both takes (two takes) or in more
   than half (three or more), at the median start and duration.

Consequences worth knowing: two takes can remove a note but cannot choose
between two different ones; and an error the detector makes identically in
most takes survives the vote.

## Embedded mode

When the page is inside a frame, or the permissions policy denies the
microphone, it hides the source selector, Listen, Add a take, the level meter,
Practice and Print, and explains why.

## Verification

All of this was run in headless Chromium on a machine without a GPU, against
synthetic tones (`scripts/piece.cjs`).

| Claim | Check | Status (2026-12-17) |
|---|---|---|
| Notation: tempo, key, bars, ties, staves | `bun test src` | passes |
| Follower verdicts; take alignment and voting | `bun test src` | passes |
| File → sheet: all notes, tempo 100, 4 bars | `scripts/smoke.cjs` | passes |
| Microphone path writes while listening | `scripts/smoke.cjs` (fake microphone) | passes; the fake device drops buffers, so extra notes are tolerated there |
| Play lights notes and clears them | `scripts/practice.cjs` | passes |
| Practice: perfect run, and a run with three slips | `scripts/practice.cjs` | passes |
| Flute: slurred line in order, one staff | `scripts/extras.cjs` | passes |
| Two and three takes; unrelated take rejected | `scripts/extras.cjs` | passes |
| Embedded mode hides what cannot work | sandboxed-iframe script | passes |
| **A real piano through a real microphone** | — | **not tested** |
| **A real flute** (breath noise, overblown octaves) | — | **not tested** |
| System audio capture | — | not tested (no screen share in headless) |
| Firefox, Safari | — | not tested |
| How the synthesiser sounds | levels measured, no clipping | not judged by ear |
| Speed with a GPU | — | not measured; without one a window takes ≈1.7 s per 1.6 s of audio |

## Limits

- One rhythmic line per staff: no independent voices, pedal, dynamics,
  triplets, pickup bars.
- Hands are split by pitch, not by who played what.
- Tempo is estimated once and then followed; heavy rubato gives odd rhythms.
  Half or double tempo is the usual miss — set it by hand.
- Practice does not judge rhythm, and a wrong key an octave or a twelfth above
  an expected note may be excused as an overtone.
- Each take holds its model output in memory (about 7 MB per minute).

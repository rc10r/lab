# Pianoscribe

Listens to a piano or a flute and writes the sheet music, then helps you learn
the piece. One HTML file, everything in the browser: no server, no account, and
no audio leaves the machine.

- **Listen** — microphone, system / tab audio, or an audio file. The score is
  written as you play, about two seconds behind.
- **Play** — the score on a built-in synthesiser, each note lit while it sounds.
- **Practice** — plays nothing; it listens and follows you through the score.
  The next notes are blue, played ones turn green, skipped ones red. It waits
  for you, so it judges pitches and order, not timing.
- **Add a take** — play the piece again. The sheet keeps the notes your takes
  agree on, so a slip or a misheard note in one take is voted out.
- **Instrument** — Piano (grand staff) or Flute (one treble staff, one note at
  a time).
- **Print** — the browser's print dialog, score only.

What it is for and what it must do: [`docs/prd.md`](docs/prd.md).
How it does it, and what has and has not been verified: [`docs/specs.md`](docs/specs.md).

## Use it

Open `dist/index.html` in a browser — from disk, or from any static host. That
single file is the whole app, model included (2.8 MB).

- A microphone needs the page opened from disk, `localhost` or HTTPS.
- **System audio** exists only in Chromium browsers (Chrome, Edge), as part of
  a screen share: choose *System / tab audio*, pick a tab — or, on Windows and
  ChromeOS, the whole screen — and tick **Share audio**. macOS shares a tab's
  audio only; Firefox (and its derivatives, such as Zen) and Safari offer none,
  so the option is disabled there.
- Embedded in another page (a Claude artifact, a sandboxed frame) the browser
  refuses the microphone, screen capture and printing, so those controls are
  hidden and only *Open audio file* and *Play* remain.

## Develop

```sh
bun install
bun run dev            # http://localhost:5173
bun run build          # dist/index.html, self-contained
```

## Checks

```sh
bun run typecheck
bun test src                    # notation, practice follower, take merging
bun run build
node scripts/smoke.cjs          # listening (fake microphone) and files
node scripts/practice.cjs       # Play highlighting, Practice verdicts
node scripts/extras.cjs         # flute, second and third takes
```

The scripts drive the built file in headless Chromium (Playwright) with
synthetic tones from `scripts/piece.cjs`. They check the plumbing and the
notation. **Accuracy on a real piano or flute has not been measured** — see
the verification table in the specs.

## Layout

| Path | What |
|---|---|
| `index.html`, `src/style.css` | the page |
| `src/main.ts` | controls, drawing (abcjs), playback, practice, takes |
| `src/capture.ts` | audio in: microphone, screen-share audio, files |
| `src/transcriber.ts` | audio to notes (Basic Pitch on TensorFlow.js), per-instrument clean-up, live detector |
| `src/notation.ts` | notes to a score in ABC notation |
| `src/follow.ts` | practice follower |
| `src/takes.ts` | aligning and merging several takes |
| `src/piano.ts` | playback synthesiser (piano and flute voices) |
| `src/weights.ts` | the model's weights as base64 (generated from `@spotify/basic-pitch/model`) |
| `scripts/` | end-to-end checks |

## Credits

Note detection is Spotify's [Basic Pitch](https://github.com/spotify/basic-pitch-ts)
(Apache-2.0); engraving is [abcjs](https://www.abcjs.net) (MIT); inference runs
on [TensorFlow.js](https://www.tensorflow.org/js) (Apache-2.0).

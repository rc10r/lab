# hush

Silent dictation for a Mac laptop. Hold a key, mouth a sentence at the camera
without making a sound, release: the sentence is typed wherever the cursor is.

## Status: runs, does not yet read silent mouthing

First run on a Mac (M1 Pro, built-in camera, Ollama `gemma3:4b` correcting) on
2026-11-21. Every `hush doctor` stage passed, and `hush bench` gave:

| How the ten sentences were said | Word error rate as read | After correction |
|---|---|---|
| Aloud, normal volume | 49% | 46% |
| Silently mouthed | 104% | 101% |

One speaker, one sitting, ten sentences each. So the pipeline works and the
model reads voiced speech badly-but-really; silent mouthing, the whole point,
is at chance. Typing at the cursor and the Claude backend have still not been
run.

`hush record` and `hush replay` (below) were added on 2026-11-22. Replay has
been run against the real model on a synthetic take; `record` has not yet been
run with a camera.

## Use

```sh
brew install uv          # once
cd hush
uv run hush setup        # once: downloads the model to ~/.hush (1.2 GB)
uv run hush doctor       # checks imports, model, camera, correction backend
uv run hush bench        # mouth ten known sentences, get a word error rate
uv run hush run          # hold right ⌥, mouth a sentence, release
```

macOS will ask for three permissions for the terminal app you run it from, all
under System Settings → Privacy & Security: **Camera**, **Input Monitoring** (to
see the hotkey) and **Accessibility** (to type). Restart the terminal after
granting them.

Useful flags for `run`: `--preview` (camera window with a dot — grey: no face,
green: face found, red: recording), `--dry-run` (print, do not type),
`--mode toggle`, `--key f13`, `--enter` (press Return after each sentence, for
sending a prompt hands-free), `--beam 10` (faster, less accurate), `--speed 1.5`
(play the clip to the model faster, for mouthing that is slower than speech).

`uv run hush file clip.mp4` reads the lips in a video file, which separates "the
model works" from "the camera loop works" when something is off.

Put names and jargon you use, one per line, in `~/.hush/vocabulary.txt`; the
correction step prefers them over lookalikes.

### Recording takes, and replaying them

`bench` needs you at the camera every time, so two runs are never the same
input. `record` saves what you mouth once, and `replay` reads it back as often
as needed, with any settings, without you:

```sh
uv run hush record --takes 3     # each phrase three times, in rounds
uv run hush replay               # word error rate over the saved silent takes
uv run hush replay --speed 1.5   # the same takes, played faster
```

Phrases come from `--phrases FILE`, else `~/.hush/phrases.txt` (one per line),
else the ten bench sentences. `--aloud` labels the takes as spoken rather than
silent; `replay --style aloud` reads those. A take that is under 1 s, has no
face in most frames or cannot be cropped is not saved, and the phrase is asked
again.

What is saved is the 25 fps, 96×96 grey mouth crop the model reads (one `.npz`
per take) plus a line in `manifest.jsonl` with the phrase, the style, the date
and the camera's frame size, under `~/.hush/recordings/`. That is video of your
mouth: it stays on the laptop and out of the repository. To drop a bad take,
delete its line from the manifest.

## How it works

```
camera ──► face keypoints ──► clip (while the key is held) ──► 25 fps resample
       ──► mouth crop 96×96 ──► Auto-AVSR model + beam search ──► 5 best candidates
       ──► language model picks the sentence ──► typed at the cursor
```

1. **Capture** (`app.py`). The camera stays open; frames are kept only while the
   hotkey is active. MediaPipe finds four face keypoints per frame as they
   arrive, which is what lets the preview say "no face" before you start. Clips
   under 1 s are dropped and clips are cut at 15 s.
2. **Read** (`vsr.py`). The model is
   [Auto-AVSR](https://github.com/mpc001/auto_avsr)'s video-only checkpoint,
   trained on LRS3 (TED talks), run through the inference code vendored in
   [Chaplin](https://github.com/amanvirparhar/chaplin). `hush setup` fetches
   both at pinned hashes (`assets.py`). The camera's ~30 fps is resampled to the
   25 fps the model was trained on.
3. **Correct** (`correct.py`). Lip reading cannot tell "pat" from "bat" from
   "mat", so the best candidate alone is wrong often. A language model gets the
   five best candidates, the frontmost app's name and your vocabulary, and
   returns one sentence. Backends, picked automatically in this order: Claude
   (when `ANTHROPIC_API_KEY` is set), a local [Ollama](https://ollama.com)
   (`gemma3:4b` unless `--correct-model` says otherwise), or none (the best
   candidate, lower-cased and capitalised).
4. **Type**. `pynput` types the sentence and a trailing space.

**Privacy.** Frames stay in memory and never leave the laptop. With the Claude
backend the candidate *text* is sent to Anthropic; with Ollama or `--correct
none` nothing leaves the machine.

## What to expect

- **English only.** The checkpoint is English and no other language is wired in.
- **Accuracy: see Status.** The model's published figure is 19.1% word error
  rate on LRS3's test set — people speaking aloud, on a stage, well lit. Re-run
  `hush bench` after any change; that number decides whether this is usable.
- **Full sentences read better than single words.** Both the model and the
  correction lean on context, so "open the terminal and run the tests" has a
  better chance than "terminal".
- **Speed is unmeasured.** Each sentence is one beam search on the CPU plus one
  language-model call; the terminal prints both times.

## Licences

The inference code is Apache-2.0 (Auto-AVSR) inside an MIT repository (Chaplin).
The **weights** were trained on LRS3 and are published for non-commercial
research use, which covers personal use and nothing else.

## Tests

```sh
python3 -m unittest discover -s tests -t .
```

Standard library only: they need none of the dependencies.

# hush — notes for an agent picking this up

Silent dictation for a Mac laptop: hold a key, mouth a sentence at the camera,
release, and the sentence is typed at the cursor. `README.md` has the design,
the usage and the measured results; read its "Status" and "How it works" first.
This file is what the README does not say: where the work stands and what to do
next.

## Where the work stands (2026-11-21)

Everything up to now was written on a Linux server with no camera and no way to
install the dependencies, so the code was developed blind and tested only
through fakes. The owner then ran it on this Mac (M1 Pro) and pasted results:

- `hush doctor`: every stage passes.
- `hush bench`, sentences spoken **aloud**: 49% word error rate as read, 46%
  after correction.
- `hush bench`, sentences **silently mouthed**: 104% / 101%, i.e. unrelated
  output.

So the pipeline runs and the pretrained model cannot read this person's silent
mouthing, which is the whole purpose. Aloud is also far from the model's
published 19.1%.

**Never run:** `hush run` typing at the cursor (needs Accessibility
permission), the Claude correction backend, `hush file`, `--preview`'s window
as far as anyone reported, and the `--speed` option.

**2026-11-22:** `hush record` and `hush replay` were added (next step 2 below).
Replay was run against the real weights on a synthetic take of random noise,
which proves the stored format, the encoder and the beam search line up; it
read nonsense, as it should. `record` has not been run with a camera. The
Claude Code app's own shell has no Camera permission (`hush doctor` fails only
at the camera stage there), so an agent cannot record; the owner records in
their own terminal.

## You can now do what the previous sessions could not

You are on the machine with the camera and the installed dependencies. Use
that: run things instead of reasoning about them.

```sh
uv run hush doctor                      # sanity check, ~10 s
uv run python -m unittest discover -s tests -t .   # stdlib-only tests, no camera
uv run hush file some-clip.mp4          # the model on a video file, no hotkey needed
```

`hush bench` and `hush run` need the owner at the keyboard and camera: a
hotkey press and a face. You cannot drive them alone. For anything you want to
measure yourself, have the owner `hush record` once, then `hush replay` as
often as you like: it reads the saved takes with any `--speed`, `--beam` or
`--correct` and prints the word error rate, and needs nobody. Point
`HUSH_HOME` at a scratch folder holding symlinks to `~/.hush/upstream` and
`~/.hush/models` to experiment without touching the owner's recordings.

The terminal the owner runs hush from needs Camera, Input Monitoring and (for
typing) Accessibility permission. A hotkey that does nothing is almost always
Input Monitoring.

## Next steps, in order

1. **Read the `--speed` result if the owner has it.** They were asked to run
   `uv run hush bench --preview --speed 1.5` while mouthing silently (and 1.3,
   1.8, and one run with exaggerated lip movement). Silent mouthing is usually
   slower than speech and the model only knows speech tempo. If the error rate
   drops well below 100%, tempo is part of the gap and the default should
   change; if not, only training on the owner will help. Ask for the numbers
   and add them to the README's Status table.

2. **Recorder: built, waiting on the owner.** Ask them to run
   `uv run hush record` (the ten bench sentences, silently, once), then run
   `hush replay --correct none` yourself at `--speed` 1, 1.3, 1.5 and 1.8: the
   tempo question from step 1, answered from one sitting instead of four.
   Check the `camera` field of the first manifest line: it is the real frame
   size, which settles the 640x480-vs-1080p question below. Each take is a
   `.npz` of the (T, 96, 96) uint8 crop at 25 fps, cropped at speed 1; replay
   speeds it up by dropping frames, which is close to but not identical to a
   live `--speed` run (upstream smooths landmarks across frames before
   cropping).

3. **Build a fixed-phrase recogniser** on those recordings, as the cheap test
   of whether the owner's silent mouthing carries enough signal at all. The
   proposal, untested: keep the pretrained model frozen, take the encoder
   output for each clip (`Recognizer.encode(mouth)`, one 768-wide
   vector per frame), pool it over time, and train a small classifier over the
   phrase list, with a "none of these" rejection so stray clips type nothing.
   Hold out some recordings of each phrase and report accuracy on those. This
   trains on the laptop in minutes. If it cannot separate 30 phrases, free
   dictation by fine-tuning will not work either, and that is worth knowing
   before the expensive step.

4. **Only then, fine-tune for free dictation.** Adapting the full model to the
   owner's silent mouthing needs an hour or more of recordings and probably a
   rented GPU. The training code is not in the pinned inference checkout; it is
   in <https://github.com/mpc001/auto_avsr>. Do not start this without the
   owner agreeing to the recording time and the GPU cost.

## Open questions for the owner

- **The phrase list.** Which 30–50 instructions do they most want to give
  silently? They were asked and have not answered; an offer to draft a list
  aimed at driving a coding agent is on the table.
- **English.** The model is English-only and the owner is a French speaker
  speaking English, which may be part of the 49% aloud. Nobody has checked.

## Things that will bite you

- **The dependency pins are deliberate.** `mediapipe==0.10.21` is the last
  line with the `mp.solutions` face detector this code uses, and it drags
  `numpy<2` and an older OpenCV with it. Do not bump them in passing.
- **The model code is not in this repo.** `hush setup` fetches a pinned commit
  of Chaplin (which vendors the Auto-AVSR inference code) and the weights into
  `~/.hush`, SHA-256 checked. `hush/vsr.py` imports from there and installs a
  small `distutils` stand-in first, because that code predates Python 3.12.
- **Frame size.** `hush doctor` reported the camera at 1920x1080. The live
  loop asks for 640x480; nobody has confirmed the camera honours that. Every
  live command now prints `camera: WxH` on its first frame, and `record`
  writes it into the manifest. If it
  does not, a 15 s clip holds close to 1 GB of frames. Check `clip.frames[0]
  .shape` once.
- **The bench is ten sentences from one sitting.** A few points of difference
  between two runs is noise. Compare runs taken in one sitting, and look for
  large moves.
- **The weights are licensed for non-commercial research use.** Personal use
  is fine; anything else is not.

## Working here

- The owner owns the product, not the implementation. Report what changed for
  them, what was measured, and what needs their decision; keep mechanism in
  commits and comments.
- Write down numbers only from a run you just made or one the owner pasted,
  and say which. The README's Status table is the home for measured results.
- Tests are standard library only and must stay runnable without the camera
  or the model. When you add logic, keep the model, camera and keyboard behind
  the same seams `tests/test_loop.py` already fakes.
- Commit to `main` and push; there is no CI and no deployment. This repo is
  private and belongs on the laptop: nothing here should be installed on, or
  refer to, the owner's VPS.

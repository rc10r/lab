"""The live loop: a hotkey marks a clip, a worker reads it, the text is typed.

The main thread owns the camera (and the preview window, which macOS only
allows there). Clips go through a queue to one worker, so sentences are typed
in the order they were mouthed even when one takes longer to read.
"""

from __future__ import annotations

import queue
import threading
import time

from hush.correct import Corrector
from hush.frames import Clip
from hush.text import word_errors
from hush.vsr import ClipError, FaceTracker, MouthCropper, Recognizer

MIN_SECONDS = 1.0
# LRS3 utterances, which the model was trained on, are mostly shorter than this.
MAX_SECONDS = 15.0

BENCH_SENTENCES = [
    "Open the terminal and run the tests",
    "Show me the last five commits",
    "What changed in this file since yesterday",
    "Create a new branch for this fix",
    "Search the project for that function",
    "Explain what this error message means",
    "Write a short summary of the meeting",
    "Send it to me when you are done",
    "Please make the title a little bigger",
    "I think we should try a different approach",
]


def frontmost_app() -> str | None:
    try:
        from AppKit import NSWorkspace

        return str(NSWorkspace.sharedWorkspace().frontmostApplication().localizedName())
    except Exception:
        return None


class Hotkey:
    """`active` is True while the user wants to be recorded."""

    def __init__(self, key_name: str, mode: str):
        from pynput import keyboard

        self._key = getattr(keyboard.Key, key_name, None) or keyboard.KeyCode.from_char(key_name)
        self._mode = mode
        self._down = False
        self.active = False
        self._listener = keyboard.Listener(on_press=self._press, on_release=self._release)

    def start(self) -> None:
        self._listener.start()

    def stop(self) -> None:
        self._listener.stop()

    def _press(self, key) -> None:
        if key != self._key or self._down:  # a held key repeats its press event
            return
        self._down = True
        self.active = True if self._mode == "hold" else not self.active

    def _release(self, key) -> None:
        if key != self._key:
            return
        self._down = False
        if self._mode == "hold":
            self.active = False


class Reader:
    """A clip in, the sentence out, with the working shown on the terminal."""

    def __init__(self, args, vocabulary: list[str]):
        print("loading the lip-reading model…", flush=True)
        self.recognizer = Recognizer(device=args.device, beam_size=args.beam)
        self.corrector = Corrector(args.correct, args.correct_model, vocabulary)
        self.speed = args.speed
        print(f"correction: {self.corrector.backend}" + (f" ({self.corrector.model})" if self.corrector.model else ""))

    def read(self, clip: Clip) -> tuple[str, str] | None:
        """(raw best hypothesis, corrected sentence), or None when there is nothing to type."""
        if clip.duration < MIN_SECONDS:
            print(f"  too short ({clip.duration:.1f}s); ignored")
            return None
        started = time.monotonic()
        try:
            hypotheses = self.recognizer.transcribe(clip.resampled(speed=self.speed))
        except ClipError as error:
            print(f"  {error}; nothing typed")
            return None
        if not hypotheses:
            print("  nothing recognised")
            return None
        read_at = time.monotonic()
        text = self.corrector.correct(hypotheses, clip.app)
        print(f"  read  ({read_at - started:.1f}s): {hypotheses[0]}")
        print(f"  typed ({time.monotonic() - read_at:.1f}s): {text}")
        return hypotheses[0], text


def frame_size(frame) -> str | None:
    shape = getattr(frame, "shape", None)
    return f"{shape[1]}x{shape[0]}" if shape else None


def capture(args, handle, stop: threading.Event) -> None:
    """Run the camera until `stop` is set, passing each finished clip to `handle` on a worker."""
    import cv2

    camera = cv2.VideoCapture(args.camera)
    if not camera.isOpened():
        raise SystemExit(
            "hush: cannot open the camera. Allow your terminal under System Settings → "
            "Privacy & Security → Camera, then start it again."
        )
    camera.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
    camera.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)

    tracker = FaceTracker()
    hotkey = Hotkey(args.key, args.mode)
    hotkey.start()

    clips: queue.Queue[Clip | None] = queue.Queue()

    def work() -> None:
        while (clip := clips.get()) is not None:
            try:
                handle(clip)
            except Exception as error:  # one bad clip must not end the session
                print(f"  failed: {type(error).__name__}: {error}")

    worker = threading.Thread(target=work, daemon=True)
    worker.start()

    verb = "hold" if args.mode == "hold" else "press"
    print(f"ready: {verb} {args.key} and mouth a sentence. Ctrl-C quits.", flush=True)

    clip: Clip | None = None
    wait_for_release = False
    sized = False
    try:
        while not stop.is_set():
            ok, bgr = camera.read()
            if not ok:
                time.sleep(0.01)
                continue
            if not sized and hasattr(bgr, "shape"):
                print(f"camera: {frame_size(bgr)}", flush=True)
                sized = True
            now = time.monotonic()
            wanted = hotkey.active
            if not wanted:
                wait_for_release = False
            face = None
            if (wanted and not wait_for_release) or clip is not None or args.preview:
                face = tracker.landmarks(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))

            if clip is None and wanted and not wait_for_release:
                clip = Clip(app=frontmost_app())
                print("● recording", flush=True)
            if clip is not None:
                clip.add(now, cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY), face)
                too_long = clip.duration >= MAX_SECONDS
                if not wanted or too_long:
                    note = f", cut at {MAX_SECONDS:.0f}s" if too_long else ""
                    print(f"○ {clip.duration:.1f}s, face in {clip.face_ratio:.0%} of frames{note}", flush=True)
                    clips.put(clip)
                    clip = None
                    wait_for_release = too_long
                    if too_long and args.mode == "toggle":
                        hotkey.active = False

            if args.preview:
                view = cv2.flip(bgr, 1)
                colour = (0, 0, 255) if clip is not None else (0, 200, 0) if face is not None else (128, 128, 128)
                cv2.circle(view, (24, 24), 10, colour, -1)
                cv2.imshow("hush", view)
                if cv2.waitKey(1) & 0xFF == ord("q"):
                    break
    except KeyboardInterrupt:
        pass
    finally:
        hotkey.stop()
        camera.release()
        clips.put(None)
        worker.join(timeout=60)
        if args.preview:
            cv2.destroyAllWindows()


def run(args, vocabulary: list[str]) -> None:
    from pynput import keyboard

    reader = Reader(args, vocabulary)
    typist = keyboard.Controller()

    def handle(clip: Clip) -> None:
        result = reader.read(clip)
        if result and not args.dry_run:
            typist.type(result[1] + " ")
            if args.enter:
                typist.tap(keyboard.Key.enter)

    capture(args, handle, threading.Event())


def bench(args, vocabulary: list[str]) -> None:
    """Mouth known sentences and report word error rate: the real accuracy on this face and camera."""
    reader = Reader(args, vocabulary)
    stop = threading.Event()
    todo = iter(BENCH_SENTENCES[: args.sentences])
    state = {"sentence": next(todo), "raw": [0, 0], "typed": [0, 0], "done": 0}

    def prompt() -> None:
        print(f"\nMouth this: “{state['sentence']}”", flush=True)

    def handle(clip: Clip) -> None:
        if stop.is_set():  # a clip recorded after the last sentence was answered
            return
        result = reader.read(clip)
        if result is None:
            prompt()
            return
        for name, text in zip(("raw", "typed"), result):
            errors, length = word_errors(state["sentence"], text)
            state[name][0] += errors
            state[name][1] += length
        state["done"] += 1
        try:
            state["sentence"] = next(todo)
            prompt()
        except StopIteration:
            stop.set()

    prompt()
    capture(args, handle, stop)
    if state["done"]:
        raw, typed = (100 * errors / length for errors, length in (state["raw"], state["typed"]))
        print(f"\n{state['done']} sentences. Word error rate: {raw:.0f}% as read, {typed:.0f}% after correction.")


def record(args, vocabulary: list[str]) -> None:
    """Mouth known phrases and save each take, so they can be replayed and trained on without the camera.

    Takes are cropped at normal speed whatever `--speed` says; replay applies
    the speed-up, so one recording serves every speed.
    """
    from hush import recordings

    phrases = recordings.load_phrases(args.phrases, BENCH_SENTENCES)
    todo = phrases * args.takes  # in rounds, so no phrase is mouthed twice in a row
    style = "aloud" if args.aloud else "silent"
    crop = MouthCropper()
    stop = threading.Event()
    state = {"next": 0, "saved": 0}

    def prompt() -> None:
        verb = "Say" if args.aloud else "Mouth"
        print(f"\n[{state['next'] + 1}/{len(todo)}] {verb} this: “{todo[state['next']]}”", flush=True)

    def handle(clip: Clip) -> None:
        if stop.is_set():
            return
        if clip.duration < MIN_SECONDS:
            print(f"  too short ({clip.duration:.1f}s); not saved")
            prompt()
            return
        try:
            mouth = crop(clip.resampled())
        except ClipError as error:
            print(f"  {error}; not saved")
            prompt()
            return
        entry = recordings.add(mouth, text=todo[state["next"]], style=style, camera=frame_size(clip.frames[0]),
                               duration=clip.duration, face_ratio=clip.face_ratio)
        state["saved"] += 1
        print(f"  saved ({entry['frames']} frames)")
        state["next"] += 1
        if state["next"] == len(todo):
            stop.set()
        else:
            prompt()

    print(f"recording {len(phrases)} phrases × {args.takes}, {style}, into {recordings.directory()}")
    prompt()
    capture(args, handle, stop)
    print(f"\n{state['saved']} takes saved. `hush replay` reads them back.")


def replay(args, vocabulary: list[str]) -> None:
    """Read saved takes and report word error rate: `bench` without the camera, repeatable."""
    from hush import recordings

    takes = recordings.entries(args.style, args.since)
    if not takes:
        raise SystemExit(f"hush: no {args.style} recordings in {recordings.directory()}; make some with `hush record`")
    reader = Reader(args, vocabulary)
    totals = {"raw": [0, 0], "typed": [0, 0]}
    for number, entry in enumerate(takes, 1):
        started = time.monotonic()
        hypotheses = reader.recognizer.transcribe_mouth(recordings.load_mouth(entry, args.speed))
        read_at = time.monotonic()
        raw = hypotheses[0] if hypotheses else ""
        typed = reader.corrector.correct(hypotheses) if hypotheses else ""
        print(f"\n[{number}/{len(takes)}] {entry['text']}  ({entry['date']})")
        print(f"  read  ({read_at - started:.1f}s): {raw}")
        print(f"  typed ({time.monotonic() - read_at:.1f}s): {typed}")
        for name, text in (("raw", raw), ("typed", typed)):
            errors, length = word_errors(entry["text"], text)
            totals[name][0] += errors
            totals[name][1] += length
    raw, typed = (100 * errors / length for errors, length in totals.values())
    print(f"\n{len(takes)} {args.style} takes at speed {args.speed:g}. "
          f"Word error rate: {raw:.0f}% as read, {typed:.0f}% after correction.")

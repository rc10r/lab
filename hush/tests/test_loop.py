"""The capture loop and both commands that use it, against a fake camera, keyboard and model."""

import contextlib
import io
import json
import sys
import tempfile
import types
from pathlib import Path
import unittest
from unittest import mock

FRAME_SECONDS = 1 / 30


class FakeClock:
    def __init__(self):
        self.now = 0.0

    def monotonic(self):
        return self.now


def install_fakes(clock, script):
    """`script(frame_number, hotkey)` is called before each frame; returning False ends the camera."""
    cv2 = types.ModuleType("cv2")
    cv2.CAP_PROP_FRAME_WIDTH, cv2.CAP_PROP_FRAME_HEIGHT = 3, 4
    cv2.COLOR_BGR2RGB, cv2.COLOR_BGR2GRAY = 4, 6
    cv2.cvtColor = lambda frame, code: (frame, code)

    keyboard = types.ModuleType("pynput.keyboard")
    keyboard.Key = types.SimpleNamespace(alt_r="alt_r", enter="enter")
    keyboard.KeyCode = types.SimpleNamespace(from_char=lambda c: c)
    typed = []

    class Listener:
        current = None

        def __init__(self, on_press, on_release):
            self.on_press, self.on_release = on_press, on_release
            Listener.current = self

        def start(self):
            pass

        def stop(self):
            pass

    class Controller:
        def type(self, text):
            typed.append(text)

        def tap(self, key):
            typed.append(key)

    keyboard.Listener, keyboard.Controller = Listener, Controller

    class VideoCapture:
        def __init__(self, index):
            self.n = 0

        def isOpened(self):
            return True

        def set(self, *a):
            pass

        def release(self):
            pass

        def read(self):
            clock.now += FRAME_SECONDS
            self.n += 1
            if script(self.n, Listener.current) is False:
                raise KeyboardInterrupt
            return True, f"frame{self.n}"

    cv2.VideoCapture = VideoCapture
    pynput = types.ModuleType("pynput")
    pynput.keyboard = keyboard
    return {"cv2": cv2, "pynput": pynput, "pynput.keyboard": keyboard}, typed


class FakeRecognizer:
    def __init__(self, **kwargs):
        self.clips = []

    def transcribe(self, clip, nbest=5):
        self.clips.append(clip)
        return self.transcribe_mouth(clip.frames, nbest)

    def transcribe_mouth(self, mouth, nbest=5):
        return ["OPEN THE TERMINAL AND RUN THE TESTS", "OPEN A TERMINAL AND RUN THE TEST"]


class FakeCropper:
    def __call__(self, clip):
        return [f"mouth-{frame}" for frame in clip.frames]


class FakeTracker:
    def landmarks(self, rgb):
        return "face"


def args(**over):
    base = dict(device="cpu", beam=40, camera=0, correct="none", correct_model=None, speed=1.0, key="alt_r",
                mode="hold", preview=False, dry_run=False, enter=False, sentences=1, phrases=None, takes=1,
                aloud=False, style="silent", since=None)
    return types.SimpleNamespace(**{**base, **over})


class Loop(unittest.TestCase):
    def drive(self, script, command="run", **over):
        from hush import app

        clock = FakeClock()
        fakes, typed = install_fakes(clock, script)
        out = io.StringIO()
        with mock.patch.dict(sys.modules, fakes), mock.patch.object(app, "Recognizer", FakeRecognizer), \
                mock.patch.object(app, "FaceTracker", FakeTracker), mock.patch.object(app, "MouthCropper", FakeCropper), mock.patch.object(app.time, "monotonic", clock.monotonic), \
                mock.patch.object(app.time, "sleep", lambda s: None), contextlib.redirect_stdout(out):
            getattr(app, command)(args(**over), [])
        return typed, out.getvalue()

    def test_hold_types_one_sentence(self):
        def script(n, listener):
            if n == 10:
                listener.on_press("alt_r")
            if n in (11, 12):
                listener.on_press("alt_r")  # key repeat
            if n == 70:
                listener.on_release("alt_r")
            return n < 80

        typed, out = self.drive(script, enter=True)
        self.assertEqual(typed, ["Open the terminal and run the tests. ", "enter"])
        self.assertIn("○ 2.0s, face in 100% of frames", out)

    def test_short_clip_is_ignored_and_other_keys_do_nothing(self):
        def script(n, listener):
            if n == 5:
                listener.on_press("shift")
            if n == 10:
                listener.on_press("alt_r")
            if n == 20:
                listener.on_release("alt_r")
            return n < 30

        typed, out = self.drive(script)
        self.assertEqual(typed, [])
        self.assertIn("too short", out)
        self.assertEqual(out.count("● recording"), 1)

    def test_dry_run_types_nothing(self):
        def script(n, listener):
            if n == 1:
                listener.on_press("alt_r")
            if n == 60:
                listener.on_release("alt_r")
            return n < 70

        typed, out = self.drive(script, dry_run=True)
        self.assertEqual(typed, [])
        self.assertIn("typed (0.0s): Open the terminal and run the tests.", out)

    def test_held_past_the_limit_is_cut_once(self):
        def script(n, listener):
            if n == 1:
                listener.on_press("alt_r")
            return n < 30 * 20

        typed, out = self.drive(script)
        self.assertEqual(len(typed), 1)
        self.assertIn("cut at 15s", out)
        self.assertEqual(out.count("● recording"), 1)

    def test_toggle(self):
        def script(n, listener):
            if n in (10, 70):
                listener.on_press("alt_r")
                listener.on_press("alt_r")  # key repeat must not toggle back
                listener.on_release("alt_r")
            return n < 80

        typed, _ = self.drive(script, mode="toggle")
        self.assertEqual(len(typed), 1)

    def test_bench_reports_error_rate_and_stops(self):
        def script(n, listener):
            if n == 1:
                listener.on_press("alt_r")
            if n == 60:
                listener.on_release("alt_r")
            return n < 100000

        typed, out = self.drive(script, command="bench")
        self.assertEqual(typed, [])
        self.assertIn("Mouth this: “Open the terminal and run the tests”", out)
        self.assertIn("1 sentences. Word error rate: 0% as read, 0% after correction.", out)


class Recordings(Loop):
    def setUp(self):
        from hush import assets, recordings

        home = tempfile.TemporaryDirectory()
        self.addCleanup(home.cleanup)
        self.home = Path(home.name)
        self.saved = {}
        for patch in (mock.patch.object(assets, "HOME", self.home),
                      mock.patch.object(recordings, "save_mouth", lambda path, mouth: self.saved.update({path.name: mouth})),
                      mock.patch.object(recordings, "load_mouth", lambda entry, speed=1.0: self.saved[entry["file"]])):
            patch.start()
            self.addCleanup(patch.stop)

    def manifest(self):
        return [json.loads(line) for line in (self.home / "recordings/manifest.jsonl").read_text().splitlines()]

    def test_record_saves_each_take_and_reprompts_after_a_bad_one(self):
        (self.home / "phrases.txt").write_text("# mine\nfirst phrase\n\nsecond phrase\n")

        def script(n, listener):
            for start, end in ((5, 15), (20, 80), (100, 160), (200, 260), (300, 360)):  # the first is too short
                if n == start:
                    listener.on_press("alt_r")
                if n == end:
                    listener.on_release("alt_r")
            return n < 100000

        typed, out = self.drive(script, command="record", takes=2)
        self.assertEqual(typed, [])
        self.assertIn("too short", out)
        self.assertIn("[4/4] Mouth this: “second phrase”", out)
        self.assertIn("4 takes saved", out)
        entries = self.manifest()
        self.assertEqual([e["text"] for e in entries],
                         ["first phrase", "second phrase", "first phrase", "second phrase"])
        self.assertEqual({e["style"] for e in entries}, {"silent"})
        first = entries[0]
        self.assertEqual(first["frames"], 51)  # 2 s of 30 fps camera on the 25 fps grid
        self.assertEqual(len(self.saved[first["file"]]), 51)
        self.assertEqual(len(set(e["file"] for e in entries)), 4)

    def test_replay_reports_error_rate_per_style(self):
        from hush import recordings

        recordings.add(["m"] * 30, text="Open the terminal and run the tests", style="silent",
                       camera="640x480", duration=1.2, face_ratio=1.0)
        recordings.add(["m"] * 30, text="Something else entirely", style="silent",
                       camera="640x480", duration=1.2, face_ratio=1.0)
        recordings.add(["m"] * 30, text="Not in this run", style="aloud",
                       camera="640x480", duration=1.2, face_ratio=1.0)

        _, out = self.drive(lambda n, listener: False, command="replay")
        self.assertIn("[2/2] Something else entirely", out)
        self.assertNotIn("Not in this run", out)
        # 0 errors of 7 words, then 7 errors of 3 words: 7 of 10.
        self.assertIn("2 silent takes at speed 1. Word error rate: 70% as read, 70% after correction.", out)

    def test_replay_without_recordings_says_how_to_make_them(self):
        with self.assertRaises(SystemExit) as stopped:
            self.drive(lambda n, listener: False, command="replay")
        self.assertIn("hush record", str(stopped.exception))


if __name__ == "__main__":
    unittest.main()

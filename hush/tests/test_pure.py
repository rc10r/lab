import sys
import unittest
from unittest import mock

from hush.correct import build_request, parse_reply
from hush.frames import Clip, resample_indices
from hush.recordings import speed_indices
from hush.text import tidy, word_errors
from hush.vsr import ensure_distutils


class Resample(unittest.TestCase):
    def test_30fps_becomes_25(self):
        idx = resample_indices([i / 30 for i in range(61)])  # two seconds
        self.assertEqual(len(idx), 51)
        self.assertEqual((idx[0], idx[-1]), (0, 60))
        self.assertTrue(all(b - a in (1, 2) for a, b in zip(idx, idx[1:])))

    def test_slow_camera_repeats_frames(self):
        idx = resample_indices([i / 10 for i in range(11)])
        self.assertEqual(len(idx), 26)
        self.assertEqual(sorted(set(idx)), list(range(11)))

    def test_degenerate(self):
        self.assertEqual(resample_indices([]), [])
        self.assertEqual(resample_indices([3.0]), [0])

    def test_speed_up_saved_takes(self):
        self.assertEqual(speed_indices(5, 1.0), [0, 1, 2, 3, 4])
        faster = speed_indices(51, 1.5)
        self.assertEqual((len(faster), faster[0]), (34, 0))  # 2 s at 25 / 1.5 fps
        self.assertGreaterEqual(faster[-1], 49)
        self.assertEqual(len(speed_indices(51, 0.5)), 101)

    def test_clip(self):
        clip = Clip(app="Terminal")
        for i in range(31):
            clip.add(i / 30, f"f{i}", None if i < 3 else "lm")
        self.assertAlmostEqual(clip.duration, 1.0)
        self.assertAlmostEqual(clip.face_ratio, 28 / 31)
        again = clip.resampled()
        self.assertEqual((len(again.frames), again.frames[-1], again.app), (26, "f30", "Terminal"))
        faster = clip.resampled(speed=1.5)
        self.assertEqual((len(faster.frames), faster.frames[0], faster.frames[-1]), (18, "f0", "f30"))
        self.assertAlmostEqual(faster.timestamps[-1], 17 / 25)


class Text(unittest.TestCase):
    def test_tidy(self):
        self.assertEqual(tidy("I THINK I'M DONE"), "I think I'm done.")
        self.assertEqual(tidy("IS IT IN"), "Is it in.")
        self.assertEqual(tidy(""), "")

    def test_word_errors(self):
        self.assertEqual(word_errors("Open the terminal.", "open the terminal"), (0, 3))
        self.assertEqual(word_errors("open the terminal", "open a terminal now"), (2, 3))
        self.assertEqual(word_errors("open the terminal", ""), (3, 3))


class Correction(unittest.TestCase):
    def test_request(self):
        text = build_request(["OPEN THE DOOR", "OPEN A DOOR"], "Terminal", ["kim", "savingz"])
        self.assertIn("1. OPEN THE DOOR\n2. OPEN A DOOR", text)
        self.assertIn("Frontmost application: Terminal", text)
        self.assertIn("kim, savingz", text)
        self.assertNotIn("Frontmost", build_request(["X"], None, []))

    def test_parse(self):
        self.assertEqual(parse_reply('{"text": "Open the door."}'), "Open the door.")
        self.assertEqual(parse_reply('Sure:\n```json\n{"text": " Open\\nthe door. "}\n```'), "Open the door.")
        for bad in ("", "no json", '{"text": ""}', '{"other": 1}', "[1]", '{"text": 3}', "{broken}"):
            self.assertIsNone(parse_reply(bad), bad)


class Distutils(unittest.TestCase):
    def test_names_upstream_needs(self):
        # Block the real package, as on a Python 3.12 without setuptools.
        blocked = {"distutils": None, "distutils.util": None, "distutils.version": None}
        with mock.patch.dict(sys.modules, blocked):
            ensure_distutils()
            from distutils.util import strtobool
            from distutils.version import LooseVersion

            self.assertEqual(LooseVersion.__module__, "hush.vsr")
        self.assertEqual((strtobool("true"), strtobool("0")), (1, 0))
        self.assertTrue(LooseVersion("2.9.1") > LooseVersion("1.7.0"))
        self.assertTrue(LooseVersion("1.6.0+cpu") < LooseVersion("1.7.0"))
        self.assertTrue(LooseVersion("1.10.0") > LooseVersion("1.7.0"))


if __name__ == "__main__":
    unittest.main()

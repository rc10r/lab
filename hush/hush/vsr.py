"""Visual speech recognition: mouth frames in, candidate sentences out.

The model is Auto-AVSR's video-only LRS3 checkpoint (19.1% WER on LRS3's test
set). This module finds the face, hands the frames to upstream's mouth-cropping
code, and runs the beam search, keeping the n best hypotheses rather than only
the first, because the correction step does better with alternatives.
"""

from __future__ import annotations

import functools
import re
import sys
import types

from hush import assets
from hush.frames import Clip


class ClipError(Exception):
    """A clip that cannot be transcribed, with a reason worth showing the user."""


def ensure_distutils() -> None:
    """Upstream imports `distutils`, which Python 3.12 removed. It needs two names."""
    try:
        import distutils.util  # noqa: F401
        import distutils.version  # noqa: F401

        return
    except ImportError:
        pass

    def strtobool(value: str) -> int:
        value = value.lower()
        if value in ("y", "yes", "t", "true", "on", "1"):
            return 1
        if value in ("n", "no", "f", "false", "off", "0"):
            return 0
        raise ValueError(f"invalid truth value {value!r}")

    @functools.total_ordering
    class LooseVersion:
        def __init__(self, version: str):
            self.version = [int(part) for part in re.findall(r"\d+", version.split("+")[0])]

        def __eq__(self, other):
            return self.version == other.version

        def __lt__(self, other):
            return self.version < other.version

    root = types.ModuleType("distutils")
    root.util = types.ModuleType("distutils.util")
    root.version = types.ModuleType("distutils.version")
    root.util.strtobool = strtobool
    root.version.LooseVersion = LooseVersion
    sys.modules.update({"distutils": root, "distutils.util": root.util, "distutils.version": root.version})


def _upstream_on_path() -> None:
    problems = assets.missing()
    if problems:
        raise SystemExit("hush: run `hush setup` first; missing " + ", ".join(problems))
    ensure_distutils()
    if str(assets.UPSTREAM) not in sys.path:
        sys.path.insert(0, str(assets.UPSTREAM))


class FaceTracker:
    """Four face keypoints per frame: right eye, left eye, nose tip, mouth centre."""

    def __init__(self):
        import mediapipe as mp

        if not hasattr(mp, "solutions"):
            raise SystemExit("hush: this mediapipe has no `solutions` API; install the pinned 0.10.21")
        detection = mp.solutions.face_detection
        # Upstream's order: the full-range model, then the short-range one.
        self._detectors = [
            detection.FaceDetection(min_detection_confidence=0.5, model_selection=1),
            detection.FaceDetection(min_detection_confidence=0.5, model_selection=0),
        ]

    def landmarks(self, rgb):
        """An int array of shape (4, 2) in pixels for the largest face, or None."""
        import numpy as np

        height, width = rgb.shape[:2]
        for detector in self._detectors:
            found = detector.process(rgb).detections
            if not found:
                continue

            def area(d):
                box = d.location_data.relative_bounding_box
                return box.width * box.height

            points = max(found, key=area).location_data.relative_keypoints
            return np.array([[int(points[i].x * width), int(points[i].y * height)] for i in range(4)])
        return None


class MouthCropper:
    """A clip of grey frames in, the (T, 96, 96) uint8 mouth crop the model reads out.

    Loads no weights, so recording can crop without the model. Upstream smooths
    each frame's landmarks over its neighbours before cropping, so the crop of
    a clip depends a little on the frame rate it is cropped at.
    """

    def __init__(self):
        _upstream_on_path()
        from pipelines.detectors.mediapipe.video_process import VideoProcess

        # Frames arrive already grey, so upstream's own conversion is skipped.
        self._crop = VideoProcess(convert_gray=False)

    def __call__(self, clip: Clip):
        import numpy as np

        if clip.face_ratio < 0.5:
            raise ClipError("no face in most of the clip")
        try:
            mouth = self._crop(np.stack(clip.frames), list(clip.landmarks))
        except Exception as error:  # upstream raises bare Exception when the mouth leaves the frame
            raise ClipError(f"could not crop the mouth ({error})") from error
        if mouth is None:
            raise ClipError("no face found")
        return mouth


class Recognizer:
    def __init__(self, device: str = "cpu", beam_size: int = 40):
        import torch

        self.crop = MouthCropper()
        from pipelines.model import AVSR

        self._torch = torch
        self._device = torch.device(device)
        self._avsr = AVSR(
            "video",
            str(assets.MODELS / "vsr/model.pth"),
            str(assets.MODELS / "vsr/model.json"),
            rnnlm=str(assets.MODELS / "lm/model.pth"),
            rnnlm_conf=str(assets.MODELS / "lm/model.json"),
            penalty=0.0,
            ctc_weight=0.1,
            lm_weight=0.3,
            beam_size=beam_size,
            device=self._device,
        )

    def transcribe(self, clip: Clip, nbest: int = 5) -> list[str]:
        """The best `nbest` distinct hypotheses for a 25 fps clip, best first, in capitals."""
        return self.transcribe_mouth(self.crop(clip), nbest)

    def encode(self, mouth):
        """The encoder output for a (T, 96, 96) uint8 mouth crop: a (T, 768) tensor."""
        torch = self._torch
        # (T, 96, 96) uint8 -> (1, T, 88, 88) normalised, as upstream's VideoTransform does;
        # upstream's encode adds the batch dimension itself.
        video = torch.from_numpy(mouth).float() / 255.0
        video = (video[:, 4:92, 4:92] - 0.421) / 0.165
        video = video.unsqueeze(0).to(self._device)
        with torch.inference_mode():
            return self._avsr.model.encode(video)

    def transcribe_mouth(self, mouth, nbest: int = 5) -> list[str]:
        """The best `nbest` distinct hypotheses for a 25 fps mouth crop, best first, in capitals."""
        encoded = self.encode(mouth)
        with self._torch.inference_mode():
            hypotheses = self._avsr.beam_search(encoded)

        tokens = self._avsr.token_list
        texts: list[str] = []
        for hypothesis in hypotheses:
            pieces = "".join(tokens[int(i)] for i in hypothesis.yseq[1:])
            text = " ".join(pieces.replace("<eos>", "").replace("▁", " ").split())
            if text and text not in texts:
                texts.append(text)
            if len(texts) == nbest:
                break
        return texts

"""Clips of camera frames, and resampling them to the model's frame rate."""

from __future__ import annotations

from dataclasses import dataclass, field

MODEL_FPS = 25.0


def resample_indices(timestamps: list[float], fps: float = MODEL_FPS) -> list[int]:
    """Indices of the frames nearest to an even `fps` grid over the clip.

    The model was trained on 25 fps video and a Mac camera delivers about 30,
    unevenly, so frames are picked by timestamp rather than by count.
    """
    if len(timestamps) < 2:
        return list(range(len(timestamps)))
    start = timestamps[0]
    count = int(round((timestamps[-1] - start) * fps)) + 1
    picked = []
    i = 0
    for k in range(count):
        target = start + k / fps
        while i + 1 < len(timestamps) and abs(timestamps[i + 1] - target) <= abs(timestamps[i] - target):
            i += 1
        picked.append(i)
    return picked


@dataclass
class Clip:
    """Greyscale frames with the face landmarks found in each (None when no face)."""

    timestamps: list[float] = field(default_factory=list)
    frames: list = field(default_factory=list)
    landmarks: list = field(default_factory=list)
    app: str | None = None

    def add(self, timestamp: float, frame, landmarks) -> None:
        self.timestamps.append(timestamp)
        self.frames.append(frame)
        self.landmarks.append(landmarks)

    @property
    def duration(self) -> float:
        return self.timestamps[-1] - self.timestamps[0] if len(self.timestamps) > 1 else 0.0

    @property
    def face_ratio(self) -> float:
        if not self.landmarks:
            return 0.0
        return sum(lm is not None for lm in self.landmarks) / len(self.landmarks)

    def resampled(self, fps: float = MODEL_FPS, speed: float = 1.0) -> "Clip":
        """The clip on the model's frame grid, played `speed` times faster.

        Silent mouthing tends to be slower than the speech the model learned
        from; sampling fewer frames and presenting them at `fps` speeds it up.
        """
        idx = resample_indices(self.timestamps, fps / speed)
        return Clip(
            timestamps=[self.timestamps[0] + k / fps for k in range(len(idx))],
            frames=[self.frames[i] for i in idx],
            landmarks=[self.landmarks[i] for i in idx],
            app=self.app,
        )

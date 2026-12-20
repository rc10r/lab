"""Takes of known phrases, kept as the mouth crop the model reads, to replay without a camera.

Each take is one compressed `.npz` holding a (T, 96, 96) uint8 array at 25 fps,
cropped at normal speed, plus one line in `manifest.jsonl` saying what was
mouthed. They live under `~/.hush/recordings/` and never in the repository:
they are video of the owner's mouth.
"""

from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

from hush import assets
from hush.frames import MODEL_FPS, resample_indices

MANIFEST = "manifest.jsonl"
STYLES = ("silent", "aloud")


def directory() -> Path:
    return assets.HOME / "recordings"


def load_phrases(path: str | None, default: list[str]) -> list[str]:
    """One phrase per line from `path`, else `~/.hush/phrases.txt`, else `default`."""
    source = Path(path).expanduser() if path else assets.HOME / "phrases.txt"
    if not source.is_file():
        if path:
            raise SystemExit(f"hush: no phrase file at {source}")
        return list(default)
    lines = (line.strip() for line in source.read_text().splitlines())
    phrases = [line for line in lines if line and not line.startswith("#")]
    if not phrases:
        raise SystemExit(f"hush: {source} has no phrases")
    return phrases


def save_mouth(path: Path, mouth) -> None:
    import numpy as np

    np.savez_compressed(path, mouth=mouth)


def load_mouth(entry: dict, speed: float = 1.0):
    """A take's mouth crop, played `speed` times faster by dropping frames from its 25 fps grid.

    Live, the speed-up happens before cropping and upstream smooths landmarks
    over neighbouring frames, so a replay at speed 1.5 is close to a live run at
    1.5 but not frame-for-frame identical.
    """
    import numpy as np

    mouth = np.load(directory() / entry["file"])["mouth"]
    return mouth[speed_indices(len(mouth), speed)] if speed != 1.0 else mouth


def speed_indices(count: int, speed: float) -> list[int]:
    return resample_indices([k / MODEL_FPS for k in range(count)], MODEL_FPS / speed)


def add(mouth, *, text: str, style: str, camera: str | None, duration: float, face_ratio: float,
        when: datetime | None = None) -> dict:
    """Save one take and append its manifest line; returns that line."""
    when = when or datetime.now()
    folder = directory()
    folder.mkdir(parents=True, exist_ok=True)
    folder.chmod(0o700)
    name = when.strftime("%Y%m%d-%H%M%S-%f") + ".npz"
    save_mouth(folder / name, mouth)
    entry = {
        "file": name,
        "text": text,
        "style": style,
        "date": when.isoformat(timespec="seconds"),
        "frames": len(mouth),
        "fps": MODEL_FPS,
        "seconds": round(duration, 2),
        "face": round(face_ratio, 2),
        "camera": camera,
    }
    with open(folder / MANIFEST, "a") as f:
        f.write(json.dumps(entry) + "\n")
    return entry


def entries(style: str | None = None, since: str | None = None) -> list[dict]:
    """Manifest lines, oldest first, optionally only one style and only from `since` (an ISO date) on."""
    path = directory() / MANIFEST
    if not path.is_file():
        return []
    found = []
    for line in path.read_text().splitlines():
        if not line.strip():
            continue
        entry = json.loads(line)
        if style and entry.get("style") != style:
            continue
        if since and entry.get("date", "") < since:
            continue
        found.append(entry)
    return found

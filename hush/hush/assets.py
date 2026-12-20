"""Where the model and the upstream inference code live, and how they get there.

Neither is committed: the weights are 1.2 GB, and the inference code is a
vendored espnet subset that belongs to its authors. Both are pinned by hash, so
`hush setup` fetches the same bytes every time or fails.
"""

from __future__ import annotations

import hashlib
import os
import subprocess
import sys
import urllib.request
from dataclasses import dataclass
from pathlib import Path

HOME = Path(os.environ.get("HUSH_HOME", "~/.hush")).expanduser()
UPSTREAM = HOME / "upstream"
MODELS = HOME / "models"

# Chaplin (MIT) carries the Auto-AVSR inference pipeline (Apache-2.0) in a form
# that needs no training dependencies.
UPSTREAM_REPO = "https://github.com/amanvirparhar/chaplin"
UPSTREAM_SHA = "7aee1f8fca776ce4f63690063310b53573b7d804"


@dataclass(frozen=True)
class Asset:
    path: str
    url: str
    sha256: str
    size: int


_VSR = "https://huggingface.co/Amanvir/LRS3_V_WER19.1/resolve/c0b413f56b164565865a63f00774ee55a9738cc5"
_LM = "https://huggingface.co/Amanvir/lm_en_subword/resolve/f4e39b6d0904b2a900c53a2fff0377796c797bdc"

ASSETS = [
    Asset("vsr/model.json", f"{_VSR}/model.json", "e062e8c58579f54cb51087e639e674781189809905db4162efe0fe1325356d4f", 5512),
    Asset("vsr/model.pth", f"{_VSR}/model.pth", "e740cef369abeabd0ba2c18e37a0661342e1d94d432d6caa77755a11821d8fe3", 1001908942),
    Asset("lm/model.json", f"{_LM}/model.json", "6e2d2004e4066af3e5a3d74c53b0d648fd53904da07178671d1cbe28a206d548", 951),
    Asset("lm/model.pth", f"{_LM}/model.pth", "c75aa39020dec98f432c8689b145d3f4cc407d4daa90a0c64202386c34f83c18", 215076928),
]


def sha256_of(path: Path) -> str:
    digest = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            digest.update(chunk)
    return digest.hexdigest()


def upstream_head() -> str | None:
    if not (UPSTREAM / ".git").is_dir():
        return None
    out = subprocess.run(["git", "-C", str(UPSTREAM), "rev-parse", "HEAD"], capture_output=True, text=True)
    return out.stdout.strip() if out.returncode == 0 else None


def missing() -> list[str]:
    """What `hush setup` still has to fetch. Sizes only: hashing 1.2 GB per start is too slow."""
    problems = []
    if upstream_head() != UPSTREAM_SHA:
        problems.append(f"inference code at {UPSTREAM}")
    for asset in ASSETS:
        path = MODELS / asset.path
        if not path.is_file() or path.stat().st_size != asset.size:
            problems.append(f"model file {path}")
    return problems


def _fetch_upstream() -> None:
    if upstream_head() == UPSTREAM_SHA:
        print(f"inference code: already at {UPSTREAM_SHA[:8]}")
        return
    UPSTREAM.mkdir(parents=True, exist_ok=True)

    def git(*args: str) -> None:
        subprocess.run(["git", "-C", str(UPSTREAM), *args], check=True)

    if not (UPSTREAM / ".git").is_dir():
        git("init", "-q")
        git("remote", "add", "origin", UPSTREAM_REPO)
    git("fetch", "-q", "--depth", "1", "origin", UPSTREAM_SHA)
    git("checkout", "-q", "--detach", "FETCH_HEAD")
    if upstream_head() != UPSTREAM_SHA:
        raise SystemExit(f"hush: {UPSTREAM} is not at the pinned commit {UPSTREAM_SHA}")
    print(f"inference code: fetched {UPSTREAM_SHA[:8]}")


def _download(asset: Asset) -> None:
    path = MODELS / asset.path
    if path.is_file() and path.stat().st_size == asset.size and sha256_of(path) == asset.sha256:
        print(f"{asset.path}: ok")
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    part = path.with_name(path.name + ".part")
    digest = hashlib.sha256()
    done = 0
    with urllib.request.urlopen(asset.url) as response, open(part, "wb") as out:
        while chunk := response.read(1 << 20):
            out.write(chunk)
            digest.update(chunk)
            done += len(chunk)
            if sys.stdout.isatty():
                print(f"\r{asset.path}: {done * 100 // asset.size}%", end="", flush=True)
    if digest.hexdigest() != asset.sha256:
        part.unlink()
        raise SystemExit(f"\nhush: {asset.url} does not match its pinned SHA-256; nothing was installed")
    part.replace(path)
    print(f"\r{asset.path}: downloaded")


def setup() -> None:
    _fetch_upstream()
    for asset in ASSETS:
        _download(asset)
    print(f"ready: {HOME}")

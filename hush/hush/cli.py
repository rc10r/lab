"""Command line: setup, doctor, run, bench, record, replay, file."""

from __future__ import annotations

import argparse
import importlib
import platform
import sys

from hush import assets


def load_vocabulary() -> list[str]:
    path = assets.HOME / "vocabulary.txt"
    if not path.is_file():
        return []
    lines = (line.strip() for line in path.read_text().splitlines())
    return [line for line in lines if line and not line.startswith("#")]


def read_file(args, vocabulary: list[str]) -> None:
    import cv2

    from hush.app import Reader
    from hush.frames import Clip
    from hush.vsr import FaceTracker

    video = cv2.VideoCapture(args.video)
    if not video.isOpened():
        raise SystemExit(f"hush: cannot open {args.video}")
    fps = video.get(cv2.CAP_PROP_FPS) or 25.0
    reader = Reader(args, vocabulary)
    tracker = FaceTracker()
    clip = Clip()
    while True:
        ok, bgr = video.read()
        if not ok:
            break
        face = tracker.landmarks(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))
        clip.add(len(clip.frames) / fps, cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY), face)
    print(f"{args.video}: {clip.duration:.1f}s at {fps:.0f} fps, face in {clip.face_ratio:.0%} of frames")
    reader.read(clip)


def doctor(args) -> None:
    """Check each stage separately, so a first run says which one is broken."""
    failures = 0

    def check(name: str, probe) -> None:
        nonlocal failures
        try:
            print(f"ok    {name}: {probe()}")
        except BaseException as error:  # SystemExit included: a probe must not end the run
            failures += 1
            print(f"FAIL  {name}: {type(error).__name__}: {error}")

    def version(module: str):
        return lambda: getattr(importlib.import_module(module), "__version__", "imported")

    check("python", lambda: f"{platform.python_version()} on {platform.system()} {platform.machine()}")
    for module in ("torch", "numpy", "cv2", "mediapipe", "skimage", "six", "pynput", "anthropic"):
        check(module, version(module))

    def installed() -> str:
        problems = assets.missing()
        if problems:
            raise RuntimeError("run `hush setup`; missing " + ", ".join(problems))
        return str(assets.HOME)

    check("model and inference code", installed)

    def camera() -> str:
        import cv2

        from hush.vsr import FaceTracker

        capture = cv2.VideoCapture(args.camera)
        try:
            if not capture.isOpened():
                raise RuntimeError("cannot open; allow the terminal under Privacy & Security → Camera")
            for _ in range(10):  # the first frames after opening are often black
                ok, bgr = capture.read()
            if not ok:
                raise RuntimeError("opened, but returned no frame")
            face = FaceTracker().landmarks(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))
            return f"{bgr.shape[1]}x{bgr.shape[0]}, face {'found' if face is not None else 'NOT found'}"
        finally:
            capture.release()

    check("camera", camera)

    def model() -> str:
        from hush.vsr import Recognizer

        Recognizer(device=args.device, beam_size=args.beam)
        return f"loaded on {args.device}"

    check("lip-reading model", model)

    def correction() -> str:
        from hush.correct import pick_backend

        return pick_backend()

    check("correction backend", correction)
    sys.exit(1 if failures else 0)


def main() -> None:
    parser = argparse.ArgumentParser(prog="hush", description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)

    commands.add_parser("setup", help="download the model and the inference code (1.2 GB, once)")

    common = argparse.ArgumentParser(add_help=False)
    common.add_argument("--device", default="cpu", help="torch device (default: cpu)")
    common.add_argument("--beam", type=int, default=40, help="beam size; smaller is faster and less accurate")
    common.add_argument("--speed", type=float, default=1.0, help="play the clip to the model this many times faster")
    common.add_argument("--camera", type=int, default=0, help="camera index (default: 0)")
    common.add_argument("--correct", choices=["auto", "claude", "ollama", "none"], default="auto")
    common.add_argument("--correct-model", help="model for the correction backend")

    live = argparse.ArgumentParser(add_help=False)
    live.add_argument("--key", default="alt_r", help="pynput key name or a character (default: alt_r, right ⌥)")
    live.add_argument("--mode", choices=["hold", "toggle"], default="hold")
    live.add_argument("--preview", action="store_true", help="show the camera with a face/recording indicator")

    commands.add_parser("doctor", parents=[common], help="check every stage of the pipeline")
    run = commands.add_parser("run", parents=[common, live], help="type what you mouth at the cursor")
    run.add_argument("--dry-run", action="store_true", help="print, do not type")
    run.add_argument("--enter", action="store_true", help="press Return after each sentence")
    bench = commands.add_parser("bench", parents=[common, live], help="measure accuracy on known sentences")
    bench.add_argument("--sentences", type=int, default=10)
    record = commands.add_parser("record", parents=[live], help="mouth known phrases and save each take")
    record.add_argument("--camera", type=int, default=0, help="camera index (default: 0)")
    record.add_argument("--phrases", help="file with one phrase per line (default: ~/.hush/phrases.txt, "
                                          "else the bench sentences)")
    record.add_argument("--takes", type=int, default=1, help="takes of each phrase, mouthed in rounds")
    record.add_argument("--aloud", action="store_true", help="label the takes as spoken aloud, not silent")
    replay = commands.add_parser("replay", parents=[common], help="read saved takes and report word error rate")
    replay.add_argument("--style", choices=["silent", "aloud"], default="silent")
    replay.add_argument("--since", help="only takes from this date on (YYYY-MM-DD)")
    file = commands.add_parser("file", parents=[common], help="read the lips in a video file")
    file.add_argument("video")

    args = parser.parse_args()
    if args.command == "setup":
        assets.setup()
    elif args.command == "doctor":
        doctor(args)
    elif args.command == "file":
        read_file(args, load_vocabulary())
    else:
        from hush import app

        getattr(app, args.command)(args, load_vocabulary())


if __name__ == "__main__":
    main()

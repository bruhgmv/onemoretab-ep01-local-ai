#!/usr/bin/env python3
"""Assemble src/ parts into the single HyperFrames index.html."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

SCENES = [
    "00-head.html",
    "10-scenes-1.html",
    "11-scenes-ch3-5.html",
    "12-scenes-ch6-7.html",
    "13-scenes-ch8-9.html",
]
TL = ["20-tl-1.js", "21-tl-2.js", "22-tl-3.js"]
TAIL = "30-tail.html"


def main() -> None:
    html = "".join((SRC / f).read_text(encoding="utf-8") for f in SCENES)
    js = "\n".join((SRC / f).read_text(encoding="utf-8") for f in TL)
    tail = (SRC / TAIL).read_text(encoding="utf-8").replace("__TIMELINE__", js)
    out = html + tail
    (ROOT / "index.html").write_text(out, encoding="utf-8", newline="\n")
    print(f"index.html written: {len(out):,} bytes")


if __name__ == "__main__":
    main()

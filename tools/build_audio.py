#!/usr/bin/env python3
"""Build the delivery audio mix: VO (decoded from FLAC) + sparse SFX, no music bed.

Output: audio/mix.wav, 48 kHz stereo pcm_s16le, exactly 671.000 s, -14 LUFS, TP <= -1.0 dBTP.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO = ROOT / "audio"
DUR = 671.0
TOOLS = Path(__file__).resolve().parent


def run(cmd, **kw):
    print("+", " ".join(str(c) for c in cmd))
    return subprocess.run([str(c) for c in cmd], check=True, **kw)


def main() -> None:
    # 1. decode VO
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", AUDIO / "vo.flac",
         "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", AUDIO / "vo.wav"])
    # 2. SFX bed (no music used)
    run([sys.executable, TOOLS / "sfx_music.py", "--cues", AUDIO / "cues.json",
         "--dur", str(DUR), "--out", str(AUDIO), "--sfx-db", "-17"])
    # 3. premix VO + SFX (clean TTS voice, no --clean chain, no music)
    raw = AUDIO / "mix_raw.wav"
    run([sys.executable, TOOLS / "mix.py", "--voice", AUDIO / "vo.wav",
         "--sfx", AUDIO / "sfx.wav", "--dur", str(DUR), "--out", str(raw)])
    # 4. two-pass loudnorm to -14 LUFS / -1.2 dBTP
    probe = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", raw, "-af",
         "loudnorm=I=-14:TP=-1.2:LRA=7:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True, encoding="utf-8", errors="replace")
    m = re.search(r"\{\s*\"input_i\".*?\}", probe.stderr, re.S)
    if not m:
        raise SystemExit("loudnorm probe failed:\n" + probe.stderr[-2000:])
    st = json.loads(m.group(0))
    af = ("loudnorm=I=-14:TP=-1.2:LRA=7:linear=true"
          f":measured_I={st['input_i']}:measured_TP={st['input_tp']}"
          f":measured_LRA={st['input_lra']}:measured_thresh={st['input_thresh']}"
          f":offset={st['target_offset']}")
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", raw, "-af", af,
         "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", "-t", f"{DUR:.6f}", AUDIO / "mix.wav"])
    print("build_audio: wrote", AUDIO / "mix.wav")


if __name__ == "__main__":
    main()

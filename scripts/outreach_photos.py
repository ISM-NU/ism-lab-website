#!/usr/bin/env python3
"""Outreach photos: colour-manage and resize event photos for /outreach.

Sources live in assets/outreach-src/<name>.<ext> (not tracked; originals as
sent, mostly 1280 px WhatsApp exports). Writes public/outreach/<name>-640.webp
for the grid and <name>-1280.webp for the full view. The page lists the photos
in src/data/outreach.ts; a new photo needs its source file and an entry there.

    python3 scripts/outreach_photos.py
"""

import sys
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from people_photos import to_srgb  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets/outreach-src"
OUT = ROOT / "public/outreach"
SIZES = (640, 1280)  # long side in px


def main():
    srcs = sorted(p for p in SRC.glob("*") if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"})
    if not srcs:
        sys.exit(f"no photos in {SRC}")
    OUT.mkdir(parents=True, exist_ok=True)
    for src in srcs:
        im = to_srgb(Image.open(src))
        for size in SIZES:
            r = im.copy()
            r.thumbnail((size, size), Image.LANCZOS)  # never upscales
            r.save(OUT / f"{src.stem}-{size}.webp", "WEBP", quality=82)
        print(f"{src.stem:20s} {im.width}x{im.height}")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Validate image integrity and aspect ratio; report basic palette diagnostics."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from PIL import Image


RATIOS = {
    "1:1": 1.0,
    "3:4": 3 / 4,
    "4:3": 4 / 3,
    "9:16": 9 / 16,
    "16:9": 16 / 9,
}


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("image", type=Path)
    parser.add_argument("--ratio", choices=RATIOS, required=True)
    parser.add_argument("--tolerance", type=float, default=0.02)
    args = parser.parse_args()

    with Image.open(args.image) as image:
        image.verify()
    with Image.open(args.image).convert("RGB") as image:
        width, height = image.size
        actual = width / height
        expected = RATIOS[args.ratio]
        ratio_error = abs(actual - expected) / expected
        sampled = image.copy()
        sampled.thumbnail((256, 256))
        palette = sampled.quantize(colors=8, method=Image.Quantize.MEDIANCUT)
        counts = sorted(palette.getcolors() or [], reverse=True)
        total = sum(count for count, _ in counts) or 1
        colors = palette.getpalette() or []
        dominant = []
        for count, index in counts[:5]:
            rgb = colors[index * 3 : index * 3 + 3]
            dominant.append({"hex": "#" + "".join(f"{v:02X}" for v in rgb), "share": round(count / total, 4)})

    passed = ratio_error <= args.tolerance
    print(
        json.dumps(
            {
                "file": str(args.image),
                "width": width,
                "height": height,
                "requested_ratio": args.ratio,
                "actual_ratio": round(actual, 6),
                "relative_ratio_error": round(ratio_error, 6),
                "ratio_pass": passed,
                "dominant_colors": dominant,
                "note": "Palette output is diagnostic only; visually inspect line character, simplicity, and single-image composition.",
            },
            ensure_ascii=False,
            indent=2,
        )
    )
    return 0 if passed else 1


if __name__ == "__main__":
    raise SystemExit(main())

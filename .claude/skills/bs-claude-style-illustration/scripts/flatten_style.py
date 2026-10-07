#!/usr/bin/env python3
"""Map an image to the strict ink, paper, and background palette of this skill."""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image


RATIOS = {
    "1:1": (1, 1),
    "3:4": (3, 4),
    "4:3": (4, 3),
    "9:16": (9, 16),
    "16:9": (16, 9),
}


def parse_hex(value: str) -> tuple[int, int, int]:
    value = value.strip().lstrip("#")
    if len(value) != 6:
        raise argparse.ArgumentTypeError("colors must use six-digit hex, for example #CBCADB")
    try:
        return tuple(int(value[index : index + 2], 16) for index in (0, 2, 4))
    except ValueError as exc:
        raise argparse.ArgumentTypeError("invalid hex color") from exc


def crop_to_ratio(image: Image.Image, ratio: tuple[int, int]) -> Image.Image:
    ratio_width, ratio_height = ratio
    unit = min(image.width // ratio_width, image.height // ratio_height)
    if unit < 1:
        raise ValueError("image is too small for the requested ratio")
    target_width = ratio_width * unit
    target_height = ratio_height * unit
    left = (image.width - target_width) // 2
    top = (image.height - target_height) // 2
    return image.crop((left, top, left + target_width, top + target_height))


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--background", type=parse_hex, required=True)
    parser.add_argument("--paper", type=parse_hex, default=parse_hex("#FAF9F5"))
    parser.add_argument("--ink", type=parse_hex, default=parse_hex("#0B0B0B"))
    parser.add_argument("--ratio", choices=RATIOS)
    args = parser.parse_args()

    with Image.open(args.input).convert("RGB") as source:
        if args.ratio:
            source = crop_to_ratio(source, RATIOS[args.ratio])
        palette_image = Image.new("P", (1, 1))
        palette_values = list(args.background + args.paper + args.ink)
        palette_values.extend(list(args.background) * 253)
        palette_image.putpalette(palette_values)
        flattened = source.quantize(palette=palette_image, dither=Image.Dither.NONE).convert("RGB")
        args.output.parent.mkdir(parents=True, exist_ok=True)
        save_options = {}
        if args.output.suffix.lower() == ".webp":
            save_options = {"format": "WEBP", "lossless": True, "quality": 80, "method": 6}
        flattened.save(args.output, **save_options)

    print(f"wrote {args.output} with background #{''.join(f'{v:02X}' for v in args.background)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

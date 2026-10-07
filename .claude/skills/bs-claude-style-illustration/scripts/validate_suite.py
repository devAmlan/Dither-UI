#!/usr/bin/env python3
"""Validate a manifest-driven image suite after final palette normalization."""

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

IMAGE_EXTENSIONS = (".png", ".webp", ".jpg", ".jpeg")
TEXT_EXTENSIONS = {".md", ".py", ".mjs", ".js", ".json", ".yaml", ".yml", ".txt"}
FORBIDDEN_ICON_CODEPOINTS = {
    0x2605,
    0x2630,
    0x25C8,
    0x25B2,
    0x25BC,
    0x2713,
    0x2712,
    0x2726,
    0x2728,
    0x2192,
}


def resolve_image(directory: Path, item: dict) -> Path:
    if "file" in item:
        return directory / item["file"]
    stem = f"{item['id']}-{item['slug']}"
    matches = [directory / f"{stem}{extension}" for extension in IMAGE_EXTENSIONS]
    existing = [candidate for candidate in matches if candidate.exists()]
    if len(existing) != 1:
        raise ValueError(f"Expected exactly one image for {stem}; found {len(existing)}")
    return existing[0]


def scan_forbidden_icons(bundle_root: Path | None) -> list[dict]:
    if bundle_root is None:
        return []
    findings = []
    for path in sorted(bundle_root.rglob("*")):
        if not path.is_file() or path.suffix.lower() not in TEXT_EXTENSIONS:
            continue
        text = path.read_text(encoding="utf-8")
        for line_number, line in enumerate(text.splitlines(), start=1):
            hits = sorted({ord(character) for character in line if ord(character) in FORBIDDEN_ICON_CODEPOINTS})
            if hits:
                findings.append(
                    {
                        "file": str(path.relative_to(bundle_root)),
                        "line": line_number,
                        "codepoints": [f"U+{value:04X}" for value in hits],
                    }
                )
    return findings


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("manifest", type=Path)
    parser.add_argument("images_directory", type=Path)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--bundle-root", type=Path)
    args = parser.parse_args()

    items = json.loads(args.manifest.read_text())
    results = []
    for item in items:
        try:
            path = resolve_image(args.images_directory, item)
        except Exception as exc:
            results.append(
                {
                    "id": item["id"],
                    "slug": item["slug"],
                    "ratio": item["ratio"],
                    "file_pass": False,
                    "ratio_pass": False,
                    "palette_pass": False,
                    "automated_pass": False,
                    "error": str(exc),
                }
            )
            continue
        catalog_montage = item.get("catalogMontage") is True
        entry = {
            "id": item["id"],
            "slug": item["slug"],
            "ratio": item["ratio"],
            "file": str(path),
            "catalog_montage": catalog_montage,
            "palette_check_applicable": not catalog_montage,
        }
        try:
            with Image.open(path) as image:
                image.verify()
            with Image.open(path).convert("RGB") as image:
                width, height = image.size
                colors = image.getcolors(maxcolors=16)
                color_count = len(colors) if colors is not None else 17
            expected = RATIOS[item["ratio"]]
            error = abs(width / height - expected) / expected
            entry.update(
                {
                    "width": width,
                    "height": height,
                    "relative_ratio_error": round(error, 8),
                    "ratio_pass": error < 0.000001,
                    "palette_color_count": color_count,
                    "palette_pass": None if catalog_montage else color_count <= 3,
                    "file_pass": True,
                }
            )
        except Exception as exc:
            entry.update({"file_pass": False, "ratio_pass": False, "palette_pass": False, "error": str(exc)})
        palette_ok = entry["palette_pass"] is True or entry["palette_check_applicable"] is False
        entry["automated_pass"] = entry["file_pass"] and entry["ratio_pass"] and palette_ok
        results.append(entry)

    forbidden_icons = scan_forbidden_icons(args.bundle_root)
    image_files = [
        path
        for extension in IMAGE_EXTENSIONS
        for path in args.images_directory.glob(f"*{extension}")
    ]
    report = {
        "expected_count": len(items),
        "actual_count": len(image_files),
        "automated_pass_count": sum(item["automated_pass"] for item in results),
        "forbidden_icon_glyphs": forbidden_icons,
        "icon_glyph_scan_pass": not forbidden_icons,
        "all_automated_checks_pass": all(item["automated_pass"] for item in results) and not forbidden_icons,
        "visual_review_note": "Automated checks cover file integrity and exact ratio. The three-color check applies to runtime outputs and is explicitly skipped for catalogMontage boards, which combine several already-approved icons. Review composition, metaphor clarity, and hand-drawn line character visually.",
        "results": results,
    }
    rendered = json.dumps(report, ensure_ascii=False, indent=2)
    if args.output:
        args.output.write_text(rendered + "\n")
    print(rendered)
    return 0 if report["all_automated_checks_pass"] and report["actual_count"] == report["expected_count"] else 1


if __name__ == "__main__":
    raise SystemExit(main())

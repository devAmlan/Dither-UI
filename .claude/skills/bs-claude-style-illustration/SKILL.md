---
name: bs-claude-style-illustration
description: "Create an Anthropic Style editorial illustration that turns one idea into an immediately readable visual metaphor. This independent workflow helps writers and product teams add a warm, human focal image and is not affiliated with or endorsed by Anthropic."
---

# Claude Style Illustration

Generate one visual metaphor per output. Preserve the deliberately simple, human, slightly imperfect visual language described in [references/visual-language.md](references/visual-language.md).

## Resolve the request

Extract:

- the topic or idea to communicate;
- an optional action, object, or metaphor supplied by the user;
- the requested aspect ratio;
- the output count.

Apply these defaults:

- output count: `1`;
- aspect ratio: `1:1`;
- no text, logo, watermark, signature, border, date, caption, or UI chrome;
- invent one concise metaphor when the user provides only an abstract topic.

Accept only `1:1`, `3:4`, `4:3`, `9:16`, or `16:9`. If the ratio is unsupported, ask for one of these values. Do not ask about non-critical creative details; make a restrained choice and proceed.

## Design the metaphor

1. Reduce the topic to one noun and one action, such as `privacy + protect`, `growth + climb`, or `collaboration + connect`.
2. Choose one recognizable anchor object and at most two supporting shapes.
3. Add one simplified hand or partial human outline only when it makes the action clearer.
4. Keep the total visual vocabulary to 2–4 meaningful elements.
5. Prefer physical interactions: hold, point, connect, select, reveal, balance, place, pull, or protect.
6. Make the idea legible from the silhouette without explanatory copy.

Avoid literal scene-building. This style communicates through a compact symbol, not through a complete environment.

## Build the image prompt

Use the bundled FAL runtime in [references/runtime.md](references/runtime.md) unless the user explicitly requests an available agent-native image tool. Treat files in `references/style-references/` as style references, never as edit targets. Select 2–4 references that cover linework, paper shapes, hands, and object simplicity.

Use this structure:

```text
Use case: stylized-concept
Asset type: single editorial concept illustration
Primary request: communicate "<topic>" through one simple metaphor: <anchor object + action>
Input images: selected images are style references only; do not copy their subject matter or combine them into a gallery
Canvas: exactly <ratio>; one full-bleed image
Scene/backdrop: one flat muted background color from the approved palette
Subject: one centered conceptual vignette with 2–4 elements
Style/medium: crisp flat 2D naive editorial illustration; loose black felt-tip monoline with hard clean edges, rounded terminals, subtle hand wobble, and no blur; warm off-white flat silhouettes with slightly irregular hand-cut contours, not physical paper; intentionally imperfect geometry
Composition/framing: <ratio-specific rule>; generous breathing room; strong readable silhouette
Color palette: black linework, warm off-white shapes, and one muted background color; optional second muted accent only when essential
Rendering: use hard flat color boundaries; make the background perfectly uniform edge-to-edge, as if one exact hex fill were used for every background pixel
Constraints: output exactly one standalone image; no collage, no grid, no contact sheet, no split screen, no multiple cards, no repeated variations, no frame, no caption, no date, no UI, no text, no logo, no watermark; no photorealism, 3D, physical paper depth, gradient, vignette, radial lighting, glow, shadow, bevel, blur, soft-focus edge, glossy vector polish, dense detail, or decorative texture
```

Repeat the single-image constraints verbatim when iterating. Do not assume that reference screenshots imply a masonry layout; they show multiple examples, while the requested output is one example only.

## Adapt composition to ratio

- `1:1`: Center one compact vignette. Occupy roughly 48–68% of the canvas and preserve even breathing room.
- `3:4`: Use one vertically stacked action with a single focal point; never create poster sections.
- `4:3`: Use one horizontal relationship between two objects or a hand and an object.
- `9:16`: Extend one continuous vertical gesture or object; never simulate a story strip or multiple panels.
- `16:9`: Widen one relationship and use calm negative space; never fill the width with repeated icons.

## Control the visual language

Enforce all of these:

- one perfectly uniform, flat, low-saturation background with no lighting effects, gradients, vignettes, or tonal variation;
- mostly three colors: background, warm off-white, and near-black;
- black lines with rounded ends and a visible hand-drawn wobble;
- simple off-white 2D silhouettes with slightly uneven hand-cut contours but no physical paper depth or shadow;
- irregular but intentional spacing and asymmetry;
- simplified hands with looped fingers when interaction is useful;
- no realistic anatomy, perspective, texture, or dimensional rendering;
- no perfectly geometric corporate icon style.

Read [references/visual-language.md](references/visual-language.md) when matching the palette, line character, density, or failure modes.

Set the icons before generation when the brief explicitly calls for a
functional symbol or a real AI integration mark. Follow
[references/icon-library.md](references/icon-library.md); never use emoji,
dingbat glyphs, or icon fonts as shortcuts. The default no-logo and no-UI rule
still applies unless the user specifically requests an integration context.

## Generate and verify

Generate one file per requested image. For a batch, issue one generation per concept and save each result as an independent file. A gallery may be created only as a separate QA index and must never replace the individual outputs.

For FAL, save the approved prompt to a text file and submit or resume exactly
one persisted task per requested image. Replace the sample reference pair with
the 2–4 references selected for the current concept:

```bash
node scripts/generate.mjs \
  --prompt-file <prompt.txt> \
  --references references/style-references/ref-02-slider-hand.png,references/style-references/ref-04-hands-paper.png \
  --output <raw-image.webp> \
  --task <image.fal-task.json> \
  --size <ratio-preset>
```

The current request must authorize a new paid task. Reuse the same task path to
resume; never delete a failed task record or submit a replacement without new
user approval.

Preserve the raw generation, then normalize it to the strict three-color reference look:

```bash
python3 scripts/flatten_style.py <raw-image> <final-image> --background <chosen-hex> --ratio <requested-ratio>
```

This deterministic step center-crops to the exact requested ratio, then maps soft model tonality to near-black ink, warm off-white shapes, and the chosen flat background. Use the flattened file as the final deliverable. Do not use it when the user explicitly requests texture, gradients, or more than the reference style's three-color language.

Check every result:

1. It is one standalone image, not a collage or multi-panel layout.
2. Its aspect ratio matches the request.
3. It communicates one idea with 2–4 elements.
4. It uses exactly flat muted background, warm off-white shapes, and loose near-black lines after normalization.
5. It contains no unrequested text, card frame, title, date, UI, logo, or watermark.
6. It does not look photorealistic, 3D, glossy, or vector-perfect.

Run `python3 scripts/check_output.py <image> --ratio <ratio>` for file-integrity and ratio validation. Visually inspect style; the script cannot judge metaphor quality or line character.

For a manifest-driven batch, run:

```bash
python3 scripts/validate_suite.py <manifest.json> <images-directory> --bundle-root . --output <qa-report.json>
```

If a result fails, name the visible failure and regenerate with one targeted correction. Do not weaken the single-image rule during iteration.

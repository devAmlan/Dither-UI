# Icon library

This Skill normally creates one conceptual illustration without UI or logos.
Use this reference only when the brief explicitly needs a functional symbol or
a real AI integration mark. Never use emoji, Unicode dingbats, or an icon font
as an icon or decorative shortcut.

## Lucide geometry

Use Lucide's 24-unit view box as a semantic scaffold. In HTML or SVG output,
keep `stroke="currentColor"`, `stroke-width="2"`, rounded caps, and rounded
joins. In a generated raster illustration, redraw the same geometry with the
Skill's loose felt-tip wobble instead of preserving mechanically perfect paths.

```svg
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
  aria-hidden="true">
  <!-- Paste one path group from the table below. -->
</svg>
```

| Meaning | Pasteable Lucide path group | Typical use |
| --- | --- | --- |
| Lock | `<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>` | Privacy or protection |
| Sliders | `<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="1" x2="7" y1="14" y2="14"/><line x1="9" x2="15" y1="8" y2="8"/><line x1="17" x2="23" y1="16" y2="16"/>` | Selection or configuration |
| Arrow right | `<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>` | Direction or progress |
| Link | `<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>` | Connection or collaboration |

Lucide is available under the ISC license. See
[third-party-notices.md](third-party-notices.md).

## LobeHub brand marks

Use LobeHub's `@lobehub/icons` or `@lobehub/icons-static-svg` only when the
image describes a real model or product integration. Use the monochrome
`fill="currentColor"` form, keep the official geometry, and place a visible
product-name label beside the mark. Do not recolor a provider mark, use it as
decoration, or turn it into the fictional product's logo.

Brand marks are excluded by default because this Skill's normal output has no
logos or UI. Their inclusion always requires an explicit integration context.

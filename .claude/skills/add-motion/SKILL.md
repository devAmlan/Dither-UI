---
name: add-motion
description: Apply DitherUI's standard motion/micro-interaction patterns (springs, shared layoutId highlights, confirm-then-close, staggered entrances, press/hover feedback, crossfades) to a component or block. Use whenever building or reviewing a new component/block, since animation is default in this repo, not an add-on.
---

# Add motion (default, not an add-on)

DitherUI's premise is "Animated React sections" — every new component or block ships with deliberate motion the first time, unasked. A static version is only acceptable as an explicit "basic UI first" pass, and must still get animated in the same conversation once its shape is approved.

Work through this checklist for every new component/block:

- **State transitions** (selection, open/close, tab switch, hover, disabled): never instantly swap classes/text. Use `type: "spring"` (framer-motion) for anything that moves/scales; a quick tween for opacity-only fades.
- **Shared sliding highlights**: reuse the `layoutId` technique for "one active thing among several" — see the sidebar active-tab pill in `app-sidebar.tsx`, model-menu selection, theme-card ring, time-slot highlight in `booking-scheduler.tsx`. Don't invent a new highlight style.
- **Confirm-then-close**: for destructive/save/submit actions inside a `Dialog`, reuse the `ActionSwapButton` pattern (idle label → confirmation label → dialog closes ~900ms after the confirmation is visible, before its `resetAfter`). See `src/pages/blocks/dialog-blocks.tsx` for four examples.
- **List/grid entrance**: staggered `initial`/`animate` with `staggerChildren` for chips, menu items, time slots, etc. — not everything popping in at once.
- **Press/hover feedback**: `whileTap`/`whileHover` (framer) for one-off interactive elements; plain CSS (`active:scale-95`, `transition-colors`) for repeated/many-instance elements (calendar day cells, table rows) where mounting a `motion` component per instance is wasteful.
- **Section/tab crossfades**: `AnimatePresence mode="wait"` keyed by the active tab/month/step — see `component-doc-section.tsx`, `install-section.tsx`, and the Profile Settings block.

If this component/block has a docs-page code string (`code`/`usageCode` props in [new-component-page](../new-component-page/SKILL.md) or [new-block](../new-block/SKILL.md)), keep it byte-for-byte in sync with the real file, animation included — edit both together, never one without the other.

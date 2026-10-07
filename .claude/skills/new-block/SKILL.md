---
name: new-block
description: Add a new "block" (a real-world composition of existing DitherUI components) under src/pages/blocks/. Use when the user asks to add/create a block, a recipe page, or a composed section like a dialog/schedule/auth/card block.
---

# New block

Blocks are copy-paste recipes composed from existing `components/ui` and `components/motion-*` pieces — they are **not** new primitives and never get their own entry in `components/ui`. Follow `src/pages/blocks/dialog-blocks.tsx` or `schedule-blocks.tsx` for structure.

## Steps

1. Pick (or create) `src/pages/blocks/<category>-blocks.tsx`. A single blocks page can hold multiple `ComponentDocSection`s — one per block — separated by `<Separator />`.
2. Build each block purely out of existing components; don't add new low-level primitives to make a block work.
3. Wire the route in `src/routes.tsx` under a `/blocks/<category>-blocks` path (see the `DialogBlocksPage`/`ScheduleBlocksPage` imports and `createRoute` calls near the top of the file for the exact pattern), and add it to the router tree.
4. Group it under "Blocks" in `src/components/app-sidebar.tsx`.
5. Animate every block by default — see the [add-motion](../add-motion/SKILL.md) skill, especially confirm-then-close (`ActionSwapButton`), staggered list/grid entrance, and shared `layoutId` highlights, which show up constantly in blocks.
6. Verify with `tsc -b` / `pnpm lint` — never start the dev server (see project memory: no dev server).

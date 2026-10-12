# Dither UI — Props Audit

_Last updated: 2026-10-10 · Files audited: 87 in `src/components/ditherui` · Open: P0 0 / P1 4 groups / P2 2 groups_

Scope: `src/components/ditherui` only. Method: `scripts/inventory.mjs` heuristics, then reading source. **Verified** = read in source. **Scanner-confirmed** = the scanner condition is exact (e.g. no `...props` and no native props type) but I did not open every file.

## Conventions (from Phase 0)
- React version / ref style: React 19.2 — `ref` is a normal prop (flows through `React.ComponentProps<"x">`); no `forwardRef` needed.
- Class merge helper: `cn()` from `@/lib/utils`.
- Variant system: `class-variance-authority` is installed; ditherui components mostly use hand-rolled unions/maps, not cva.
- Canonical size scale: **no clear one.** String sizes use `"default" | "sm" | "lg"` (shadcn style, majority) but several components take a **number in px** (`Loader`, `DitherAvatar`, `DitherOrb`); the standard suggests `xs..xl`.
- Canonical variant names: not consistent across components.
- Polymorphism (`asChild` vs `as`): `asChild` appears in 3 files (pickers, multi-select); no library-wide choice.
- Icon prop pair: none standardized.
- State hook: none — no shared `useControllableState`.
- Docs / demo / registry: `src/pages/components/ditherui/<name>.tsx`, `src/routes/docs.components.<name>.tsx`, `src/lib/docs-nav.ts`, `src/components/section-previews.tsx`.
- Open decisions for the user:
  1. Size scale: keep `default|sm|lg` (matches the shadcn wrappers) or move to `sm|md|lg`? Do number sizes (`size={24}`) stay as a separate "pixel" convention for canvas/loader components?
  2. Add a shared `useControllableState` hook (`src/lib/use-controllable-state.ts`) for batch 3?
  3. `asChild` or `as` for polymorphism?

## Summary

| Finding | Rule | Sev | Count | Basis |
|---|---|---|---|---|
| Closed props type: no `...props` spread and no native props type | U2 (also blocks U3 ref) | P0 | 39 | Scanner-confirmed; 11 read |
| No `className` merge | U1 | P0 | 3 | Scanner-confirmed |
| Stateful, no `default*` / controlled API | §3 | P1 | 37 → 6 open | Batch 3 triaged all 37: 20 fixed, 11 are internal animation/hover/demo state (not API), 6 deferred (see Batch 3 notes) |
| Action components missing `disabled`/`variant`/`size`/`loading` | Action | P1 | 11 | See Action section |
| Hardcoded colors | U4 | P1 | 14 | Scanner lead; some intentional |
| Animated, no prop to turn motion off | U10 | P2 | 49 | Reduced-motion itself is already global via `MotionConfig reducedMotion="user"`; only the prop is missing |
| No exported `XProps` type | U5 | P2 | 21 | Scanner-confirmed |
| No `data-slot` | U7 | P2 | 40 | Scanner-confirmed |

False positives dropped: `visible` / `kind` flagged as non-canonical names (framer variant keys and a data field, not props); "no ref" on files whose props type already extends `ComponentProps` (ref flows in React 19).

## Fix batches
1. Batch 1 — U1/U2 on every component (add `React.ComponentProps<"root">`, `...props`, `className` last)
2. Batch 2 — Action P1s (`disabled`, `loading`, `variant`/`size`; defaults preserve today's look)
3. Batch 3 — controlled + uncontrolled for Form/Choice/Overlay/Disclosure (needs the hook decision)
4. Batch 4 — Effect/Animated tunables and `animated={false}`
5. Batch 5 — P2: export Props types, `data-slot` / `data-state`

## Findings

### P0 · U2 — closed props types (39) — additive, non-breaking
Add `& React.ComponentProps<"<root>">`, spread `...props` on the root, `className` last:
- [x] agent-run-approval.tsx
- [x] combobox.tsx
- [x] skeleton-reload-card.tsx
- [x] agent-run.tsx
- [x] chart-gallery-card.tsx
- [x] morph-dropdown-menu.tsx
- [x] motion-calendar.tsx
- [x] motion-color-picker.tsx
- [x] motion-date-picker.tsx
- [x] motion-time-picker.tsx
- [x] multi-select-blur.tsx
- [x] multi-select.tsx
- [x] room-booking-card.tsx
- [x] bar-chart-skeleton.tsx
- [x] model-selector.tsx
- [x] morph-select.tsx
- [x] motion-split-button.tsx
- [x] model-selector-dialog.tsx
- [x] morph-people-picker.tsx
- [x] motion-mention-input.tsx
- [x] motion-pagination.tsx
- [x] striped-step-area-chart.tsx
- [x] agent-code-block.tsx
- [x] agent-inline-diff.tsx
- [x] avatar-stack.tsx
- [x] basic-bar-chart.tsx
- [x] chart-story-card.tsx
- [x] crosshatch-area-chart.tsx
- [x] crosshatch-bar-chart.tsx
- [x] diagonal-stripe-bar-chart.tsx
- [x] dual-axis-bar-chart.tsx
- [x] faq-accordion.tsx
- [x] linear-area-chart.tsx
- [x] motion-icon-transition.tsx
- [x] motion-select.tsx
- [x] step-area-chart.tsx
- [x] striped-solid-bar-chart.tsx
- [x] dither-avatar.tsx
- [x] logo-marquee.tsx

### P0 · U1 — no className (3)
- [x] skeleton-reload-card.tsx — SkeletonReloadCard
- [x] chart-gallery-card.tsx — ChartGalleryCard
- [x] apple-logo-icon.tsx — AppleLogoIcon (false positive: spreads native svg props, which carry `className`)

### P1 — Action components
- [x] arrow-fill-button.tsx: no disabled, no variant, no size
- [x] bevel-button.tsx: no variant, no size
- [x] blur-hover-button.tsx: no disabled, no variant, no size
- [x] emboss-button.tsx: no variant, no size
- [x] glass-button.tsx: no disabled, no variant
- [x] gradient-button.tsx: no disabled, no variant
- [x] stitched-button.tsx: no variant, no size
- [x] motion-split-button.tsx: no size
- [x] action-swap-button.tsx: no disabled, no variant, no size
- [x] dither-button.tsx: no variant
- [x] motion-button.tsx: no variant

Batch 2 outcome: all 11 gained `size` (`sm|md|lg`, `default` kept as a deprecated alias on gradient/glass/motion-button) and `loading` (spinner + `disabled` + `aria-busy`); press/hover motion is off while disabled or loading. `variant` is **not** added to the bespoke styled buttons (bevel, emboss, stitched, arrow-fill, blur-hover, gradient, glass): each is a single visual style whose `color`/`from`/`to` props already cover theming. `disabled` already worked through the native-props spread. `fullWidth` and `asChild` skipped: `className="w-full"` covers the first, and motion elements make `asChild` awkward.

### P1 — Hardcoded colors (U4)
- [ ] morph-dropdown-menu.tsx (2 literals)
- [ ] motion-color-picker.tsx (16 literals)
- [ ] model-selector.tsx (2 literals)
- [ ] morph-select.tsx (2 literals)
- [ ] blur-hover-button.tsx (2 literals)
- [ ] motion-dialog.tsx (3 literals)
- [ ] arrow-fill-button.tsx (3 literals)
- [ ] bevel-button.tsx (14 literals)
- [ ] emboss-button.tsx (24 literals)
- [ ] stitched-button.tsx (7 literals)
- [ ] glass-button.tsx (38 literals)
- [ ] gradient-button.tsx (2 literals)
- [ ] popover-morph.tsx (1 literals)
- [ ] prompt-composer.tsx (4 literals)
The skeuomorphic buttons (bevel, emboss, glass, stitched) may keep theirs deliberately; the rest should move to tokens, per `CLAUDE.md`.

### P2 — No exported Props type (21)
agent-run-approval.tsx, combobox.tsx, skeleton-reload-card.tsx, agent-run.tsx, chart-gallery-card.tsx, motion-calendar.tsx, motion-date-picker.tsx, motion-time-picker.tsx, room-booking-card.tsx, agent-flow.tsx, motion-dialog.tsx, ticket-flow-builder.tsx, apple-logo-icon.tsx, motion-command.tsx, motion-radio-group.tsx, motion-table.tsx, motion-accordion.tsx, motion-dropdown-menu.tsx, motion-skeleton.tsx, motion-tabs.tsx, motion-tooltip.tsx

## Changelog
- 2026-10-10 — Phases 0–3 done, no fixes applied yet.
- 2026-10-10 — **Batch 1 done** (U1/U2, 41 components): each now exports `XProps = XOwnProps & Omit<ComponentProps<root>, keyof XOwnProps>`, spreads `...props` on its root (the trigger for popover-based pickers) and merges `className` last. `tsc -b`, lint and build pass. Skipped: `ModelLogo`/`LevelGauge` (internal helpers), `apple-logo-icon` (already spreads). Added `src/lib/use-controllable-state.ts` for batch 3. Doc pages that embedded a hand-copied source string for an edited component now import the real file with `?raw` (color-picker, split-button, agent-inline-diff, avatar, code-block, mention-input, pagination, accordion[faq], select, icon-transition); `icon-transition`'s embedded copy had already drifted.
- Decisions recorded: size scale `sm|md|lg` (existing `default` kept as a deprecated alias), `asChild` for polymorphism, shared `useControllableState`.
- 2026-10-10 — **Batch 2 done** (Action): `size` + `loading` on arrow-fill, bevel, blur-hover, emboss, glass, gradient, stitched, split, dither, motion-button (action-swap inherits from motion-button). Defaults preserve today's look. Docs props tables updated; `button` docs page now imports motion-button via `?raw`. `tsc -b`, lint, build pass.
- 2026-10-10 — **Batch 3 done** (controlled + uncontrolled): all built on `useControllableState` (stable setter, supports updater functions).
  - `value` / `defaultValue` / `onValueChange` on: MotionCalendar, DatePicker, TimePicker (+ panel), Combobox, MultiSelect, MultiSelectBlur, SplitButton, ColorPicker, MorphPeoplePicker (chosen ids), FaqAccordion. Previously required `value` + `onValueChange` props are now optional, so existing usage keeps working.
  - `open` / `defaultOpen` / `onOpenChange` on: DatePicker, TimePicker, Combobox, MultiSelect, MultiSelectBlur, SplitButton, MorphDropdownMenu, MorphPeoplePicker, ReasoningTrail (default open), CommandMenu, ModelSelector, ModelSelectorDialog.
  - Others: `range` / `defaultRange` / `onRangeChange` on AiChartCard, `active` / `defaultActive` / `onActiveChange` on ActionSwapButton, `modelId` on ModelSelector(+Dialog).
  - Not an API gap (internal animation, hover or demo-run state): agent-run-approval, agent-run, skeleton-reload-card, bar-chart-skeleton, room-booking-card, agent-flow, blur-hover-button, striped-step-area-chart, agent-code-block, agent-task-list, logo-marquee, thinking-text, image-generation, dither-loader, citations, citations-numbered. `motion-accordion` already mirrors Radix's controlled/uncontrolled props.
  - Deferred: AIQuestionnaire (answers/step), PromptComposer / PromptStudio / PromptInput (demo-shaped state with hardcoded model lists), MentionInput (contentEditable, needs a `value` design). Docs props tables updated for every changed component; `command-menu` docs now import its source via `?raw`.
- 2026-10-10 — **Batch 4 done** (Effect/Animated): tunables and a way to stop motion, defaults unchanged.
  - Loader: `duration`, `paused`. LogoMarquee: `paused`. TextShimmer: `paused`, `asChild`. ThinkingText: `interval`, `paused`. PixelBurst: `count`, `distance`, `duration`, `animated` (its pure offset helper now takes count/distance as arguments). DitherOrb: `speed`, `paused`. DitherLoader: `interval`, `speed`, `paused`. DitherAvatar: `animated`. ImageGeneration: `duration`. Skeleton: `animated`.
  - Reduced motion was already covered globally (`MotionConfig`) or by the components' own hooks; the new props add an explicit off switch.
  - Not changed: IconTransition (already has duration/delay/blur), chart components (their bar/area animations aren't exposed as effects), DitherButton's pointer spot.
  - Docs props tables updated; `skeleton` and `agent-task-list` (TextShimmer) docs pages now import source via `?raw` (TextShimmer's embedded copy had drifted).
- 2026-10-11 — **Batch 5 done** (P2 sweep): `data-slot` added to the root of 33 components that lacked it (before `{...props}`, so a caller can override it); exported `XProps` types for every part of `agent-flow`, `ticket-flow-builder`, `apple-logo-icon`, `motion-radio-group`, `motion-table`, `motion-accordion`, `motion-tabs`, `motion-tooltip`, `motion-dialog`, `motion-dropdown-menu`.
  - Skipped on purpose: chart components (their `ChartContainer` root already sets `data-slot="chart"`; overriding it would lose that hook), and the dither/gradient/pie bar shapes (inner renderers, not roots).
  - Not done: `data-state` / `data-disabled` attributes (U8) and JSDoc on every non-native prop (U12) — left as follow-ups; the new props from batches 2–4 already carry JSDoc.
  - Docs: `accordion`, `dropdown-menu`, `radio-group`, `table`, `tabs`, `tooltip` and the Action Swap section of `button` now import their source via `?raw`. `dialog` still embeds a deliberately trimmed excerpt of `motion-dialog.tsx`.
- 2026-10-11 — **U8 (data attributes) done** for the components that own open/active state: `data-state="open|closed"` on SplitButton, MorphDropdownMenu, ModelSelector, ModelSelectorDialog, MorphPeoplePicker and ReasoningTrail; `data-state="active|idle"` on ActionSwapButton; `data-disabled` on SplitButton (disabled or loading). Popover-based pickers (date, time, combobox, multi-selects, color picker) already get `data-state` from Radix on their trigger, so nothing was added there. Still open: U12 (JSDoc on older props) and the deferred stateful components.
- 2026-10-11 — **Deferred stateful components done**: AIQuestionnaire (`value`/`defaultValue`/`onValueChange` for answers, `step`/`defaultStep`/`onStepChange`), PromptInput (`value`, `placeholder`, `models`, `model`, `onSend`; Enter or the send button fires `onSend` and clears the field), PromptComposer and PromptStudio (`value`, `model`, `onSend`). Docs props tables updated; `prompt-input` page now imports all three sources via `?raw`. **MentionInput stays deferred**: it is a contentEditable field, so a controlled `value` needs a text-plus-mentions shape and caret handling that should be designed first.
- 2026-10-11 — **U12 (JSDoc) done** for the public props types: 199 props across 62 files (internal helper types excluded). Wording is shared for obvious names (`className`, `onValueChange`, `onOpenChange`) and written per component otherwise. `switch`, `textarea` and `agent-task-list` docs now import source via `?raw`.
- Open: MentionInput `value`; hardcoded colors (U4) outside the deliberately skeuomorphic buttons.

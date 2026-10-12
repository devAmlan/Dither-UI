---
name: dither-ui-props-audit
description: Audit Dither UI components for missing or inconsistent props (size, variant, className, ref, rest-spread, disabled, controlled/uncontrolled state, slot styling, motion, a11y) against the library's prop standard, write a prioritized audit report, then apply fixes in safe, non-breaking batches. Use when asked to audit, standardize, or improve component props/APIs in Dither UI, or when creating a new component.
---

# Dither UI — Component Props Audit

Goal: every Dither UI component should be customizable **only by passing props** — no forking, no editing source. This skill finds what each component is missing and fixes it consistently.

Work in four phases. Do not skip Phase 0 or jump straight to editing.

## Phase 0 — Learn the library's existing conventions (read-only)

Before judging anything, find how the library already does things, so fixes match the house style rather than imposing a new one.

1. Find the components directory (commonly `components/ui`, `registry/`, `src/components`, or `packages/*/src`).
2. Read `package.json` for: React version (19+ means `ref` is a normal prop; <19 means `forwardRef`), `class-variance-authority`, `tailwind-merge`/`clsx`, Radix / Base UI, `motion` / `framer-motion`.
3. Open the 3 most complete-looking components and record in the report's **Conventions** section:
   - class merge helper (`cn()` path)
   - variant system (`cva` or hand-rolled maps)
   - size scale actually used (e.g. `sm | md | lg` vs `default | sm | lg | icon`)
   - variant names actually used
   - ref style (forwardRef vs ref-as-prop)
   - whether `asChild` / `Slot` is used
   - `data-slot` / `data-state` usage
   - where demos/docs/registry entries live
4. If the codebase is inconsistent (e.g. some use `md`, some `default`), pick the majority as canonical and note the minority as a finding. If there's no clear majority, **stop and ask the user** which to standardize on — this choice affects every component.

## Phase 1 — Inventory

Run the scanner for a quick heuristic map:

```bash
node <skill-dir>/scripts/inventory.mjs <components-dir> > prop-inventory.md
# or --json for machine-readable output
```

It flags likely gaps (no `className`, no rest spread, no ref, hardcoded colors, motion without reduced-motion handling, no exported Props type). It is regex-based: **treat it as a lead list, then confirm by reading the file**. Never report a gap you haven't verified in source.

## Phase 2 — Classify

Assign each component one category from `references/component-checklists.md` (Action, Form input, Choice, Overlay, Disclosure, Navigation, Display, Feedback, Layout, Data, Effect/Animated). Compound components (e.g. `Card`, `CardHeader`, `CardContent`) are audited as a group, but each exported part needs the universal props.

## Phase 3 — Audit and write the report

For each component, check:
1. **Universal rules** — `references/prop-standard.md` §1 (apply to every component, every exported part).
2. **Category checklist** — `references/component-checklists.md`.
3. **Consistency** — same concept, same prop name and same values across the whole library (§2 of the standard).

Write `PROPS_AUDIT.md` at the repo root using `references/audit-report-template.md`. Each finding gets:
- **P0** — blocks basic customization or breaks correctness: no `className`, no rest spread, no ref, broken controlled state, missing accessible name, focus trap missing in overlay.
- **P1** — expected library API missing: `size`, `variant`, `disabled`, `defaultValue`/`onValueChange`, slot classNames, reduced motion.
- **P2** — polish/consistency: naming drift, missing `data-*` attributes, missing JSDoc, defaults not documented.

Show the user the summary table and ask for go-ahead before Phase 4 unless they already said to proceed.

## Phase 4 — Apply fixes

Rules while editing:
- **Never break existing usage.** Don't rename or remove a prop outright. Add the new canonical prop, keep the old one working, mark it `/** @deprecated use X */`, and map it internally.
- **Defaults must preserve today's look.** A component that gains `size` must render identically when `size` is omitted.
- **Match Phase 0 conventions** (same `cn`, same `cva` style, same ref pattern).
- Put user `className` **last** in `cn()` so it overrides defaults.
- Spread `...props` onto the root DOM element (or the element that semantically receives HTML attributes, e.g. the `<input>` for an Input, then add `wrapperClassName`/`classNames` for the wrapper).
- Export the props type: `export type ButtonProps = ...` and the variants (`buttonVariants`) where cva is used.
- Batch by category (all form inputs together, etc.), 5–10 components per batch.
- After each batch: run typecheck (`tsc --noEmit` or the repo's script) and lint; update demos/docs/registry entries to show new props; tick findings off in `PROPS_AUDIT.md`.

Code patterns for the common fixes are in `references/prop-standard.md` §4.

## When creating a new component

Run Phase 2–3 on just that component before calling it done.

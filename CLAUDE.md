# DitherUI

Animated React sections and complete Next.js templates — polished, responsive, and ready to own. Goal: ship finished, drop-in sections/templates instead of building UI from scratch each time.

## Stack

- React 19 + TypeScript, built with Vite (`vite.config.ts` uses `@vitejs/plugin-react` + `@tailwindcss/vite`)
- Tailwind CSS v4 (imported via `@import "tailwindcss"` in `src/index.css`, no `tailwind.config.js`)
- TanStack Router (code-based, see `src/routes.tsx`) — routes: `/` (home), `/docs`
- shadcn/ui (`components.json`, style `radix-nova`, Radix primitives, Lucide icons, Geist font) — add components with `pnpm dlx shadcn@latest add <component>`; generated files land in `src/components/ui/`, don't hand-edit them beyond what shadcn itself writes
- Path alias `@/*` → `./src/*` (set in `tsconfig.json`, `tsconfig.app.json`, and `vite.config.ts`)
- ESLint flat config (`eslint.config.js`): `js.configs.recommended`, `typescript-eslint` recommended, `react-hooks`, `react-refresh` (disabled for `src/components/ui/**` since shadcn's pattern of exporting variants alongside components trips it)

## Commands

- `pnpm dev` — start dev server
- `pnpm build` — typecheck (`tsc -b`) then build
- `pnpm lint` — eslint
- `pnpm preview` — preview production build

## Code rules

- `===`/`!==` only, never `==`/`!=`.
- No `any`. Type props/state precisely; narrow `unknown` with type guards instead of casting.
- No free-floating string literals for variants/status/slugs — name them as a constant or a union type instead of restating the literal at each call site.
- No non-null `!`. Use optional chaining plus an explicit null check.
- No `console.log` in shipped code.
- Split a file before it grows unwieldy rather than after — 1000 lines on a shipped file is a cohesion failure, not a target; the number is a backstop, cohesion is the actual rule.
- Pure/utility functions take `Date.now()`/`Math.random()` as arguments instead of calling them internally, so they stay testable.
- Design values (color, spacing, radius, font) live only in `src/index.css`'s Tailwind/shadcn tokens — never a hardcoded hex/px in a component.
- Naming: files kebab-case (`motion-switch.tsx`), types/components PascalCase, variables/functions camelCase, constant objects `PascalCase as const`. Only prefix a function `useX` if it actually calls a React hook internally — otherwise `applyX`/`buildX`/`getX`/`handleX`.
- Before committing: `pnpm lint && pnpm build` (chained, not run as separate commands — a `&&` failure mid-chain is what stops a red lint from reporting a green exit code).
- If/when tests are added: assert bounds (output shape, a flag), never a wall-clock duration (`Date.now() - t < N`) — that's a statement about the machine, not the code, and only fails under CI load.

## Layout

- `src/main.tsx` — entry point, renders `RouterProvider`
- `src/routes.tsx` — route tree (root layout + `/` + `/docs`)
- `src/components/ui/` — shadcn-generated components
- `src/lib/utils.ts` — shadcn's `cn` re-export
- `src/index.css` — Tailwind + shadcn theme tokens
- `src/assets/` — static assets bundled by Vite
- `public/` — static assets served as-is (favicon, icons)

## Component doc page pattern

Every component (shadcn wrapper, motion component, or AI-agent component) gets a docs page under `src/pages/components/<name>.tsx`, wired into `src/routes.tsx` (import + `createRoute` under `docsRoute` + added to `docsRoute.addChildren([...])`) and linked from `src/components/app-sidebar.tsx`. This is the "basic UI" — the standard scaffold, not a one-off layout. Follow the existing pages (e.g. `src/pages/components/switch.tsx`, `table.tsx`) exactly:

```tsx
<div className="space-y-10">
  <Breadcrumb>...Components > <name></Breadcrumb>

  <ComponentDocSection
    title="..."
    description="..."
    component="<kebab-case-slug>"
    code={componentSourceAsString}      // full source of the component file
    filename="components/<file>.tsx"
    usageCode={exampleUsageAsString}    // minimal usage snippet
    props={propsTable}                  // [{ name, type, default }]
    renderPreview={() => (...)}         // live demo
  />
</div>
```

`ComponentDocSection` (`src/components/component-doc-section.tsx`) supplies the preview/code tabs and device switcher — don't build a custom preview toggle. When asked to "just create the page and basic UI first, preview later," still use this full scaffold; keep `renderPreview` minimal/static for now and come back to make it richer (animated, interactive) in a later pass.

## Animation & micro-interactions are default, not an add-on

DitherUI's whole premise is "Animated React sections" — every new component or block ships with deliberate motion and micro-interactions the first time, without being asked. A static version is only acceptable as an explicit "basic UI first" pass (see above), and should still get animated in the same conversation once the shape is approved.

Concretely, for every new component/block, think through:

- **State transitions** — selection, open/close, tab switch, hover, disabled: don't just swap classes/text instantly. Use a spring (`type: "spring"`) for anything that moves/scales, a quick tween for opacity-only fades.
- **Shared sliding highlights** — reuse the `layoutId` technique for "one active thing among several" (sidebar active-tab pill in `app-sidebar.tsx`, model-menu selection, theme-card ring, time-slot highlight in `booking-scheduler.tsx`) instead of inventing a new highlight style per component.
- **Confirm-then-close** — for destructive or save/submit actions inside a `Dialog`, reuse the `ActionSwapButton` pattern (idle label → confirmation label → dialog closes after the confirmation is visible, ~900ms before its `resetAfter`). See `src/pages/blocks/dialog-blocks.tsx` for four examples.
- **List/grid entrance** — staggered `initial`/`animate` with `staggerChildren` for chips, menu items, time slots, etc., not everything popping in at once.
- **Press/hover feedback** — `whileTap`/`whileHover` (framer) for one-off interactive elements; plain CSS (`active:scale-95`, `transition-colors`) for repeated/many-instance elements (calendar day cells, table rows) where mounting a `motion` component per instance is wasteful.
- **Section/tab crossfades** — `AnimatePresence mode="wait"` keyed by the active tab/month/step, matching the pattern already used in `component-doc-section.tsx`, `install-section.tsx`, and the Profile Settings block.

When embedding a component's source as a docs-page code string (the `code`/`usageCode` props), keep it byte-for-byte in sync with the real component file, animation included — the two are edited together, never one without the other.

## Blocks

Real-world compositions of existing components live under `src/pages/blocks/<category>-blocks.tsx` (e.g. `dialog-blocks.tsx`, `schedule-blocks.tsx`), wired into `routes.tsx` under a `/blocks/...` path and grouped under "Blocks" in `app-sidebar.tsx`. A blocks page can hold multiple `ComponentDocSection`s (one per block) separated by `<Separator />`. Blocks are copy-paste recipes, not new primitives — they compose existing `components/ui` and `components/motion-*` pieces, and don't get their own entry in `components/ui`.

## Skills

`.claude/skills/` packages the three patterns above as invokable skills: `new-component-page`, `new-block`, `add-motion`. Use them (or follow the sections above directly) instead of improvising a different scaffold.

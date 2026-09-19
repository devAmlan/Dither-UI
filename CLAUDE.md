# MorphUI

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

No sections/templates built yet beyond the docs component pages — routing and shadcn/ui are the foundation.

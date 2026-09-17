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

No sections/templates built yet — routing and shadcn/ui are the foundation.

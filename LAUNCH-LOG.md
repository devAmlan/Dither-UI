# Pre-launch log

The site ships without auth, payments, pricing, the AI Agents pages or any premium (All-Access) content.
One flag controls all of it: `PreLaunch` in `src/lib/launch-flags.ts`. Every gated spot is tagged `// PRE-LAUNCH:` in the code, so `grep -rn "PRE-LAUNCH" src scripts` lists them.

## What is gated

| Where | Pre-launch behaviour |
|---|---|
| `src/lib/launch-flags.ts` | The flag, the hidden-path list (`/login /signup /profile /welcome /pricing /ai-agents /docs/agents /docs/ai-agents`) and `isHiddenPreLaunch()`. Premium docs pages/sections come from `src/lib/access-tiers.ts`. |
| `src/routes/__root.tsx` | Hidden paths and premium docs pages throw `notFound()`. The session lookup is skipped, so nobody is signed in. |
| `src/routes/api.auth.$.ts`, `src/routes/api.webhooks.dodo.ts` | Return 404. |
| `src/server/premium-source.ts` | `getPremiumSource` returns null. |
| `src/lib/docs-nav.ts` | `docsNav` is filtered: no AI Agents group, no premium pages. The full list is `fullDocsNav`. This feeds sidebar, search, galleries, home sections. |
| `src/components/component-doc-section.tsx` | Premium sections on Mixed pages render nothing instead of a lock. |
| `src/index.css` | Drops divider lines left behind by hidden sections (`[data-pre-launch]`). |
| `src/components/root-document.tsx` | No promo banner. Sets `data-pre-launch`. |
| `src/components/site-header.tsx`, `src/pages/docs.tsx` | No Pricing link, AI Agents entry, Get All-Access button or Sign in. |
| `src/components/home-hero.tsx` | Hero showcase is Analytics Tracker (free) instead of Agent Flow (premium, 404). Optional: swap back on launch day. |
| `src/components/home-bento.tsx`, `home-daily-drops.tsx` | No AI Agents section or count; bento tiles that link to hidden pages are dropped. |
| `src/router.tsx`, `src/components/root-document.tsx` | The landing page opens at the top on refresh (scroll restoration off for `/`, plus an early script setting `history.scrollRestoration = "manual"`). Permanent, not pre-launch. |
| `src/components/home-footer.tsx`, `home-hero.tsx`, `home-daily-drops.tsx`, `home-faq.tsx` | No pay CTA, pricing section, "pay once" line, or the three FAQs about All-Access/free plan; no Pricing and AI Agents footer links. |
| `src/pages/docs-installation.tsx`, `docs-ai-agents.tsx` | No API-key step or key errors; no MCP-for-members section. |
| `scripts/build-registry.ts` | `public/sitemap.xml` and `public/llms.txt` (both generated at build) leave out hidden pages and premium items. The registry itself is still built from the full nav, so premium source stays blanked from the bundle. |

**All components are free for now.** `AllComponentsFree` in `src/lib/access-tiers.ts` makes every docs page and section free, so none of the premium gating above hides anything, and the registry/`llms.txt`/sitemap include everything. Set it to `false` to bring back the All-Access tiers (the tier tables are untouched). The AI Agents index and guide pages stay hidden by the pre-launch path list.

Installation page: npm/pnpm/yarn/bun tabs (`src/components/package-manager-command.tsx`, choice shared and remembered via `src/lib/package-manager.ts`). While `AllComponentsFree` is true, `components.json` has no Authorization header (`src/lib/registry-snippets.ts`), because the CLI errors when its env var is unset; the API-key step and key errors show only when `PreLaunch` and `AllComponentsFree` are both false.

Decisions: Auth Blocks stays live (UI recipes, not real auth). Feedback Blocks is fully free (both blocks) via `src/lib/access-tiers.ts`; this one is permanent, not pre-launch. `/api/access`, API keys and the MCP worker were left alone.

## Launch-day checklist

1. Dodo: business verification approved. Put the **live** `pdt_…` product ID in `.env.production` (`VITE_DODO_PRODUCT_ID`, `VITE_DODO_MODE=live`).
2. Worker secrets (Settings → Variables and secrets): `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL=https://ditherui.dev`, `GITHUB_CLIENT_ID/SECRET`, `GOOGLE_CLIENT_ID/SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`, live `DODO_WEBHOOK_SECRET`.
3. OAuth callbacks: `https://ditherui.dev/api/auth/callback/github` and `/google`. Dodo live webhook: `https://ditherui.dev/api/webhooks/dodo`.
4. `wrangler d1 migrations apply ditherui --remote`.
5. Set `PreLaunch = false` in `src/lib/launch-flags.ts`.
6. `pnpm lint && pnpm build`, then push. The build regenerates the sitemap and llms.txt with everything back.
7. Check: `/pricing`, `/login`, a premium page and `/docs/agents` load; the checkout button reaches Dodo.

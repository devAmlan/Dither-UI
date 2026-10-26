# Launch log

The pre-launch switch is gone: auth, payments, pricing and premium content are live in the code. This file keeps the setup checklist for a fresh environment.

## Environment checklist

1. Dodo: business verification approved. Put the **live** `pdt_…` product ID in `.env.production` (`VITE_DODO_PRODUCT_ID`, `VITE_DODO_MODE=live`).
2. Worker secrets (Settings → Variables and secrets): `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL=https://ditherui.dev`, `GITHUB_CLIENT_ID/SECRET`, `GOOGLE_CLIENT_ID/SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`, live `DODO_WEBHOOK_SECRET`.
3. OAuth callbacks: `https://ditherui.dev/api/auth/callback/github` and `/google`. Dodo live webhook: `https://ditherui.dev/api/webhooks/dodo`.
4. `wrangler d1 migrations apply ditherui --remote` (includes `0002_device_code.sql`, needed for agent sign-in).
5. `pnpm lint && pnpm build`, then `pnpm deploy`.
6. Check: `/pricing`, `/login`, a premium page load, the checkout button reaching Dodo, and the agent device flow (`POST /api/auth/device/code`).

Free vs paid is the tier table in `src/lib/access-tiers.ts` (`pageAccess` and `freeSections`).

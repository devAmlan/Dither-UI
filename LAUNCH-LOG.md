# Launch log

DitherUI is free and open source (MIT). There are no payments, plans or API keys. This file keeps the setup checklist for a fresh environment.

## Environment checklist

Sign-in is switched off (search the repo for `AUTH DISABLED`). The auth secrets in step 1 and the callbacks in step 2 are only needed if you restore it.

1. Worker secrets (Settings → Variables and secrets): `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL=https://ditherui.dev`, `GITHUB_CLIENT_ID/SECRET`, `GOOGLE_CLIENT_ID/SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`.
2. OAuth callbacks: `https://ditherui.dev/api/auth/callback/github` and `/google`.
3. `wrangler d1 migrations apply ditherui --remote`. The `purchase`, `api_key` and `device_code` tables are retired; they stay so past payment records are not lost.
4. `pnpm lint && pnpm build`, then `pnpm deploy`. The MCP server is switched off (search the repo for `MCP DISABLED`).
5. Check: a component page's Code tab, and `pnpm dlx shadcn@latest add https://ditherui.dev/r/agent-flow.json`.

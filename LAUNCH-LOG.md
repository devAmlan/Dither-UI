# Launch log

DitherUI is free and open source (MIT). There are no payments, plans or API keys. This file keeps the setup checklist for a fresh environment.

## Environment checklist

1. Worker secrets (Settings → Variables and secrets): `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL=https://ditherui.dev`, `GITHUB_CLIENT_ID/SECRET`, `GOOGLE_CLIENT_ID/SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`.
2. OAuth callbacks: `https://ditherui.dev/api/auth/callback/github` and `/google`.
3. `wrangler d1 migrations apply ditherui --remote`. The `purchase`, `api_key` and `device_code` tables are retired; they stay so past payment records are not lost.
4. `pnpm lint && pnpm build`, then `pnpm deploy` and `pnpm mcp:deploy`.
5. Check: `/login`, a component page's Code tab signed out, and `pnpm dlx shadcn@latest add https://ditherui.dev/r/agent-flow.json`.

# DitherUI

Animated React components, blocks and AI-agent pieces you copy, own and ship. Built with React 19, TanStack Start, Tailwind CSS v4 and shadcn/ui, deployed on Cloudflare Workers.

Live site and docs: https://ditherui.dev

## Use it

Everything is free and open source under the MIT license. No account or API key needed. Install any item with the shadcn CLI:

```bash
pnpm dlx shadcn@latest add https://ditherui.dev/r/<name>.json
```

Coding agents can use the MCP server at `https://mcp.ditherui.dev/mcp`. See `/docs/ai-agents` on the site.

## Develop

```bash
pnpm install
cp .env.example .env   # fill in the values, see below
pnpm dev               # http://localhost:5173
pnpm lint && pnpm build
```

- `pnpm build` first runs `pnpm registry`, which builds the shadcn registry (`public/r`), `llms.txt` and `sitemap.xml`.
- `pnpm deploy` builds and runs `wrangler deploy`. The MCP worker deploys separately with `pnpm mcp:deploy`.

### Environment

See `.env.example`. In production set secrets with `wrangler secret put <NAME>`.

| Variable | Purpose |
| --- | --- |
| `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` | Better Auth. `BETTER_AUTH_URL` is a single URL. |
| `AUTH_EXTRA_ORIGINS` | Optional, comma-separated extra origins for local dev ports. |
| `GITHUB_CLIENT_ID/SECRET`, `GOOGLE_CLIENT_ID/SECRET` | Optional social sign-in. |
| `RESEND_API_KEY`, `EMAIL_FROM` | Magic-link email. |

The D1 database id in `wrangler.jsonc` must be replaced with your own (`wrangler d1 create ditherui`), then run `wrangler d1 migrations apply ditherui`.

## Project layout

See `CLAUDE.md` for the stack, code rules and the docs-page and block patterns.

## License

MIT, see `LICENSE`.

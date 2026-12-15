<div align="center">

<img src="public/favicon.svg" alt="DitherUI logo" width="72" height="72" />

# DitherUI

**Animated React components, blocks and AI-agent UI. Copy them, own them, ship them.**

[Website](https://ditherui.dev) · [Components](https://ditherui.dev/docs/components) · [Blocks](https://ditherui.dev/docs/blocks) · [AI agents](https://ditherui.dev/docs/agents) · [Report a bug](https://github.com/devAmlan/Dither-UI/issues)

[![License: MIT](https://img.shields.io/badge/license-MIT-24db94.svg)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-24db94.svg)](#contributing)

</div>

DitherUI is a [shadcn](https://ui.shadcn.com) registry of 100+ React components and blocks with motion built in. You install an item with the shadcn CLI, the source lands in your project, and from then on it is your code to edit.

It builds on shadcn/ui and Radix primitives rather than replacing them. Everything is free under the MIT license, with no account, API key or paid tier.

## Contents

- [What's inside](#whats-inside)
- [Quick start](#quick-start)
- [Customizing](#customizing)
- [Using it with coding agents](#using-it-with-coding-agents)
- [Local development](#local-development)
- [Project structure](#project-structure)
- [How the registry works](#how-the-registry-works)
- [Contributing](#contributing)
- [Deploying your own copy](#deploying-your-own-copy)
- [Support](#support)
- [License](#license)

## What's inside

| | Examples |
| --- | --- |
| **[Components](https://ditherui.dev/docs/components)** | Buttons, dialogs, selects, date and color pickers, tables, tabs, charts |
| **[AI-agent UI](https://ditherui.dev/docs/agents)** | Prompt inputs, model selectors, agent runs, reasoning trails, inline diffs, citations |
| **[Blocks](https://ditherui.dev/docs/blocks)** | Heroes, auth, dashboards, calendars, forms, FAQs, search, empty states |
| **[Dither Stack](https://ditherui.dev/dither-stack)** | Components with a dithered look: buttons, loaders, avatars, a voice orb |
| **[Free tools](https://ditherui.dev/tools)** | Browser tools for dither art, gradients, avatars, ASCII halftones and spring easing |

Every docs page has a live preview, the full source, a usage example and a props table.

## Quick start

You need a React project (Next.js, Vite, TanStack Start or similar) with Tailwind CSS v4 and shadcn/ui. If you don't have a `components.json` yet, run:

```bash
pnpm dlx shadcn@latest init
```

**1. Install a component by URL**

```bash
pnpm dlx shadcn@latest add https://ditherui.dev/r/switch.json
```

The CLI copies the source into `components/ditherui` and installs the packages it needs.

**2. Use it**

```tsx
import { Switch } from "@/components/ditherui/motion-switch"

export function Example() {
  return <Switch defaultChecked />
}
```

### Shorter install commands

To install by name instead of URL, register DitherUI once in your `components.json`:

```json
{
  "registries": {
    "@ditherui": "https://ditherui.dev/r/{name}.json"
  }
}
```

Then:

```bash
pnpm dlx shadcn@latest add @ditherui/switch
```

Each docs page shows the exact command for its item. To install without the CLI, pick **Manual** on that page and copy the source.

## Customizing

- **Theme:** colors, radius and fonts come from your Tailwind and shadcn tokens, so changing your theme restyles the components.
- **Code:** edit the installed files like any others in your project.
- **Updates:** nothing changes behind your back. Run the `add` command again to get the latest source; the CLI asks before overwriting your edits.

## Using it with coding agents

Any agent that can run the shadcn CLI can install DitherUI items. These help it find them:

- [`llms.txt`](https://ditherui.dev/llms.txt) lists every item with a short description.
- [`/r/index.json`](https://ditherui.dev/r/index.json) is the same list as JSON.
- Pages are served as Markdown to requests that send `Accept: text/markdown`.

An MCP server is coming soon. Its source is in [`mcp/`](mcp).

## Local development

This repository holds the components, the docs site and the registry.

**Requirements:** Node.js 22.13+ (or 24+) and [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/devAmlan/Dither-UI.git
cd Dither-UI
pnpm install
pnpm registry   # generates the files in public/r
pnpm dev        # http://localhost:5173
```

You don't need a `.env` file or a database to run the site.

> [!NOTE]
> On a fresh clone, `pnpm install` may end with `ERR_PNPM_IGNORED_BUILDS`. The packages are installed; pnpm is only reporting that it skipped their build scripts. You can carry on with the next command.

### Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server |
| `pnpm build` | Build the registry, typecheck, then build the site |
| `pnpm preview` | Preview the production build |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run the tests in `tests/` |
| `pnpm registry` | Regenerate the registry, `llms.txt` and `sitemap.xml` |
| `pnpm record <slug>` | Record a component preview as a video (needs the dev server and Playwright's Chromium) |

### Tech stack

[React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org), [TanStack Start](https://tanstack.com/start), [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev), [shadcn/ui](https://ui.shadcn.com) and [Radix](https://www.radix-ui.com), built with [Vite](https://vite.dev) and hosted on [Cloudflare Workers](https://workers.cloudflare.com).

### Environment variables

All of these are optional. To set any, run `cp .env.example .env` and fill in what you need.

| Variable | Purpose |
| --- | --- |
| `VITE_CF_ANALYTICS_TOKEN` | Cloudflare Web Analytics |
| `VITE_POSTHOG_KEY`, `VITE_POSTHOG_HOST` | PostHog analytics; off when the key is empty |
| `BETTER_AUTH_*`, `AUTH_EXTRA_ORIGINS`, `GITHUB_*`, `GOOGLE_*`, `RESEND_API_KEY`, `EMAIL_FROM` | Sign-in, which is currently switched off, so these have no effect |

## Project structure

```text
src/
├── components/
│   ├── ditherui/            DitherUI components
│   ├── ui/                  shadcn/ui primitives (generated)
│   └── *.tsx                Blocks and parts of the docs site
├── pages/
│   ├── components/ditherui/ Component docs pages
│   └── blocks/              Block docs pages
├── routes/                  File-based routes, one file per page
├── lib/                     Shared helpers; docs-nav.ts drives the sidebar and search
├── server/                  Server-only code
└── index.css                Tailwind setup and theme tokens
scripts/build-registry.ts    Builds the registry from the docs pages
mcp/                         MCP server (coming soon)
tests/                       Tests
```

## How the registry works

The docs pages are the source of truth. `pnpm registry` reads each `<ComponentDocSection>` in `src/pages`, follows the component's imports, and writes a shadcn registry item to `public/r/<name>.json`.

`public/r`, `public/llms.txt`, `public/sitemap.xml`, `src/lib/sub-page-meta.json` and `src/routeTree.gen.ts` are all generated, so don't edit them by hand.

To try an install from your local copy, build the registry with local URLs while `pnpm dev` is running:

```bash
SITE_URL=http://localhost:5173 pnpm registry
# then, in another project:
pnpm dlx shadcn@latest add http://localhost:5173/r/switch.json
```

## Contributing

Bug reports, fixes, docs improvements and new components are all welcome.

- **Found a bug or have an idea?** [Open an issue](https://github.com/devAmlan/Dither-UI/issues/new/choose).
- **Want to send code?** Read [CONTRIBUTING.md](CONTRIBUTING.md) for setup, checks, code guidelines and how to add a component.

Everyone taking part is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Deploying your own copy

The site runs on Cloudflare Workers. Before deploying a fork, edit `wrangler.jsonc`:

1. Change `name`, and replace the `ditherui.dev` route with your own domain (or remove `routes` to use a `workers.dev` address).
2. Create a database with `pnpm exec wrangler d1 create ditherui` and put its ID in `database_id`. It is only used by sign-in, so while that is off you can remove the `d1_databases` block instead.

To serve the registry from your domain, also change `SiteUrl` in `src/lib/site-links.ts`. Then:

```bash
pnpm exec wrangler login
pnpm run deploy
```

## Support

- **Bugs and ideas:** [GitHub issues](https://github.com/devAmlan/Dither-UI/issues)
- **Questions and updates:** [@indieninad on X](https://x.com/indieninad)
- **Security problems:** please don't open a public issue. Follow [SECURITY.md](SECURITY.md).

If DitherUI is useful to you, a star on GitHub helps other people find it.

## License

[MIT](LICENSE). You can use DitherUI in personal, client and commercial projects. Keep the license notice if you redistribute the source itself.

DitherUI builds on [shadcn/ui](https://ui.shadcn.com), [Radix](https://www.radix-ui.com), [Motion](https://motion.dev) and [Lucide](https://lucide.dev). Thanks to their maintainers.

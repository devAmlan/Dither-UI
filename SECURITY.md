# Security policy

## Reporting a vulnerability

Please don't open a public issue for a security problem. Send a private message to [@indieninad on X](https://x.com/indieninad) instead.

Include:

- the component, page or file affected
- steps to reproduce it, or a small example
- what an attacker could do with it

Please give us a chance to fix the problem before you share it publicly. Tell us if you'd like to be credited.

## What's covered

- Components and blocks in this repository
- The registry and website at [ditherui.dev](https://ditherui.dev)
- The MCP server source in `mcp/`

For a vulnerability in a dependency, such as Radix or Motion, report it to that project. Let us know too if it affects DitherUI.

## Supported versions

Fixes go into the `main` branch and the live registry. There are no older supported versions.

Components are copied into your project, so a fix doesn't reach you automatically. Run the `shadcn add` command again to get the latest source.

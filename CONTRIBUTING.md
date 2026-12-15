# Contributing to DitherUI

Thanks for helping out. Bug reports, fixes, docs improvements and new components are all welcome.

By taking part, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Reporting a bug or suggesting an idea

[Open an issue](https://github.com/devAmlan/Dither-UI/issues/new/choose) and pick a template. Search the existing issues first in case it's already there.

For a large change or a new component, please open an issue before you start so we can agree on the approach.

Don't report security problems in a public issue. See [SECURITY.md](SECURITY.md).

## Setting up

You need Node.js 22.13+ (or 24+) and [pnpm](https://pnpm.io/installation). Fork the repository, then:

```bash
git clone https://github.com/<your-username>/Dither-UI.git
cd Dither-UI
pnpm install
pnpm registry   # generates the files in public/r
pnpm dev        # http://localhost:5173
```

You don't need a `.env` file or a database. If `pnpm install` ends with `ERR_PNPM_IGNORED_BUILDS`, you can carry on: the packages are installed, and pnpm only skipped their build scripts.

The README covers the [commands](README.md#commands), [project structure](README.md#project-structure) and [how the registry works](README.md#how-the-registry-works).

## Sending a pull request

1. Create a branch from `main`, for example `fix/select-keyboard-focus`.
2. Make your change, keeping it to one topic.
3. Run the checks:

   ```bash
   pnpm lint && pnpm test && pnpm build
   ```

4. Open a pull request that says what changed and why. Add a screenshot or recording for visual changes.

Commit messages follow the `type: summary` style, such as `feat: add color picker` or `fix: close dialog on escape`.

## Adding a component

1. Create the component in `src/components/ditherui/<name>.tsx`.
2. Add its docs page in `src/pages/components/ditherui/<name>.tsx`, using `ComponentDocSection`. [`switch.tsx`](src/pages/components/ditherui/switch.tsx) is a good example to copy.
3. Add the route in `src/routes/docs.components.<name>.tsx`.
4. Add an entry to `src/lib/docs-nav.ts` so it appears in the sidebar and search.
5. Run `pnpm registry` and check that your item appears in `public/r`.

Blocks work the same way, using `src/pages/blocks/` and `src/routes/docs.blocks.<name>.tsx`.

## Code guidelines

- Include motion from the start: springs for movement, short fades for opacity.
- Use theme tokens from `src/index.css`, not hardcoded colors or sizes.
- Don't use `any` or non-null `!` in TypeScript.
- Keep browser-only APIs (`window`, `localStorage`) out of render, since pages render on the server.
- Name files in kebab-case and components in PascalCase.

[`CLAUDE.md`](CLAUDE.md) has the full rules and patterns, for both people and coding agents.

## License

By contributing, you agree that your work is released under the project's [MIT license](LICENSE).

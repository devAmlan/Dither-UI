// MCP DISABLED: coming soon. To restore the server, uncomment mcp/src/* and add the package.json scripts back:
//   "mcp:dev": "wrangler dev -c mcp/wrangler.jsonc"
//   "mcp:deploy": "wrangler deploy -c mcp/wrangler.jsonc"
//
// /** What an agent should know to build with DitherUI correctly; returned by the `get_guidelines` tool. */
// export const GUIDELINES = `# Building with DitherUI
//
// ## Install
// - Add the namespace once: components.json -> "registries": { "@ditherui": "https://ditherui.dev/r/{name}.json" }
// - Then: pnpm dlx shadcn@latest add @ditherui/<name>. Dependencies (other items, shadcn primitives, npm packages) install with it.
// - Files land in your own tree. They are yours to edit; there is no package to depend on.
//
// ## Stack the components assume
// - React 19, TypeScript, Tailwind CSS v4, shadcn/ui (radix-nova style, Radix primitives, Lucide icons), Framer Motion.
// - Path alias "@/*" -> "./src/*". Imports look like "@/components/ditherui/<file>" and "@/lib/utils".
// - Design values come from your shadcn theme tokens (--background, --foreground, --border, --chart-*...). Do not hardcode colors, spacing or radii.
//
// ## Using components
// - Call get_component first: it returns props, a usage snippet and the full source. Match the usage snippet instead of guessing props.
// - Many components support both controlled and uncontrolled state (value / defaultValue / onValueChange style props).
// - Motion is built in (springs for movement, tweens for opacity, shared layoutId highlights). Do not wrap components in extra animation, and keep their reduced-motion handling.
// - Components server-render: keep window, document and localStorage out of render paths.
// - Layout uses container queries (@container / @md:), so components adapt to their parent's width, not the viewport. Give them a width-constrained parent.
//
// ## Building UI with the library
// - Prefer composing existing items (blocks compose components) over writing new primitives.
// - Avoid the generic AI look: no indigo-to-purple gradient washes, no identical fade-in on everything, no rounded-2xl glassmorphism by default.
// - Items have a kind: component, agent (AI-app primitives) or block (compositions). Search by kind when you know what you need.
// `

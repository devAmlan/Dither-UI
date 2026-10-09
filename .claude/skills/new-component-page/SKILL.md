---
name: new-component-page
description: Scaffold a docs page for a new DitherUI component (shadcn wrapper, motion component, or AI-agent component) under src/pages/components/. Use when the user asks to add/create a component doc page, add a new component to the docs site, or wire up a component that needs a preview page.
---

# New component doc page

Every component gets exactly one docs page. Follow `src/pages/components/ditherui/switch.tsx` and `table.tsx` byte-for-byte in structure — don't invent a new layout.

## Steps

1. **Build/locate the component** itself first (e.g. `src/components/motion-<name>.tsx` or a `components/ui` wrapper).
2. **Create `src/pages/components/ditherui/<name>.tsx`**:
   ```tsx
   <div className="space-y-10">
     <Breadcrumb>...Components > <Name></Breadcrumb>

     <ComponentDocSection
       title="..."
       description="..."
       component="<kebab-case-slug>"
       code={componentSourceAsString}   // full source of the component file, as a template literal
       filename="components/<file>.tsx"
       usageCode={exampleUsageAsString} // minimal usage snippet
       props={propsTable}               // [{ name, type, default }]
       renderPreview={() => (...)}      // live demo
     />
   </div>
   ```
   - `code` must be a **verbatim copy** of the real component file's source, kept byte-for-byte in sync whenever the component changes (animation included).
   - Use `ComponentDocSection` (`src/components/component-doc-section.tsx`) for the preview/code tabs and device switcher — never build a custom toggle.
3. **Wire the route**: create `src/routes/docs.components.<name>.tsx` with `createFileRoute('/docs/components/<name>')({ component: <Name>Page })` (the Start plugin regenerates `src/routeTree.gen.ts` on the next dev/build run).
4. **Link it** from `src/components/app-sidebar.tsx` (add `{ title: "<Name>", url: "/docs/components/<name>" }` to the relevant group).
5. **Add the index-card preview**: register a small live demo for the component in the `previews` map in `src/components/section-previews.tsx`, keyed by the docs slug. Without it the Components index shows an empty card.
6. **Animate it now**, not later — see the [add-motion](../add-motion/SKILL.md) skill. A static preview is only OK for an explicit "basic UI first" request, and must still get animated in the same conversation once approved.
7. Verify with `tsc -b` / `pnpm lint` — never start the dev server (see project memory: no dev server).

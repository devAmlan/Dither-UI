# DitherUI — Product Plan

Last updated: 2026-09-25

## 1. What DitherUI is for

A drop-in library of animated React/Next.js sections, components, and AI-app
primitives for people shipping alone or in a two-person team — indie
hackers, freelance devs, solo designers-who-code. The job to be done: go
from blank page to a polished, motion-correct landing page or SaaS dashboard
in an afternoon, without hiring a motion designer and without the result
looking like every other AI-scaffolded app.

Not the goal: a fully themeable enterprise design system, a Figma-first
component spec, or maximal configurability. Every prop that exists should
earn its keep for someone shipping solo.

## 2. What "no AI slop" means here, concretely

"AI slop" UI has a recognizable fingerprint. DitherUI's job is to not have
it. Concrete tells to actively avoid, and what DitherUI does instead:

| Slop tell | DitherUI default |
|---|---|
| Indigo→purple/pink gradient on every hero and button | Restrained palette driven by shadcn tokens in `src/index.css`; gradients used sparingly and only where they're load-bearing (e.g. `gradient-button.tsx`), not as a background wash |
| Everything fades/slides in identically, same 0.3s ease-out | Motion is differentiated by what's happening: springs for anything that moves/scales, tweens for opacity-only, staggered entrance for lists, `layoutId` for shared highlights — see `add-motion` skill |
| Instant state changes underneath the "polish" (the animation is cosmetic, not felt) | State transitions themselves are animated — toggle thumbs, active-tab pills, confirm-then-close — not just page-load flourishes |
| Generic rounded-2xl-shadow-xl-glassmorphism-everywhere | shadcn `radix-nova` tokens + Geist font as the one consistent voice; glass/gradient treatments (`glass-button.tsx`) are a named variant, not the default |
| Copy-paste stock icons in circles, fake avatars, fake "Trusted by" logos | Blocks ship with realistic placeholder content and real icon usage (`@icons-pack/react-simple-icons` for actual brand marks in `connectors-card.tsx`), not generic clip-art |
| Components that only look right in the one screenshot they were designed for | Every doc page has a device switcher (`ComponentDocSection`) and gets checked at mobile width before shipping |
| "It compiles" as the bar | Every new component ships already wired into real usage (a docs page, a block) — nothing lands as a screenshot-only demo |

If a new component or block can be described as "looks like every AI
generated SaaS landing page," it doesn't ship as-is — see §8 pre-ship
checklist.

## 3. Current inventory (as of this plan)

### 3.1 Live — AI Agents (5)

Prompt Input, Agent Task List, Code Block, Inline Diff, Agent Console —
`src/pages/components/{prompt-input,agent-task-list,code-block,agent-inline-diff,agent-console}.tsx`.
`prompt-input.tsx` page also demos the `PromptComposer` and `PromptStudio`
variants; `code-block.tsx` page also demos `AgentCodeBlock` and
`ExpandableCode`.

### 3.2 Live — Components (24)

Button (incl. `GlassButton`/`GradientButton` variants), Avatar (incl.
`AvatarStack`), Select, Checkbox, Radio Group, Switch, Dialog, Tabs,
Popover, Accordion, Table, Icon Transition, Badge, Progress, Slider,
Textarea, Pagination, Toast, Command Menu, Combobox, Tooltip, Sheet,
Skeleton, Dropdown Menu — the last four close the §3.6 doc-page gap; the
other eight are new primitives from PLAN §5.1.

### 3.3 Live — Blocks (6)

Dialog, Schedule (uses `EventCalendar`), Auth (uses `SignupCard`,
`JoinCard`), Card (uses `AgentScoreCard`, `ConnectorsCard`,
`FramedPricingCard`, `MeetingCard`, `StatCardRow`), List (uses
`MorphList`), Calendar (uses `DateRangePicker`, `FullCalendar`).

### 3.4 Built but not shipped — the immediate backlog

Three blocks pages exist as working code but are commented out in
`routes.tsx` and `app-sidebar.tsx` (`// v2:`):

- **Text Blocks** (`text-blocks.tsx`) — uses `TextShimmer`, `AnnotatedText`, `PopoverMorph`
- **Profile Blocks** (`profile-blocks.tsx`) — uses `ProfileCard`, `ProfileCardTabs`
- **Dock Blocks** (`dock-blocks.tsx`) — uses `MagnifyingDock`

This is the highest-ROI item in this whole plan: zero new design work,
just verification + wiring. See §7.1.

### 3.5 Named but empty — a real gap, not an oversight

`app-sidebar.tsx` already has an **Animations** nav group with `items: []`.
Nothing has ever shipped into it. See §5.2.

### 3.6 shadcn primitives with source but no doc page

Resolved for Tooltip, Dropdown Menu, Sheet, and Skeleton (§5.1, shipped).
Remaining: `src/components/ui/{breadcrumb,input,label,separator,calendar}.tsx`
have no dedicated doc page — lower priority, each is mostly consumed inside
other components/blocks rather than reached for standalone.

## 4. Distribution model — this is a plan gap today

Right now DitherUI only exists as "browse the docs site and copy-paste."
shadcn/ui's actual product isn't the docs site, it's `pnpm dlx shadcn add
<url>` resolving against a registry — that's what makes it the thing indie
hackers reach for instead of a locked npm package. DitherUI should get the
same distribution, because the audience is the same audience:

- Add a `registry.json` (shadcn's registry schema) at the repo root and a
  `/r/<name>.json` endpoint per component/block (can be static files served
  from `public/r/` — no backend needed since Vite already serves `public/`
  as-is).
- Each entry lists its files, its `registryDependencies` (e.g. Prompt Input
  depends on `button`), and its npm `dependencies` (`framer-motion`,
  `date-fns`, etc.) so the CLI installs both in one shot.
- Once this exists, `pnpm dlx shadcn add https://ditherui.dev/r/prompt-input.json`
  drops working code into *any* Vite or Next.js project — this is also what
  makes §5.5 (Next.js parity) verifiable in CI instead of "looks fine in
  Vite, hope it works in Next."
- Docs-site "Copy code" stays as the zero-install path; the registry is the
  one-command path. Both read from the same source file, never two copies.

This is infrastructure work, not component work, but it's the difference
between "a nice component gallery" and "a tool indie hackers install."

## 5. What to build next

Ordered by leverage for the target user, not by difficulty.

### 5.1 Finish the primitives every indie SaaS needs (highest leverage) — shipped

All eight primitives below are live, plus doc pages for the four
already-built-but-undocumented ones. What shipped, in brief:

- **Toast** — `components/ui/sonner.tsx` (shadcn's Sonner wrapper, themed to DitherUI tokens), no extra motion layer needed since Sonner already springs.
- **Badge** — `components/motion-badge.tsx`: spring pop on mount/unmount, optional `onDismiss` chip.
- **Command Menu (⌘K)** — `components/motion-command.tsx`: cmdk + the animated `Dialog`, plus a ready `CommandMenu` component with a built-in global keyboard shortcut.
- **Combobox** — `components/combobox.tsx`: composes `popover-morph.tsx` + the new Command primitives; reuses cmdk's built-in `data-checked` check-icon reveal instead of reinventing it.
- **Slider** — `components/motion-slider.tsx`: thumb scales on hover/drag via a nested `motion.span` (kept off Radix's own positioned element, matching the dropdown-menu pattern).
- **Progress** — `components/motion-progress.tsx`: fill width animated with a spring instead of Radix's default CSS transition.
- **Textarea** — `components/motion-textarea.tsx`: auto-resizes as you type, with the height *change itself* springing rather than snapping.
- **Pagination** — `components/motion-pagination.tsx`: numbered pages with the same shared `layoutId` sliding-pill technique used in tabs/sidebar, paired with the Table doc page.
- **Tooltip / Dropdown Menu / Sheet / Skeleton doc pages** — `motion-tooltip.tsx` and `motion-sheet.tsx` are new (fast spring pop; directional spring slide-over); `motion-dropdown-menu.tsx` already existed and just needed a page; Skeleton got a CSS shimmer sweep (`--animate-shimmer` in `index.css`) instead of a flat pulse.

Original brief, for reference — every one of these was something a solo
builder hits in week one of any real product:

| Component | Why an indie hacker needs it |
|---|---|
| **Toast / notification** | Every form submit, every async action needs one. Currently nothing in DitherUI covers this at all. |
| **Badge** | Status pills (plan tier, "beta", online/offline) show up in every dashboard and pricing table. |
| **Command palette (⌘K)** | The single highest-perceived-craft feature a solo dev can add in an afternoon; Radix has no primitive for it, worth building on `cmdk`-equivalent patterns by hand or as a thin Radix Dialog composition. |
| **Combobox** (searchable select) | `select.tsx` covers a plain dropdown; anything with >10 options (country, timezone, model picker) needs search-to-filter. |
| **Slider** | Pricing calculators, usage limits, filters — common in the same landing/settings pages DitherUI already targets. |
| **Progress bar / ring** | Onboarding steps, checkout, file upload — pairs naturally with the AI components below (token usage). |
| **Textarea** (motion-aware) | Auth/contact/feedback forms; currently only `Input` exists as a shadcn primitive, no motion wrapper or doc page for either. |
| **Pagination** | Table doc page exists; nothing paginates it yet. |

Plus: give the four already-built-but-undocumented primitives
(Tooltip, Dropdown Menu, Sheet, Skeleton) a real doc page and sidebar entry
— they already exist in `components/ui`, several already have a
`motion-*` wrapper. This is wiring work like §7.1, not new design.

### 5.2 Fill the Animations category (currently empty)

This is a named top-level nav group with nothing in it — worth treating as
its own product surface: small, single-purpose motion primitives that
aren't full components, meant to be dropped into a hero or empty state.
`text-shimmer.tsx` already qualifies once Text Blocks ships (§7.1) and is
the natural first entry. Beyond that:

- **Number ticker** — animated count-up for stats/pricing (pairs with `StatCardRow`)
- **Marquee / logo cloud** — "trusted by" rows, scrolling testimonials, done with real motion instead of a static flex-wrap
- **Spotlight / glow card** — cursor-tracked highlight on a card border, a much-copied but rarely-well-done effect worth doing correctly (respecting `useReducedMotion`, no jank on scroll)
- **Reveal-on-scroll** — a single `useInView` + `motion` wrapper component, the most-reached-for landing-page animation
- **Magnetic button** — cursor-attraction micro-interaction for a hero CTA
- **Confetti / success burst** — the "it worked" moment for signup/checkout confirmations

Keep this category to primitives with one clear job, not composed
sections — those belong in Blocks.

### 5.3 Expand AI Components

The AI Agents group has the strongest start of any category (5 live +
composer/studio variants) — this is close to DitherUI's actual
differentiation, since almost no component library treats AI-app UI as a
first-class category. What a chat/agent-product builder still needs:

- **Chat message list** — streaming markdown + code-block rendering, distinct from the existing single-turn `Agent Console`
- **Reasoning / thinking trace** — collapsible "thinking..." panel, the pattern users now expect from any reasoning-model product
- **Tool-call card** — function name + args + result, collapsed by default, expands on click (distinct from `Inline Diff`, which is specifically a code-diff view)
- **Citation chip** — inline numbered reference with a hover preview card, for RAG/search products
- **Model picker** — dropdown with provider icon, context-window/price badges (composes `Combobox` from §5.1 once it exists)
- **Attachment dropzone** — drag-and-drop file/image input for a prompt composer
- **Message actions bar** — copy / regenerate / thumbs-up-down with the same confirm-then-close micro-feedback pattern used elsewhere
- **Usage / token meter** — thin progress bar (composes §5.1's Progress) for rate-limit or cost display

### 5.4 New Blocks — landing pages and dashboards are the two jobs

Indie hackers building in public need two kinds of page repeatedly: a
marketing landing page and an internal dashboard/settings area. Current
Blocks cover neither as a *category* (Card/List/Calendar/Schedule/Auth are
components-in-context, not page sections):

- **Landing blocks** — hero, feature grid, logo cloud, testimonial wall, FAQ (compose the already-built `faq-accordion.tsx`), footer, navbar
- **Pricing blocks** — a dedicated page around `FramedPricingCard` (currently buried inside Card Blocks) with monthly/yearly toggle
- **Dashboard shell blocks** — sidebar + topbar composition (the docs site's own `app-sidebar.tsx` is close to reusable as a block)
- **Onboarding blocks** — multi-step wizard using the new Progress/Stepper primitives
- **Empty-state blocks** — the "no data yet" pattern every dashboard needs on day one, done with real motion instead of a static illustration
- **Settings blocks** — profile/billing/notification settings forms (composes Toast, Switch, Input)

### 5.5 Next.js parity — close the gap between the stated goal and the stack

CLAUDE.md's own positioning says "complete Next.js templates," but the
actual app is Vite-only, and nothing currently verifies components work
under Next.js App Router (Server/Client component boundary, no `"use
client"` directives anywhere since Vite doesn't need them).

- Audit every `src/components/*.tsx` for Vite-only assumptions (there
  shouldn't be many — components are plain React/Tailwind/Radix/
  framer-motion already) and confirm each needs only a `"use client"`
  directive to work in Next.js, nothing deeper.
- Once §4's registry exists, add one throwaway Next.js App Router project
  under `examples/next-app` whose only job is `pnpm dlx shadcn add
  <every registry entry>` and `next build` — a real regression check, not
  a doc claim.
- The registry entries add `"use client"` as the first line of any file
  that needs it (framer-motion, Radix event handlers, hooks) — this is a
  registry-time transform, not a source-file change, so the Vite app
  doesn't carry directives it doesn't need.

## 6. Skills that already encode this

`.claude/skills/new-component-page`, `new-block`, and `add-motion` already
cover *how* to add to §5's categories consistently. Nothing new needed
there — this plan is the *what* and *why*, the skills are the *how*.

## 7. Roadmap

### 7.1 v1.1 — ship what's already built (no new design)
- Wire Text/Profile/Dock Blocks into `routes.tsx` + `app-sidebar.tsx`
- Add doc pages for Tooltip, Dropdown Menu, Sheet, Skeleton

### 7.2 v1.2 — Animations category
- Ship the 6 primitives in §5.2, populate the empty sidebar group

### 7.3 v1.3 — core primitives — done
- Toast, Badge, Command palette, Combobox, Slider, Progress, Textarea, Pagination (§5.1)
- Plus doc pages for Tooltip, Dropdown Menu, Sheet, Skeleton

### 7.4 v1.4 — AI components round 2
- The 8 components in §5.3

### 7.5 v2.0 — distribution + Next.js parity
- `registry.json` + `/r/*.json` (§4)
- `examples/next-app` regression project (§5.5)

### 7.6 v2.1 — page-level Blocks
- Landing, Pricing, Dashboard shell, Onboarding, Empty-state, Settings (§5.4)

## 8. Pre-ship checklist for every new component/block

1. Does it pass the `add-motion` checklist (spring vs tween vs `layoutId`
   vs stagger, chosen deliberately, not copy-pasted from the nearest
   component)?
2. Does it fail the §2 slop table on any row? If yes, fix before shipping.
3. Does it work at phone width in the device switcher?
4. Is it wired end-to-end — doc page, route, sidebar entry (component) or
   route + sidebar (block) — not just a file that compiles?
5. `pnpm lint && pnpm build` clean, no dev server run (per project rules).

## 9. Success metrics

Indie-hacker-shaped, not vanity metrics:

- Time from "open the docs site" to "have a working hero section pasted
  into a real project" — should be minutes, not an afternoon of adapting.
- Number of components/blocks with **zero required props** to look
  finished (the actual "drop-in" promise in the CLAUDE.md tagline).
- Registry installs per component once §4 ships (signal of what people
  actually reach for vs. what's merely browsed).
- Categories with real depth (AI Components) vs. thin coverage (Animations
  today) — track category balance, not just total component count.

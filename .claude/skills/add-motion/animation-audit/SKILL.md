---
name: animation-audit
description: Audit the animations in an existing React interface (Framer Motion / Motion, CSS transitions, Tailwind animate-* classes) and produce a prioritized findings report with exact code fixes. Finds motion that is purposeless, redundant, too slow for how often it's seen, distracting, inaccessible (reduced motion, vestibular triggers, WCAG), or technically wrong (layout-thrashing properties, per-frame re-renders, exits that never run, input blocked during transitions, content hidden until hydration). Use this whenever the user asks to review, audit, critique, clean up, tighten, or fix animations, transitions or motion in a React/Next.js codebase; says the UI feels sluggish, janky, laggy, floaty, slow, or "too much"; asks about prefers-reduced-motion or motion accessibility; or shares components using motion.*, AnimatePresence, whileHover, layout/layoutId, useScroll or variants and wants feedback — even if they never say "audit". Not for designing new animations from scratch.
---

# Animation Audit

An audit is not "use less animation." Every animation spends something: the user's time (duration × how many times they see it), their attention, their comfort (vestibular reactions), and the device's frame budget. The audit's job is to check whether each animation buys enough to justify what it spends, and to fix the ones that don't with precise, minimal changes.

That framing cuts both ways. Sometimes the right fix is *adding* motion: an exit that's missing, press feedback that doesn't exist, a list that jumps when it should reflow. Report under-animation too.

## Workflow

### 1. Establish scope and context

- **What to audit.** A repo path, a set of components, or a pasted snippet. For a repo, run the scanner (step 2). For a snippet, go straight to step 3.
- **Which library.** Check `package.json` for `framer-motion` vs `motion` and look at imports (`framer-motion` vs `motion/react`). The APIs are nearly identical; write fixes in whichever import style the codebase uses. Some newer options (e.g. spring `visualDuration`/`bounce`) need a recent version — if the version is old, give the `stiffness`/`damping` equivalent.
- **Product context.** A tool someone uses all day has a far tighter motion budget than a marketing landing page. Infer from the code (routes, component names, copy) and state the assumption in the report rather than stopping to ask. Only ask if it's genuinely unclear and would change the verdicts.

### 2. Build an inventory

For a codebase, run the bundled scanner:

```bash
python <skill-dir>/scripts/scan_motion.py <path-to-src> --format md > /tmp/motion-inventory.md
```

(`--format json` is also available.) It walks the source, extracts every motion target / transition object and CSS/Tailwind animation, and flags candidate issues with rule IDs. **Treat its output as leads, not verdicts.** It is regex-based: it can't resolve variables, imported variants, runtime conditions, or how often a component renders. Open every flagged file and read the real component before asserting anything. Also look for what the scanner can't see: conditionally rendered elements with no `AnimatePresence`, animations driven from `useEffect`, state changes with no transition at all.

Then build an inventory of each distinct animation:

| ID | Location | Trigger | What moves (properties) | Timing | Est. frequency |
|---|---|---|---|---|---|

Triggers: mount, unmount, hover, press, focus, toggle, route change, scroll/in-view, data update, drag, ambient loop. Frequency is the single most important multiplier — estimate it honestly (per-keystroke, per-hover-in-a-list, per-session, once ever).

### 3. Classify purpose

Give each animation one primary purpose:

- **Feedback** — confirms the system heard the input (press, toggle, save success).
- **Continuity** — shows where something came from or went (modal grows from its button, list reorders, shared-element transition). Prevents the user from losing their place.
- **Attention** — pulls the eye to something that changed or needs action.
- **Sequencing** — reveals content in reading order to establish hierarchy.
- **Expression** — brand/delight; no functional job, which is fine in moderation and in the right places.
- **None** — exists because it was easy to add.

Test: *what would the user lose if this animation were removed?* If you can't answer concretely, the purpose is None.

### 4. Evaluate through six lenses

Go through each animation with these lenses. The references hold the detail — read them when the relevant issue shows up rather than all up front.

**A. Purpose & redundancy**
- Purpose = None, especially on high-frequency paths.
- Stacked motion on one event: parent fades + child slides + stagger + icon spins for a single click. Usually one well-chosen motion carries the meaning; the rest is noise.
- The same element animated by both a CSS transition and Motion (they fight; the result lags or stutters).
- Entrance animations that replay when they shouldn't: on every tab switch, on remount after data refetch, when a `key` changes, on initial page load for already-present state (`AnimatePresence initial={false}`), or `whileInView` re-triggering every time you scroll past.

**B. Timing & frequency** → `references/timing.md`
- Duration must shrink as frequency grows. Anything seen many times per session should land around 100–200ms and never block.
- Exits faster than entrances. Total stagger time capped, not proportional to list length.
- Easing that matches the job (ease-out for things arriving, ease-in for leaving, springs for anything interruptible or gesture-driven; no bouncy overshoot in productive UI).
- Delays before showing feedback (`delay` on press/hover states) read as lag.

**C. Attention & distraction**
- Infinite loops (`repeat: Infinity`, `animate-pulse`, `animate-bounce`, shimmer) — especially ones that keep going after their job is done (skeleton still shimmering, "new" badge bouncing forever).
- Motion in peripheral vision while the user reads or types.
- Several things competing for attention at once; if everything moves, nothing is signalled.
- Auto-advancing carousels/tickers.

**D. Accessibility** → `references/accessibility.md`
- No reduced-motion handling at all (most common critical finding).
- Reduced-motion handling that removes everything, including useful feedback, instead of *replacing* spatial motion with opacity/colour changes.
- Vestibular triggers: parallax, scroll-linked transforms, large zooms, spinning, long-distance slides, scroll-jacking.
- WCAG 2.2.2 (moving content > 5s needs pause/stop), 2.3.1 (flashing), 2.3.3 (motion from interaction can be disabled).
- Content hidden by `initial={{ opacity: 0 }}` on server-rendered, above-the-fold content: invisible until JS hydrates and the animation runs — hurts LCP, no-JS, and slow devices.
- Focus during transitions: focus not moved into a modal until its animation ends, exiting elements still focusable/clickable.

**E. Performance** → `references/motion-pitfalls.md`
- Animating layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`) instead of `transform`/`opacity` or the `layout` prop.
- Paint-heavy properties (`boxShadow`, `filter: blur()`, `backdropFilter`) animated on large or many elements.
- `layout` / `layoutId` on large subtrees or long lists; child distortion from scale correction.
- Per-frame React state updates (`setState` in `onUpdate`, rAF loops, scroll listeners) instead of motion values.
- Bundle cost: full `motion` component everywhere when `LazyMotion` + `m` would do.
- `will-change` sprinkled widely; CSS `transition: all` / Tailwind `transition-all`.

Performance claims should be stated as *verified* (you can see it in the code with certainty, e.g. animating `width`) or *suspected* (needs profiling). For suspected ones, say how to verify: Chrome DevTools Performance panel with 4× CPU throttle, Rendering → Paint flashing / Layout Shift Regions, React Profiler for re-render counts.

**F. Interaction correctness** → `references/motion-pitfalls.md`
- Input blocked during animation (`isAnimating` flags, `pointer-events: none`, buttons disabled until `onAnimationComplete`).
- `AnimatePresence mode="wait"` on route or tab transitions, which serializes exit + enter and doubles perceived latency.
- Exits that silently never run: conditional placed outside `AnimatePresence`, `AnimatePresence` itself unmounting, missing or index-based `key`s.
- Non-interruptible tweens on things users toggle rapidly (should be springs, or at least short).
- Layout shift caused by entrance animations that change size.
- Hover effects that stick on touch devices.

**Missing motion** — while reading, also note places where an *absence* of motion hurts: elements that pop in/out abruptly in a way that loses context, list items that teleport on reorder, no feedback on async actions. Recommend only where there's a concrete continuity or feedback gain.

### 5. Assign severity

- **Critical** — harms or excludes people, or breaks core flows: vestibular triggers with no reduced-motion alternative, flashing, key content invisible until hydration, input blocked on a core path.
- **High** — measurably slows frequent tasks, drops frames on realistic devices, broken exits/focus, WCAG A/AA failures.
- **Medium** — distracting or redundant, slows infrequent tasks, inconsistent timing across similar components.
- **Low** — polish: easing choice, token consistency, minor redundancy on rare paths.

Order findings by severity, then by frequency within a severity. A medium issue on the most-used screen can outrank a high issue on a settings page — use judgement and say why.

### 6. Write precise fixes

Every finding gets a fix that someone can apply without further thought. "Reduce the duration" is not a fix; "`duration: 0.6` → `0.18`, `ease: [0.22, 1, 0.36, 1]`" is.

Fix types, roughly in order of preference:
- **Remove** — purpose None on a frequent path.
- **Shorten / re-ease** — right idea, wrong timing.
- **Rescope** — keep it but only where it earns its cost (`once: true`, first visit only, desktop only, cap stagger to first N items).
- **Replace** — swap the mechanism for a cheaper or safer one (width → `scaleX`/`layout`; slide → crossfade under reduced motion; box-shadow → opacity of a shadow layer).
- **Fix correctness** — keys, `AnimatePresence` placement, `mode`, interruptibility, focus.
- **Consolidate** — when timing is inconsistent across components, propose a small set of motion tokens and point the fixes at them.
- **Add** — missing motion with a concrete purpose.

Show fixes as before/after code using the codebase's own variable names and import style. Keep diffs minimal — change what the finding is about, nothing else.

Mark judgement calls as such. Removing expressive motion from a landing page hero is a product decision, not a defect; present the trade-off and let the user choose.

Don't flag everything. A good audit is confident enough to say "this one is fine, and here's why" — note well-implemented animations briefly so the user knows they were considered and can use them as the pattern for the rest.

## Report format

Use this structure. Keep the prose tight; the code carries the value.

```markdown
# Animation audit — <project / scope>

## Summary
<2–4 sentences: overall state, the one or two things that matter most, assumed product context.>

| Severity | Count |
|---|---|
| Critical | n |
| High | n |
| Medium | n |
| Low | n |

## Findings

### [C1] <Short, specific title> — Critical
**Where:** `path/to/File.tsx:42` (and N similar)
**Lens:** Accessibility · **Trigger:** scroll · **Frequency:** every page view
**Problem:** <What happens and who it affects, concretely. One short paragraph.>
**Fix:**
```diff
- <before>
+ <after>
```
**Why this fix:** <One or two sentences — especially if there were alternatives.>
**Verify:** <How to confirm — optional, mainly for performance or a11y.>

### [H1] ...

## Working well
<Brief bullets of animations that are well-judged — they become the reference pattern.>

## Suggested motion tokens (if inconsistency was found)
<A small tokens object (durations, easings, springs) and where to adopt it.>

## Inventory
<The inventory table from step 2, with a Purpose column and a Verdict column (keep / fix / remove / add).>
```

For a single pasted component, collapse this to Summary + Findings + (optional) Working well.

## Reference files

- `references/timing.md` — duration and easing budgets by interaction type and frequency, stagger math, spring presets.
- `references/accessibility.md` — reduced-motion strategy (replace, don't remove), vestibular triggers, WCAG criteria, SSR-hidden content, focus during transitions, with code.
- `references/motion-pitfalls.md` — catalogue of technical anti-patterns in Motion/Framer Motion and CSS, each with detection cues and fix code.
- `scripts/scan_motion.py` — static inventory and candidate-issue scanner (`--format md|json`, `--min-severity`).

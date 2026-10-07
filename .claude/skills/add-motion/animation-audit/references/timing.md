# Timing, easing & frequency budgets

The rule underneath every number here: **the more often an animation is seen, the shorter and less noticeable it must be.** A 400ms modal that opens twice a session is fine. A 400ms tab switch that happens 60 times a session costs the user 24 seconds and makes the whole app feel slow.

Rough frequency heuristic: if a user sees it more than ~10 times per session, it should be ≤ 200ms and must never block input.

## Budgets by interaction

Durations are for productive UI (apps, dashboards, tools). Marketing pages can stretch the low-frequency rows.

| Interaction | Typical frequency | Enter | Exit | Easing / type | Notes |
|---|---|---|---|---|---|
| Press / tap feedback | very high | 80–120ms | same | ease-out or stiff spring | Must start instantly; never `delay`. Scale 0.96–0.98, not 0.8. |
| Hover state | very high | 100–150ms | 100–150ms | ease-out | Colour/opacity over movement. No layout shift. |
| Toggle / switch / checkbox | high | 150–200ms | — | spring (no bounce) | Must be interruptible — users double-click. |
| Tooltip | high | 100–150ms | 0–75ms | ease-out | Show delay ~300–500ms before first; instant for subsequent tooltips while one is open. |
| Dropdown / popover / menu | high | 150–200ms | 100–150ms | ease-out | Scale from ~0.96 + fade, origin at trigger. |
| Tab content switch | high | 0–150ms | 0–100ms | crossfade | Often best with no motion; never `mode="wait"`. |
| Inline validation / error | high | 150ms | 100ms | ease-out | A small shake is OK once; never loop. |
| Toast / snackbar | medium | 200–300ms | 150–200ms | ease-out / spring | Slide distance small (≤ 24px). |
| Modal / dialog | medium | 200–250ms | 150–200ms | ease-out | Backdrop fade + panel scale 0.96→1 or y 8→0. Focus moves immediately on open. |
| Drawer / sheet | medium | 250–350ms | 200–250ms | spring if draggable | Follow the finger exactly during drag. |
| Accordion / expand | medium | 200–250ms | 150–200ms | ease-out | `height: "auto"` is OK for a few; see pitfalls for long lists. |
| List add / remove / reorder | medium | ~250ms visual | ~150ms | spring, `layout` | Cap number of animating items. |
| Route / page transition | medium | 150–250ms | 100–150ms | ease-out | Overlap (not `wait`). Total perceived delay ≤ ~300ms. |
| Onboarding / hero / marketing | low (once) | 400–800ms | — | ease-out | Above-the-fold content must not depend on JS to become visible. |
| Ambient / looping | continuous | — | — | — | Should stop when its job is done, be extremely subtle, and respect reduced motion. |
| Loading spinner | while loading | — | — | linear | Delay showing by ~300ms to avoid flashing for fast loads. |

## Easing

- **Entering → ease-out.** Fast start, gentle settle: things feel responsive. Good default: `ease: [0.22, 1, 0.36, 1]` (quint-ish) or Motion's `"easeOut"`.
- **Leaving → ease-in** (or a short ease-out). Exits should get out of the way fast.
- **Moving on screen → ease-in-out.**
- **Linear** only for continuous things (spinners, progress, marquee) — linear UI transitions feel mechanical.
- **Overshoot** (`backOut`, high-bounce springs) reads as playful. Fine for expression moments, wrong for forms, tables, settings, data.

## Springs

Use springs for anything interruptible or gesture-driven — a spring picks up from current velocity when retargeted, a tween restarts awkwardly.

Recent Motion versions:
```ts
// productive, no overshoot
{ type: "spring", visualDuration: 0.25, bounce: 0 }
// a little life — toggles, cards
{ type: "spring", visualDuration: 0.3, bounce: 0.15 }
```
Older framer-motion (stiffness/damping):
```ts
{ type: "spring", stiffness: 500, damping: 40 }   // snappy, no overshoot
{ type: "spring", stiffness: 300, damping: 30 }   // softer
```
Red flags: `damping` < ~15 or `bounce` ≥ 0.3 in productive UI (visible wobble, long settle time); `mass` > 1 (sluggish); very low `stiffness` (< 100) — feels floaty and takes far longer to settle than the code suggests.

Note: a spring's real settle time is often much longer than it "looks" in code. If the next interaction waits on `onAnimationComplete`, a soft spring can block for 600ms+.

## Stagger

- Per-item stagger: **30–60ms**.
- Cap the **total**: (visible items × stagger) should stay ≲ 300–500ms. Ten items at 100ms = a full second before the last item is usable — too long.
- For long or dynamic lists, stagger only the first N:
  ```ts
  transition={{ delay: Math.min(index, 8) * 0.04 }}
  ```
  or via variants: `staggerChildren: 0.04` with only the first screenful wrapped.
- Don't re-stagger on data refresh. Stagger is for first reveal.

## Delays

- Never delay feedback to direct input (press, hover, toggle).
- Intentional delays are for *avoiding* motion: tooltip show delay, spinner show delay.
- `delayChildren` on a container that also animates often double-counts; check the total time-to-usable.

## Motion tokens (suggested starting point)

When findings show inconsistent timing, propose a small shared set rather than per-component numbers:

```ts
// motion-tokens.ts
export const duration = { instant: 0.1, fast: 0.15, base: 0.2, slow: 0.3, slower: 0.45 } as const;
export const ease = {
  out: [0.22, 1, 0.36, 1],
  in: [0.4, 0, 1, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const;
export const spring = {
  snappy: { type: "spring", visualDuration: 0.2, bounce: 0 },
  gentle: { type: "spring", visualDuration: 0.3, bounce: 0.1 },
} as const;
```

Adapt names to the codebase's conventions; on older framer-motion use stiffness/damping springs.

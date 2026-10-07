# Motion / Framer Motion pitfalls catalogue

Each entry: how to spot it, why it matters, how to fix it. Scanner rule IDs (from `scripts/scan_motion.py`) are noted where one exists. Examples use `motion/react`; swap to `framer-motion` if that's what the codebase imports.

## Contents
**Performance:** P1 layout properties · P2 height auto at scale · P3 layout prop overuse & distortion · P4 paint-heavy properties · P5 per-frame React state · P6 bundle size · P7 will-change / transition-all
**Correctness:** C1 exits that never run · C2 mode="wait" · C3 replaying entrances · C4 whileInView repeating · C5 runaway stagger · C6 infinite loops · C7 blocking input · C8 non-interruptible toggles · C9 CSS vs Motion fighting · C10 sticky hover on touch · C11 springs with hidden latency · C12 entrance-caused layout shift

---

## Performance

### P1 — Animating layout properties  (`M001`)
**Spot:** `width`, `height`, `top`, `left`, `right`, `bottom`, `margin*`, `padding*` in `animate`/`initial`/`exit`/`while*`/variants, or in CSS `transition`/`@keyframes`.
**Why:** These trigger layout on every frame for the element and often its siblings/ancestors. Janky on mid-range phones, and shifts surrounding content.
**Fix:** Animate `transform` and `opacity`, or let Motion do a FLIP with `layout`.
```diff
- <motion.div animate={{ width: open ? 320 : 64 }} />
+ <motion.div layout style={{ width: open ? 320 : 64 }} />
```
```diff
- <motion.div initial={{ left: -300 }} animate={{ left: 0 }} />
+ <motion.div initial={{ x: -300 }} animate={{ x: 0 }} />
```
Progress bars: `scaleX` with `transformOrigin: "left"` instead of `width`.

### P2 — `height: "auto"` at scale  (`M001`, note)
**Spot:** Accordions/expanders using `height: "auto"` rendered inside long lists or many at once.
**Why:** Motion measures and animates real height → layout per frame. Fine for a single FAQ, costly for 50 rows expanding together.
**Fix:** Keep for small counts. For lists, animate only the opened item, use `layout` on the container with the content mounted/unmounted, or use CSS `grid-template-rows: 0fr → 1fr` transitions. Don't animate siblings.

### P3 — `layout` / `layoutId` overuse and distortion  (`M009`)
**Spot:** `layout` on every item in a mapped list, on large containers with deep subtrees, or on elements whose children look stretched/squashed mid-animation.
**Why:** Each `layout` element is measured on every relevant re-render. Scale-based FLIP distorts children and corners.
**Fix:**
- Scope with `layoutDependency={value}` so it only measures when that value changes.
- Use `layout="position"` when only position changes (no size distortion).
- Give distorting children their own `layout` so Motion counter-scales them.
- Set `borderRadius` and `boxShadow` via `style` (not CSS classes) so Motion can scale-correct them.
- Wrap related layout animations in `<LayoutGroup>` rather than making everything `layout`.

### P4 — Paint-heavy properties  (`M002`)
**Spot:** `boxShadow`, `filter` (especially `blur()`), `backdropFilter`, large gradients animated — often in `whileHover` on cards in a grid.
**Why:** Repaint every frame; blur cost scales with radius and area.
**Fix:** Pre-render the end state and animate its opacity.
```diff
- <motion.div whileHover={{ boxShadow: "0 20px 40px rgba(0,0,0,.2)" }} className="card" />
+ <motion.div whileHover="hover" className="card relative">
+   <motion.div
+     aria-hidden
+     className="absolute inset-0 rounded-[inherit] shadow-xl"
+     variants={{ hover: { opacity: 1 } }}
+     initial={{ opacity: 0 }}
+   />
+   {children}  
+ </motion.div>
```
For blur-in entrances: drop the blur, keep opacity.

### P5 — Per-frame React state  (`M011`)
**Spot:** `setState` inside `onUpdate`, `requestAnimationFrame` loops, `scroll`/`mousemove` listeners that set state to drive style.
**Why:** Every frame re-renders the component tree. Motion values update the DOM directly without rendering React.
**Fix:**
```diff
- const [y, setY] = useState(0);
- useEffect(() => {
-   const onScroll = () => setY(window.scrollY * 0.3);
-   window.addEventListener("scroll", onScroll);
-   return () => window.removeEventListener("scroll", onScroll);
- }, []);
- return <div style={{ transform: `translateY(${y}px)` }} />;
+ const { scrollY } = useScroll();
+ const y = useTransform(scrollY, (v) => v * 0.3);
+ return <motion.div style={{ y }} />;
```
(Then check reduced motion — this is a parallax.) Use `useMotionValueEvent` if something genuinely needs to react to the value without re-rendering every frame.

### P6 — Bundle size  (`P003`, project-level)
**Spot:** `motion.*` components imported across many files, nothing using `LazyMotion`.
**Why:** The full `motion` component pulls in all features (layout, drag, gestures). Matters most on landing pages and mobile-first apps where JS cost hits LCP/INP.
**Fix (when most usage is simple animate/exit/hover):**
```tsx
import { LazyMotion, domAnimation, m } from "motion/react";

<LazyMotion features={domAnimation} strict>
  <m.div animate={{ opacity: 1 }} />
</LazyMotion>
```
Use `domMax` instead if layout animations or drag are needed. `strict` throws if a full `motion` component sneaks in. Treat as Low/Medium unless bundle analysis shows motion is a significant share.

### P7 — `will-change` everywhere / `transition: all`  (`M014`, `M012`)
**Spot:** `willChange`/`will-change` on many elements permanently; CSS `transition: all` or Tailwind `transition-all`.
**Why:** `will-change` promotes layers and costs memory; spread widely it hurts. `transition: all` animates properties you didn't intend (including layout ones) and fights Motion.
**Fix:** Remove blanket `will-change` (Motion manages it for its own animations). Name transitioned properties: `transition-[transform,opacity]` / `transition-colors` / `transition: transform 150ms, opacity 150ms`.

---

## Correctness

### C1 — Exits that never run  (`M013`, manual)
**Spot:**
- The conditional wraps `AnimatePresence` instead of the other way round:
  ```tsx
  {open && <AnimatePresence><motion.div exit={...} /></AnimatePresence>}   // exit never plays
  ```
- Children of `AnimatePresence` without a stable unique `key` (or `key={index}`, which re-uses keys on removal and animates the wrong item).
- `exit` defined on a component nested inside a non-motion wrapper that is the actual direct child.
**Fix:**
```diff
- {open && (
-   <AnimatePresence>
-     <motion.div key="panel" exit={{ opacity: 0 }} />
-   </AnimatePresence>
- )}
+ <AnimatePresence>
+   {open && <motion.div key="panel" exit={{ opacity: 0 }} />}
+ </AnimatePresence>
```
Keys: use the item's id, never the index.

### C2 — `mode="wait"` serializing transitions  (`M007`)
**Spot:** `<AnimatePresence mode="wait">` around routes, tabs, steps, or frequently swapped content.
**Why:** The new content can't start entering until the old one finishes exiting — perceived latency is exit + enter. A 300ms + 300ms route transition is 600ms of nothing on every navigation.
**Fix:** Use `mode="popLayout"` (exiting element is popped out of layout, enter starts immediately) or default `sync` with absolutely positioned overlap. If `wait` is kept, cut the exit to ~100ms.

### C3 — Entrances replaying when they shouldn't  (manual)
**Spot:** List items re-animating on every refetch/filter; tab panels re-animating on every visit; `key` that includes volatile data (`key={`${id}-${updatedAt}`}`); page-load animation for state that already existed.
**Fix:**
- `<AnimatePresence initial={false}>` — children present on first render don't animate in.
- `initial={false}` on a motion component to start at the `animate` state.
- Stable keys based on identity only.
- For tab panels, consider no entrance at all, or a 100ms opacity only.

### C4 — `whileInView` repeating  (`M008`)
**Spot:** `whileInView` without `viewport={{ once: true }}`.
**Why:** Content fades/slides again every time it re-enters — distracting on scroll-up and on long pages.
**Fix:** `viewport={{ once: true, amount: 0.3 }}` (tune `amount` so it triggers when meaningfully visible, not at the first pixel). Ask whether it needs to animate at all — many scroll reveals are purpose = None on content pages.

### C5 — Runaway stagger  (`M006`)
**Spot:** `staggerChildren ≥ 0.1`, `delay: index * x` with unbounded index, stagger on lists that can be long.
**Fix:** 30–60ms per item, cap the index (`Math.min(i, 8)`), or stagger only the first screenful. See timing.md.

### C6 — Infinite loops  (`M004`)
**Spot:** `repeat: Infinity`, CSS `infinite`, Tailwind `animate-pulse|bounce|ping|spin`.
**Questions:** Does it stop when its job is done? Is it in the user's working area? Does it respect reduced motion? Does it last > 5s with other content (WCAG 2.2.2)?
**Fix:** Bound it (`repeat: 2`), stop on state (`animate={hasNew ? "pulse" : "idle"}`), prefix with `motion-safe:`, or remove. Skeleton shimmer must unmount the moment data arrives.

### C7 — Input blocked during animation  (manual)
**Spot:** `isAnimating` state gating clicks; `disabled` until `onAnimationComplete`; `pointer-events: none` on the active (not exiting) element; navigation awaiting an exit animation before routing.
**Why:** The user's input is lost or delayed for decoration. Fast users feel it constantly.
**Fix:** Let input through and make the animation interruptible (springs retarget smoothly). Navigate immediately; let the exit run in parallel. Only block when a double-submit would be genuinely harmful — and then block the *action*, not the UI.

### C8 — Non-interruptible toggles
**Spot:** Tween transitions (`duration` + `ease`) on switches, accordions, segmented controls that users click quickly.
**Fix:** Springs retarget from the current velocity:
```diff
- transition={{ duration: 0.4, ease: "easeInOut" }}
+ transition={{ type: "spring", visualDuration: 0.2, bounce: 0 }}
```

### C9 — CSS transitions fighting Motion  (`M012`)
**Spot:** A `motion.*` element whose className includes `transition-all`, `transition-transform`, or a CSS `transition` on a property Motion animates.
**Why:** Motion sets the style each frame; CSS then tries to transition to each new value → lag, stutter, or doubled duration.
**Fix:** Remove the CSS transition for properties Motion owns. Keep CSS transitions only for properties Motion doesn't touch (e.g. `transition-colors`).

### C10 — Sticky hover on touch
**Spot:** CSS `:hover` / Tailwind `hover:` transforms on cards and buttons in a touch-heavy product.
**Why:** On touch, `:hover` applies on tap and stays until the next tap elsewhere — the card stays lifted.
**Fix:** Gate hover motion: `@media (hover: hover) and (pointer: fine) { ... }`, or in Tailwind v4 `hover:` is already gated by `(hover: hover)`; on v3 consider the `hoverOnlyWhenSupported` future flag. Motion's `whileHover` is designed around pointer hover, but verify on a real device.

### C11 — Springs with hidden latency  (`M005`)
**Spot:** Low `stiffness`, low `damping`, high `mass`, or `bounce ≥ 0.3`, especially combined with `onAnimationComplete` callbacks or sequenced `await animate()`.
**Why:** The animation visually "arrives" early but keeps settling for hundreds of ms; anything chained after completion waits for the full settle.
**Fix:** Higher damping / `bounce: 0`; don't chain critical logic to completion; use `restDelta`/`restSpeed` defaults rather than very small values.

### C12 — Entrance-caused layout shift
**Spot:** Elements that mount with `height: 0`/`scale` that affects layout, banners that slide in and push content down after load, images animating in without reserved space.
**Why:** CLS; content jumps under the user's cursor.
**Fix:** Reserve space (fixed height / aspect-ratio), overlay instead of push, or animate only opacity/transform which don't affect layout.

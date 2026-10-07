# Motion accessibility

## Contents
1. Reduced motion: replace, don't remove
2. Implementation patterns (Motion, CSS, Tailwind)
3. Vestibular triggers
4. WCAG criteria that apply
5. Content hidden until hydration
6. Focus and interaction during transitions

---

## 1. Reduced motion: replace, don't remove

People enable "reduce motion" because spatial movement — things sliding, zooming, spinning, parallaxing — can cause dizziness, nausea, or migraines (vestibular disorders), or because motion is distracting (ADHD, cognitive load). It is **not** a request for a UI with no feedback.

So the goal under `prefers-reduced-motion: reduce` is:
- **Remove or neutralise spatial motion**: translate, scale, rotate, parallax, layout animation, scroll-linked transforms, auto-playing movement.
- **Keep non-spatial transitions**: opacity fades, colour changes, short crossfades. These carry feedback and continuity without the vestibular cost.

Common audit findings:
- **Nothing at all** handles reduced motion → usually Critical if the app has any large/parallax/scroll motion, High otherwise.
- **Nuclear option** (`* { animation: none !important; transition: none !important }`) → removes useful feedback and can break code waiting on `transitionend`/`animationend`. Medium; replace with targeted handling.
- **Partial**: CSS respects it, but Motion components don't (or vice versa). Check both.

## 2. Implementation patterns

### Motion / Framer Motion — app-wide default
```tsx
import { MotionConfig } from "motion/react"; // or "framer-motion"

export function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
```
With `reducedMotion="user"`, Motion disables transform and layout animations when the OS setting is on, while opacity, colour etc. still animate. This one line is usually the highest-value fix in the whole audit.

What it does *not* cover: scroll-linked values (`useScroll` + `useTransform` writing to `y`/`scale` via `style`), manual `animate()` calls, CSS/Tailwind animations, and custom canvas/WebGL. Audit those separately.

### Motion — per-component replacement
```tsx
import { useReducedMotion } from "motion/react";

const reduce = useReducedMotion();
<motion.div
  initial={{ opacity: 0, y: reduce ? 0 : 16 }}
  animate={{ opacity: 1, y: 0 }}
/>
```
For scroll-linked effects:
```tsx
const reduce = useReducedMotion();
const { scrollYProgress } = useScroll();
const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -200]);
```

### CSS
```css
.card { transition: transform 200ms ease-out, opacity 200ms ease-out; }
@media (prefers-reduced-motion: reduce) {
  .card { transition: opacity 150ms ease-out; }
  .card:hover { transform: none; }
}
```
Or author motion-first-off:
```css
@media (prefers-reduced-motion: no-preference) {
  .hero { animation: rise 600ms ease-out both; }
}
```

### Tailwind
```html
<div class="motion-safe:animate-bounce motion-reduce:animate-none" />
<div class="transition-opacity motion-safe:transition-transform hover:motion-safe:-translate-y-1" />
```

### Fallback (if nothing targeted is feasible)
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
Better than nothing (events still fire, end states still reached), but still loses fades. Recommend as a stopgap, not the fix.

## 3. Vestibular triggers

Ranked roughly from most to least problematic:
1. **Scroll-jacking** and scroll-linked motion that moves content at a different rate than the scroll (parallax, `useScroll` → `y`/`scale`/`rotate`).
2. **Large-scale zoom** (scale changes that fill much of the viewport), zoom-into-page transitions.
3. **Spinning / rotation** of large elements, 3D flips.
4. **Long-distance slides** — full-width page slides, carousels moving whole viewports.
5. **Multi-directional / background motion** — moving backgrounds, animated gradients, particles behind text.
6. **Auto-playing motion** the user didn't initiate.

Small, user-initiated, short transforms (a 4px lift on hover, a 0.97 press scale) are low-risk but should still be neutralised under reduced motion via the global config.

## 4. WCAG criteria

- **2.2.2 Pause, Stop, Hide (Level A)** — moving, blinking or scrolling content that starts automatically, lasts more than 5 seconds, and is shown alongside other content must have a way to pause, stop, or hide it. Applies to: marquees, auto-advancing carousels, looping decorative animations, animated backgrounds. Exemption only if the motion is essential.
- **2.3.1 Three Flashes or Below Threshold (Level A)** — nothing flashes more than three times per second. Watch for rapid `repeat: Infinity` with short durations on opacity/colour, strobing "attention" effects.
- **2.3.3 Animation from Interactions (Level AAA)** — motion triggered by interaction can be disabled unless essential. AAA, but honouring `prefers-reduced-motion` is the standard way to meet it and is widely expected.

Cite the criterion in the finding when one applies; it helps the user prioritise.

## 5. Content hidden until hydration

```tsx
// Server-rendered hero
<motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
```
On SSR (Next.js etc.) Motion renders the `initial` styles into the HTML, so this heading ships as `opacity: 0`. It stays invisible until JS downloads, hydrates, and the animation runs. Effects: delayed LCP (an invisible element isn't painted), blank content on slow devices or if JS fails, worse perceived performance.

Severity: High for above-the-fold / LCP content, Low for below-the-fold.

Fixes (pick one):
```tsx
// a) Don't animate key content on first load
<motion.h1 initial={false} animate={{ opacity: 1, y: 0 }} />

// b) Animate only transform; keep it visible
<motion.h1 initial={{ y: 12 }} animate={{ y: 0 }} />

// c) Use CSS so it runs without waiting for hydration
// .hero-title { animation: rise 400ms ease-out both; }
```
Same issue for `whileInView` with `initial={{ opacity: 0 }}` on content near the top of the page.

## 6. Focus and interaction during transitions

- **Move focus immediately** when a dialog/menu opens — not in `onAnimationComplete`. Keyboard and screen-reader users shouldn't wait for decoration.
- **Return focus** to the trigger on close, also immediately (the exit animation can continue).
- **Exiting elements stay in the DOM** during their exit animation and can still receive clicks and focus. Neutralise them:
  ```tsx
  exit={{ opacity: 0, pointerEvents: "none" }}
  ```
  and make sure focus has already moved out.
- **Background content** behind an animating modal should be `inert` (or `aria-hidden` + focus trap) from the moment it opens.
- **Don't announce twice** — content that animates in shouldn't also trigger repeated live-region announcements on each re-animation.

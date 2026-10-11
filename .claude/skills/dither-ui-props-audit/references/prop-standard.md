# Dither UI Prop Standard

## 1. Universal rules (every component, every exported part)

| # | Rule | Why |
|---|------|-----|
| U1 | Accepts `className`, merged with `cn()` and placed **last** | Lets devs override any style |
| U2 | Spreads remaining native props (`...props`) onto the root element; props type extends the native element's props (`React.ComponentProps<"button">` etc.) | `id`, `aria-*`, `data-*`, `onClick`, `style`, `title` all work without new props |
| U3 | Forwards `ref` to the root DOM node (React 19: `ref` prop; React ≤18: `forwardRef` + `displayName`) | Focus management, measuring, animation libs, form libs |
| U4 | No hardcoded colors, radii, or font sizes — use theme tokens / CSS variables / Tailwind theme classes | Theming and dark mode via props/CSS, not forks |
| U5 | Exports its props type (`export type XProps`) and, if cva is used, its variants (`xVariants`) | Devs can wrap and extend |
| U6 | Has sensible defaults for every optional prop, declared in the destructure or `defaultVariants` | Works with zero props |
| U7 | Adds `data-slot="<name>"` on root (and on key inner parts) | Targetable styling from outside |
| U8 | Reflects state as data attributes: `data-state` (open/closed, checked/unchecked, active/inactive), `data-disabled`, `data-size`, `data-variant` where relevant | Style states with CSS, not new props |
| U9 | Components with multiple visual parts expose per-part styling: either sub-components, or `classNames={{ root, label, icon, ... }}` | Inner parts are otherwise unreachable |
| U10 | Animated components respect `prefers-reduced-motion` and accept a way to turn motion off (`animated={false}` or `reducedMotion`) | Accessibility |
| U11 | Accessible by default: correct role/element, accessible name (label/`aria-label` path), keyboard support, visible focus ring | Not optional for a library |
| U12 | JSDoc on every non-native prop, including the default | Shows up in IDE autocomplete |

## 2. Naming & value consistency

Use these names everywhere. Flag any synonym as a P2 finding (and add the canonical name with a deprecated alias).

| Concept | Canonical prop | Avoid |
|---|---|---|
| Visual style | `variant` | `type`, `kind`, `appearance`, `theme`, `color` (when it means style) |
| Dimension | `size` | `scale`, `dimension`, `small`/`large` booleans |
| Semantic color | `tone` (or `color` if library already uses it consistently) | mixing both |
| Corner rounding | `radius` | `rounded`, `round`, `shape` (unless shape is truly different, e.g. circle avatar) |
| Turned off | `disabled` | `isDisabled`, `inactive` |
| Busy | `loading` | `isLoading`, `pending`, `busy` |
| Error state | `invalid` + `aria-invalid` | `error` boolean (use `error` only for a message node) |
| Full width | `fullWidth` | `block`, `wide`, `stretch` |
| Open state | `open` / `defaultOpen` / `onOpenChange` | `isOpen`, `visible`, `show`, `onToggle` |
| Selected value | `value` / `defaultValue` / `onValueChange` | `selected`, `current`, `onSelect` for value changes |
| Checked | `checked` / `defaultChecked` / `onCheckedChange` | `isChecked`, `on` |
| Render as other element | `asChild` (Slot) or `as` — pick one library-wide | both |
| Leading/trailing visuals | `leftIcon`/`rightIcon` or `startContent`/`endContent` — pick one | mixing |
| Orientation | `orientation: "horizontal" \| "vertical"` | `vertical` boolean, `direction` |

**Value scales** (use the canonical set found in Phase 0; default suggestion):
- `size`: `"xs" | "sm" | "md" | "lg" | "xl"` — not every component needs all five, but never invent new names (`"medium"`, `"default"`) if the library uses `md`.
- `variant`: start from `"default" | "secondary" | "outline" | "ghost" | "link" | "destructive"` and only add component-specific ones when meaningful.
- `radius`: `"none" | "sm" | "md" | "lg" | "full"`.

## 3. Controlled + uncontrolled

Any component holding state (open, value, checked, active tab, page, expanded items) must support **both**:
- uncontrolled: `defaultX`
- controlled: `x` + `onXChange`

Use one shared hook (e.g. `useControllableState`) — don't reimplement per component. Callback signature: `onXChange(nextValue)` with the value first.

## 4. Fix patterns

### U1–U3, U5 — base shape (React 19)
```tsx
export type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant ?? "default"}
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}
```
React ≤18: wrap in `React.forwardRef<HTMLSpanElement, BadgeProps>` and set `Badge.displayName = "Badge"`.

### Adding `size` / `variant` without changing the current look
```ts
export const badgeVariants = cva("inline-flex items-center font-medium", {
  variants: {
    variant: { default: "...current classes...", outline: "...", secondary: "..." },
    size: { sm: "h-5 px-1.5 text-xs", md: "h-6 px-2 text-xs" /* = current */, lg: "h-7 px-2.5 text-sm" },
  },
  defaultVariants: { variant: "default", size: "md" },
});
```

### Deprecating a non-canonical prop
```tsx
type Props = { variant?: Variant; /** @deprecated use `variant` */ type?: Variant };
function X({ variant, type, ...props }: Props) {
  const v = variant ?? type;
  ...
}
```

### Slot classNames (U9)
```tsx
type InputProps = React.ComponentProps<"input"> & {
  classNames?: { root?: string; input?: string; icon?: string };
};
// root wrapper gets cn(base, classNames?.root); <input> gets cn(base, classNames?.input, className) and ...props
```

### Reduced motion (U10)
```tsx
const prefersReduced = useReducedMotion(); // motion/react, or a matchMedia hook
const shouldAnimate = animated && !prefersReduced;
```

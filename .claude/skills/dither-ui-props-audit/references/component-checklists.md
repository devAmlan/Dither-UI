# Category Checklists

Every component also needs the universal rules (U1–U12) in `prop-standard.md`. These are the **extra** props each category is expected to have. Mark a prop "N/A" in the report only with a one-line reason.

---

## Action — Button, IconButton, Link-button, Toggle, CopyButton
- `variant`, `size`, `radius`
- `disabled`, `loading` (+ `loadingText` optional; spinner replaces/precedes content; `aria-busy`)
- `leftIcon` / `rightIcon` (or the library's chosen pair)
- `fullWidth`
- `asChild` (render as `<a>` / Next `Link`)
- `type` defaults to `"button"` (not `"submit"`)
- Icon-only: requires `aria-label` (type-level or dev warning)
- Toggle: `pressed` / `defaultPressed` / `onPressedChange`, `aria-pressed`

## Form input — Input, Textarea, NumberInput, OTP/PinInput, Search, PasswordInput
- `size`, `variant` (e.g. `default | filled | ghost`)
- `value` / `defaultValue` / `onChange` (native) — and `onValueChange(value)` for non-native inputs
- `disabled`, `readOnly`, `required`, `invalid` (sets `aria-invalid`)
- `leftIcon`/`rightIcon` or `startContent`/`endContent`
- `classNames` for wrapper / input / icon
- `...props` go to the **actual `<input>`**, not the wrapper
- Textarea: `autoResize`, `minRows`, `maxRows`
- OTP: `length`, `onComplete`, `pattern`
- Password: `defaultVisible` / `visible` / `onVisibleChange`

## Choice — Checkbox, Radio/RadioGroup, Switch, Select, Combobox, Slider, SegmentedControl, ToggleGroup
- `size`, `variant` where visual styles exist
- Controlled + uncontrolled (`checked`/`defaultChecked`/`onCheckedChange`; `value`/`defaultValue`/`onValueChange`)
- `disabled` (whole) and per-item `disabled`
- `name` (form submission), `required`
- `orientation` for groups
- Checkbox: `indeterminate`
- Select/Combobox: `placeholder`, `multiple`, `onOpenChange`, `open`, item renderer or children API, empty state slot
- Slider: `min`, `max`, `step`, `orientation`, range (array value), `formatValue`/`showValue`

## Overlay — Dialog, Sheet/Drawer, Popover, Tooltip, HoverCard, DropdownMenu, ContextMenu, Command
- `open` / `defaultOpen` / `onOpenChange`
- `modal` (where applicable)
- Positioning: `side`, `align`, `sideOffset`, `alignOffset` (floating ones)
- Sheet/Drawer: `side: "top" | "right" | "bottom" | "left"`, `size`
- Dialog: `size` (`sm | md | lg | xl | full`), `showCloseButton`, `closeOnOverlayClick`, `closeOnEscape`
- Tooltip: `delayDuration`, `content` (or Trigger/Content parts)
- Focus trap + return focus, Escape closes, scroll lock (modal) — **P0 if missing**
- `container` / portal target
- Per-part `className` (overlay, content, header, footer, close)

## Disclosure — Accordion, Collapsible, Tabs
- Controlled + uncontrolled (`value`/`defaultValue`/`onValueChange`; Accordion `type: "single" | "multiple"`, `collapsible`)
- `variant` (Tabs: `default | underline | pills`), `size`
- `orientation`
- Per-item `disabled`
- Keyboard arrows between triggers; `aria-expanded` / `aria-controls` / `role="tablist"`
- Optional `forceMount` / `keepMounted` for content

## Navigation — Breadcrumb, Pagination, NavigationMenu, Sidebar, Stepper, Menubar
- `size`, `variant`
- Pagination: `page`/`defaultPage`/`onPageChange`, `total` or `pageCount`, `siblingCount`, `boundaryCount`, `showFirstLast`
- Breadcrumb: `separator`, `maxItems` (collapse)
- Stepper: `activeStep`/`defaultActiveStep`/`onStepChange`, `orientation`
- Sidebar: `collapsed`/`defaultCollapsed`/`onCollapsedChange`, `side`, `width`
- Items render as links: `asChild` / `href`; `aria-current="page"`

## Display — Card, Badge, Avatar, Kbd, Separator, Image, Typography, Code block
- `variant`, `size`, `radius`
- Avatar: `src`, `alt`, `fallback`, `shape: "circle" | "square"`, `size`; AvatarGroup `max`
- Badge: `variant`, `size`, `dot`
- Card: compound parts (Header/Title/Description/Content/Footer) each with `className`; `variant: "default" | "outline" | "elevated"`, `padding` or `size`
- Separator: `orientation`, `decorative`
- Typography: `as` / `asChild`, `size`, `weight`, `tone`, `truncate`/`lineClamp`

## Feedback — Alert, Toast, Progress, Spinner/Loader, Skeleton, EmptyState
- `variant`/`tone` (`default | info | success | warning | destructive`)
- `size`
- Alert: `icon` (override or `null` to hide), `title`, `onClose`/`dismissible`
- Toast: `duration`, `position`, `action`, `onDismiss`
- Progress: `value`, `max`, `indeterminate`, `showValue`; `role="progressbar"` + `aria-valuenow`
- Spinner: `size`, `label` (sr-only text)
- Skeleton: `width`, `height`, `radius`, `animated`

## Layout — Container, Stack, Grid, AspectRatio, ScrollArea, Resizable
- `as` / `asChild`
- Stack: `direction`, `gap`, `align`, `justify`, `wrap`
- Grid: `columns` (responsive object allowed), `gap`
- Container: `size`/`maxWidth`, `padding`
- AspectRatio: `ratio`
- ScrollArea: `orientation`, `type` (hover/always/auto), `classNames` for viewport/scrollbar

## Data — Table, DataTable, List, Calendar, DatePicker, Chart wrapper
- `size`/`density` (`compact | default | comfortable`), `variant` (`striped`, `bordered`)
- Table: compound parts each with `className`; `stickyHeader`
- DataTable: `columns`, `data`, `loading`, `emptyState`, sorting/filtering/selection/pagination each controlled + uncontrolled, `onRowClick`, `getRowId`
- Calendar/DatePicker: `value`/`defaultValue`/`onValueChange`, `mode: "single" | "range" | "multiple"`, `minDate`, `maxDate`, `disabledDates`, `locale`, `weekStartsOn`, `numberOfMonths`

## Effect / Animated — dither effects, text animations, marquees, backgrounds, reveals, shimmer, particles
This category is usually where component libraries like Dither UI are weakest. Check:
- All tunables are props, not constants inside the file: `speed`/`duration`, `delay`, `intensity`/`amount`, `colors` (array or tokens), `density`, `direction`, `pixelSize`/`scale`, `loop`/`repeat`, `easing`
- `animated` / `paused` / `playing` to stop/start; `trigger: "mount" | "inView" | "hover"` where it makes sense; `once` for in-view
- `prefers-reduced-motion` respected (static fallback rendered) — **P1**
- `as` / `asChild` for text effects (render as `h1`, `p`, `span`)
- Canvas/WebGL effects: handle resize, devicePixelRatio, cleanup on unmount (cancel RAF, dispose contexts) — **P0 if leaking**
- No layout-thrashing animation (animate `transform`/`opacity`, not `width`/`top`)
- Text effects keep real text accessible (`aria-label` on wrapper + `aria-hidden` on split letters)
- Colors default to theme tokens (`currentColor`, CSS vars), not hex literals

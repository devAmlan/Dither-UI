// Which docs pages are free and which sit behind the All-Access payment, keyed by the last segment of the docs url.
// Rule of thumb: free = primitives people can rebuild in an afternoon (they drive adoption and search);
// premium = complex, distinctive or finished-composition pieces (agents, dither signature pieces, blocks, charts).
// Blocks pages with several blocks are Mixed: the first block is a free sample.
export const Access = { Free: "free", Premium: "premium", Mixed: "mixed" } as const
export type Access = (typeof Access)[keyof typeof Access]

/** While true every docs page and section is free, whatever the tables below say. Set to false to bring back the All-Access tiers. See LAUNCH-LOG.md. */
export const AllComponentsFree: boolean = true

export const pageAccess: Record<string, Access> = {
  // Components
  button: Access.Mixed,
  "dither-button": Access.Premium,
  "dither-avatar": Access.Premium,
  "pixel-burst": Access.Free,
  avatar: Access.Free,
  select: Access.Free,
  "morph-select": Access.Premium,
  checkbox: Access.Free,
  "radio-group": Access.Free,
  switch: Access.Free,
  dialog: Access.Mixed,
  tabs: Access.Free,
  popover: Access.Free,
  accordion: Access.Mixed,
  table: Access.Mixed,
  "icon-transition": Access.Free,
  badge: Access.Free,
  progress: Access.Free,
  slider: Access.Free,
  textarea: Access.Free,
  pagination: Access.Free,
  breadcrumb: Access.Free,
  "command-menu": Access.Premium,
  combobox: Access.Free,
  "multi-select": Access.Premium,
  tooltip: Access.Free,
  sheet: Access.Free,
  calendar: Access.Premium,
  "date-picker": Access.Premium,
  "time-picker": Access.Premium,
  "color-picker": Access.Premium,
  "split-button": Access.Free,
  skeleton: Access.Mixed,
  toast: Access.Free,
  "logo-marquee": Access.Free,
  "people-picker": Access.Premium,
  "dropdown-menu": Access.Free,
  "mention-input": Access.Premium,
  "sketch-pointer": Access.Premium,
  chart: Access.Mixed,
  "bar-chart": Access.Mixed,
  "area-chart": Access.Premium,
  "pie-chart": Access.Mixed,
  // AI Agents
  "prompt-input": Access.Mixed,
  "agent-task-list": Access.Mixed,
  "code-block": Access.Free,
  "agent-inline-diff": Access.Premium,
  "agent-console": Access.Premium,
  "agent-run": Access.Mixed,
  "agent-flow": Access.Premium,
  "dither-loader": Access.Free,
  loading: Access.Free,
  citations: Access.Premium,
  "model-selector": Access.Mixed,
  "reasoning-trail": Access.Premium,
  "ask-input": Access.Premium,
  "ai-questionnaire": Access.Premium,
  "image-generation": Access.Premium,
  "ai-chart-card": Access.Premium,
  "thinking-text": Access.Free,
  "agent-thinking": Access.Premium,
  // Blocks
  "dialog-blocks": Access.Mixed,
  "schedule-blocks": Access.Mixed,
  "auth-blocks": Access.Mixed,
  "card-blocks": Access.Mixed,
  "calendar-blocks": Access.Mixed,
  "empty-state-blocks": Access.Free,
  "hero-blocks": Access.Premium,
  "faq-blocks": Access.Mixed,
  "search-blocks": Access.Mixed,
  "feature-blocks": Access.Mixed,
  "form-blocks": Access.Premium,
  "blog-blocks": Access.Mixed,
  "analytics-blocks": Access.Mixed,
  "dashboard-blocks": Access.Premium,
  "feedback-blocks": Access.Free,
  // Dither Stack extras (the rest are listed above)
  "hero-dither": Access.Premium,
  "feature-dither": Access.Premium,
}

// On a Mixed page, only these sections (the ComponentDocSection slug, or its component when it has none) are free.
export const freeSections: Record<string, readonly string[]> = {
  button: ["motion-button"],
  dialog: ["motion-dialog"],
  accordion: ["motion-accordion"],
  table: ["motion-table"],
  skeleton: ["motion-skeleton"],
  "prompt-input": ["prompt-input-basic"],
  "agent-task-list": ["task-list"],
  "agent-run": ["run-timeline"],
  "model-selector": ["model-selector-menu"],
  chart: ["basic-bar-chart"],
  "bar-chart": ["basic-bar-chart"],
  "pie-chart": ["basic-pie-chart"],
  "dialog-blocks": ["cookie-preferences-dialog"],
  "schedule-blocks": ["booking-scheduler"],
  "auth-blocks": ["signup-card"],
  "card-blocks": ["stat-card-row"],
  "calendar-blocks": ["full-calendar"],
  "faq-blocks": ["faq-morph"],
  "search-blocks": ["expanding-search"],
  "feature-blocks": ["feature-cards"],
  "blog-blocks": ["blog-section"],
  "analytics-blocks": ["analytics-tracker", "stat-number-cards"],
}

const lastSegment = (url: string) => url.split("/").pop() ?? ""

export function getPageAccess(url: string): Access {
  if (AllComponentsFree) return Access.Free
  return pageAccess[lastSegment(url)] ?? Access.Premium
}

/** Whether one section of a docs page is free: whole pages by their tier, Mixed pages by `freeSections`. */
export function isSectionFree(pageUrl: string, sectionSlug: string) {
  if (AllComponentsFree) return true
  const access = getPageAccess(pageUrl)
  if (access === Access.Mixed) return freeSections[lastSegment(pageUrl)]?.includes(sectionSlug) ?? false
  return access === Access.Free
}

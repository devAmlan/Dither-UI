// Which docs pages are free and which sit behind the All-Access payment, keyed by the last segment of the docs url.
// Rule of thumb: free = primitives people can rebuild in an afternoon (they drive adoption and search);
// premium = complex, distinctive or finished-composition pieces (agents, dither signature pieces, blocks, charts).
// Blocks pages with several blocks are Mixed: the first block is a free sample.
export const Access = { Free: "free", Premium: "premium", Mixed: "mixed" } as const
export type Access = (typeof Access)[keyof typeof Access]

/** While true every docs page and section is free, whatever the tables below say, except the pages listed in `PaidPages` and the sections in `PaidSections`. Set to false to bring back all the All-Access tiers. See LAUNCH-LOG.md. */
export const AllComponentsFree: boolean = true

/** Pages that stay paid (and hidden before launch) even while everything else is free: the paid AI agent pages plus a few components. The free agent pages (Prompt Input, Agent Task List, Code Block, Inline Diff, Dither Loader, Citations, Model Selector, Image Generation, Thinking Text) are free. */
export const PaidPages: readonly string[] = ["agent-run", "agent-flow", "agent-console", "reasoning-trail", "ask-input", "ai-questionnaire", "ai-chart-card", "agent-thinking", "loading", "morph-select", "people-picker", "mention-input", "split-button", "logo-marquee"]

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
  slider: Access.Mixed,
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
  "split-button": Access.Premium,
  skeleton: Access.Mixed,
  toast: Access.Free,
  "logo-marquee": Access.Premium,
  "people-picker": Access.Premium,
  "dropdown-menu": Access.Mixed,
  "mention-input": Access.Premium,
  "sketch-pointer": Access.Premium,
  chart: Access.Mixed,
  "bar-chart": Access.Mixed,
  "area-chart": Access.Premium,
  "pie-chart": Access.Mixed,
  // AI Agents
  "prompt-input": Access.Mixed,
  "agent-task-list": Access.Free,
  "code-block": Access.Free,
  "agent-inline-diff": Access.Free,
  "agent-console": Access.Premium,
  "agent-run": Access.Premium,
  "agent-flow": Access.Premium,
  "dither-loader": Access.Mixed,
  loading: Access.Premium,
  citations: Access.Mixed,
  "model-selector": Access.Mixed,
  "reasoning-trail": Access.Premium,
  "ask-input": Access.Premium,
  "ai-questionnaire": Access.Premium,
  "image-generation": Access.Free,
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

// While `AllComponentsFree` is on, these sections of otherwise-free pages stay paid (and hidden before launch).
export const PaidSections: Record<string, readonly string[]> = {
  "dither-loader": ["loading"],
  citations: ["citations-numbered"],
  dialog: ["center-morph-dialog"],
  accordion: ["faq-accordion"],
  slider: ["slosh-slider"],
  "multi-select": ["multi-select-blur"],
  "dropdown-menu": ["morph-dropdown-menu"],
  "model-selector": ["model-selector-dialog"],
  "prompt-input": ["prompt-composer"],
}

// On a Mixed page, only these sections (the ComponentDocSection slug, or its component when it has none) are free.
export const freeSections: Record<string, readonly string[]> = {
  button: ["motion-button"],
  dialog: ["motion-dialog"],
  accordion: ["motion-accordion"],
  table: ["motion-table"],
  skeleton: ["motion-skeleton"],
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
  "dither-loader": ["dither-loader"],
  citations: ["citations"],
  slider: ["slider"],
  "dropdown-menu": ["dropdown-menu"],
  "model-selector": ["model-selector-menu"],
  "prompt-input": ["prompt-input-basic", "prompt-studio"],
}

const lastSegment = (url: string) => url.split("/").pop() ?? ""

const isEverythingFree = (url: string) => AllComponentsFree && !PaidPages.includes(lastSegment(url))

export function getPageAccess(url: string): Access {
  if (isEverythingFree(url)) return Access.Free
  return pageAccess[lastSegment(url)] ?? Access.Premium
}

/** Whether one section of a docs page is free: whole pages by their tier, Mixed pages by `freeSections`. */
export function isSectionFree(pageUrl: string, sectionSlug: string) {
  if (isEverythingFree(pageUrl)) return !PaidSections[lastSegment(pageUrl)]?.includes(sectionSlug)
  const access = getPageAccess(pageUrl)
  if (access === Access.Mixed) return freeSections[lastSegment(pageUrl)]?.includes(sectionSlug) ?? false
  return access === Access.Free
}

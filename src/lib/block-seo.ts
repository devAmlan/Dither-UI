import { buildPageHead } from "./page-head"

type BlockSeo = { readonly title: string; readonly description: string }

const DocsBlocksPath = "/docs/blocks"

/** Per-category search targets: the title leads with "shadcn ... blocks", the top query in this space. */
export const BlockSeo = {
  "analytics-blocks": { title: "Shadcn Analytics Blocks: Charts and Uptime Panels", description: "Shadcn analytics blocks with animated charts and uptime panels for dashboards. Copy-paste React and Tailwind source." },
  "auth-blocks": { title: "Shadcn Auth Blocks: Animated Sign-in and Sign-up", description: "Shadcn auth blocks: animated sign-in, sign-up and join cards for React. Copy-paste source built on shadcn/ui components." },
  "blog-blocks": { title: "Shadcn Blog Blocks: Article Cards and Layouts", description: "Shadcn blog blocks with animated article cards and layouts. Copy-paste React and Tailwind source." },
  "calendar-blocks": { title: "Shadcn Calendar Blocks: Event Calendars for React", description: "Shadcn calendar blocks with color-coded events and animated month views. Copy-paste React and Tailwind source." },
  "card-blocks": { title: "Shadcn Card Blocks: Meeting, Connector and Score Cards", description: "Shadcn card blocks for dashboards: meeting, connector and score cards with motion. Copy-paste React source." },
  "dashboard-blocks": { title: "Shadcn Dashboard Blocks: Full App Shells", description: "Shadcn dashboard blocks: full-page app shells assembled from animated components. Copy-paste React and Tailwind source." },
  "dialog-blocks": { title: "Shadcn Dialog Blocks: Cookie, Approval and Theme Modals", description: "Shadcn dialog blocks: cookie preferences, tool approval, theme picker and more, with confirm-then-close buttons. Copy-paste source." },
  "empty-state-blocks": { title: "Shadcn Empty State Blocks for React", description: "Shadcn empty state blocks with a clear next step and gentle motion. Copy-paste React and Tailwind source." },
  "faq-blocks": { title: "Shadcn FAQ Blocks: Animated Accordion Sections", description: "Shadcn FAQ blocks whose answers unblur open on a morphing card. Copy-paste React, Tailwind and Motion source." },
  "feature-blocks": { title: "Shadcn Feature Blocks: Grids and Isometric Highlights", description: "Shadcn feature blocks: animated feature grids and isometric highlights for landing pages. Copy-paste React source." },
  "feedback-blocks": { title: "Shadcn Feedback Blocks: Mood Card and Thumbs Vote", description: "Shadcn feedback blocks: a mood-and-note card and an inline thumbs vote. Copy-paste React and Tailwind source." },
  "form-blocks": { title: "Shadcn Form Blocks with Inline Validation", description: "Shadcn form blocks with animated inline validation feedback. Copy-paste React and Tailwind source." },
  "hero-blocks": { title: "Shadcn Hero Blocks: Animated Landing Sections", description: "Shadcn hero blocks: animated landing sections for React and Tailwind. Copy-paste source, install with the shadcn CLI." },
  "schedule-blocks": { title: "Shadcn Schedule Blocks: Booking and Time Slots", description: "Shadcn schedule blocks: booking layouts with animated time-slot selection. Copy-paste React and Tailwind source." },
  "search-blocks": { title: "Shadcn Search Blocks: Animated Results Tray", description: "Shadcn search blocks that open an animated results tray while they search. Copy-paste React and Tailwind source." },
} as const satisfies Record<string, BlockSeo>

export type BlockSeoSlug = keyof typeof BlockSeo

/** Pure: title, description and canonical for one blocks category page. */
export function buildBlockHead(slug: BlockSeoSlug) {
  const { title, description } = BlockSeo[slug]
  return buildPageHead(`${DocsBlocksPath}/${slug}`, title, description)
}

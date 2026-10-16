import { buildPageHead } from "./page-head"
import { ComponentGuides, buildGuideJsonLd, type ComponentGuideSlug } from "./component-guides"

type ComponentSeo = { readonly title: string; readonly description: string }

const DocsComponentsPath = "/docs/components"

/** Per-component search targets: the title leads with the query people type ("animated react X", "shadcn X"). */
export const ComponentSeo = {
  accordion: { title: "Shadcn Accordion: Animated Expand and Collapse", description: "Shadcn accordion with spring-animated expand and collapse. Copy-paste React and Tailwind source, built on Radix, installs with the shadcn CLI." },
  "agent-flow": { title: "AI Agent Flow Diagram Component for React", description: "Animated React component that visualizes an AI agent's steps and tool calls as a live flow. Tailwind and Motion, shadcn-installable." },
  "agent-inline-diff": { title: "Inline Code Diff Component for AI Agents in React", description: "Show an AI agent's code edits as an animated inline diff. React, Tailwind and Motion, copy-paste source." },
  "agent-run": { title: "AI Agent Run Timeline Component for React", description: "Animated React timeline for AI agent runs: steps, status and results streaming in. Tailwind and Motion, shadcn-installable." },
  "agent-task-list": { title: "AI Agent Task List Component for React", description: "Animated checklist for AI agent tasks with live progress states. React, Tailwind and Motion, copy-paste source." },
  "agent-thinking": { title: "AI Thinking Indicator Component for React", description: "Animated 'agent is thinking' indicator for chat and agent UIs. React, Tailwind and Motion, copy-paste source." },
  "ai-chart-card": { title: "AI Chart Card Component for React", description: "A chart card for AI answers: animated chart, title and summary in one React component. Tailwind and Motion." },
  "ai-questionnaire": { title: "AI Questionnaire Component for React", description: "Animated multi-step questionnaire for AI assistants to collect structured answers. React, Tailwind and Motion." },
  "area-chart": { title: "Shadcn Area Chart: Animated React Chart", description: "Shadcn area chart with smooth animated fills and Tailwind theming. Copy-paste React source, installs with the shadcn CLI." },
  avatar: { title: "Shadcn Avatar: Animated Avatar Group for React", description: "Shadcn avatar and stacked avatar group with hover motion. Copy-paste React and Tailwind source, built on Radix." },
  badge: { title: "Shadcn Badge: Animated Variants for React", description: "Shadcn badge with variants and subtle motion. Copy-paste React and Tailwind source, installs with the shadcn CLI." },
  "bar-chart": { title: "Shadcn Bar Chart: Animated React Chart", description: "Shadcn bar chart with spring entrances and Tailwind theming. Copy-paste React source, installs with the shadcn CLI." },
  button: { title: "Shadcn Button: Animated Press and Hover for React", description: "Shadcn button with animated press and hover feedback, variants and sizes. Copy-paste React, Tailwind and Motion source." },
  calendar: { title: "Shadcn Calendar: Animated Month Transitions", description: "Shadcn calendar with animated month transitions and day selection. Copy-paste React and Tailwind source." },
  chart: { title: "Shadcn Charts: Animated Bar, Area and Pie for React", description: "Shadcn charts with bar, area and pie variants, animated and themed with Tailwind. Copy-paste React source." },
  checkbox: { title: "Shadcn Checkbox: Animated Check for React", description: "Shadcn checkbox with a drawn check animation. Copy-paste React and Tailwind source, built on Radix." },
  citations: { title: "AI Citations Component for React", description: "Inline source citations with hover previews for AI answers. React, Tailwind and Motion, copy-paste source." },
  "code-block": { title: "React Code Block Component with Copy Button", description: "Syntax-highlighted code block for React with an animated copy button. Tailwind, copy-paste source." },
  "color-picker": { title: "Animated React Color Picker Component", description: "Color picker for React with smooth swatch and slider interactions. Tailwind, copy-paste source." },
  combobox: { title: "Shadcn Combobox: Animated Searchable Select", description: "Shadcn combobox with a searchable, animated list and sliding selection highlight. Copy-paste React and Tailwind source, built on Radix." },
  "command-menu": { title: "Shadcn Command Menu: Animated Cmd+K for React", description: "Shadcn command menu with an animated Cmd+K palette and keyboard navigation. Copy-paste React and Tailwind source." },
  "date-picker": { title: "Shadcn Date Picker: Animated Calendar Popover", description: "Shadcn date picker with an animated calendar popover. Copy-paste React and Tailwind source." },
  dialog: { title: "Shadcn Dialog: Animated Modal for React", description: "Shadcn dialog with spring-animated modal variants and confirm-then-close buttons. Copy-paste React, Tailwind and Motion source." },
  "dither-avatar": { title: "Dithered Avatar Component for React", description: "Generate a unique dithered avatar from any string. React component, Tailwind, copy-paste source." },
  "dither-button": { title: "Dithered Button Component for React", description: "A button with a dithered texture and press motion for React. Tailwind and Motion, copy-paste source." },
  "dither-loader": { title: "Dithered Loading Spinner for React", description: "Pixel-dither loader animation for React. Lightweight, Tailwind-themed, copy-paste source." },
  "dither-voice-orb": { title: "Voice Orb Component for React AI Assistants", description: "A dithered voice orb that reacts to listening and speaking states. React and Motion, copy-paste source." },
  "dropdown-menu": { title: "Shadcn Dropdown Menu: Animated for React", description: "Shadcn dropdown menu with a spring open and staggered items. Copy-paste React and Tailwind source, built on Radix." },
  "icon-transition": { title: "Animated Icon Transition Component for React", description: "Morph between icons with a smooth transition. React and Motion, copy-paste source." },
  "image-generation": { title: "AI Image Generation UI Component for React", description: "Prompt-to-image generation card with loading and reveal animation. React, Tailwind and Motion." },
  "logo-marquee": { title: "React Logo Marquee (Logo Cloud) Component", description: "Infinite scrolling logo marquee for React landing pages. Tailwind and CSS animation, copy-paste source." },
  "mention-input": { title: "React @Mention Input Component", description: "Textarea with @mention suggestions and animated popover for React. Tailwind, copy-paste source." },
  "model-selector": { title: "AI Model Selector Dropdown for React", description: "Model picker for AI chat UIs with a sliding selection highlight. React, Tailwind and Motion." },
  "morph-select": { title: "Morphing Select Component for React", description: "A select whose trigger morphs into its menu. React and Motion, copy-paste source." },
  "multi-select": { title: "Shadcn Multi Select: Animated Chips for React", description: "Shadcn multi select with animated chips and search. Copy-paste React and Tailwind source." },
  pagination: { title: "Shadcn Pagination: Sliding Active Page", description: "Shadcn pagination with a sliding active-page highlight. Copy-paste React and Tailwind source." },
  "people-picker": { title: "React People Picker Component", description: "Searchable people picker with avatars and animated selection for React. Tailwind, copy-paste source." },
  "pie-chart": { title: "Shadcn Pie Chart: Animated Donut for React", description: "Shadcn pie and donut chart with animated slices and Tailwind theming. Copy-paste React source." },
  "pixel-burst": { title: "Pixel Burst Effect Component for React", description: "Pixel burst micro-interaction for buttons and success states. React and Motion, copy-paste source." },
  progress: { title: "Shadcn Progress: Animated Bar for React", description: "Shadcn progress bar with a spring-smoothed fill. Copy-paste React and Tailwind source, built on Radix." },
  "prompt-input": { title: "AI Prompt Input Component for React", description: "Chat prompt input with attachments, model picker and animated send button. React, Tailwind and Motion." },
  "radio-group": { title: "Shadcn Radio Group: Sliding Selection Indicator", description: "Shadcn radio group with a sliding selection indicator. Copy-paste React and Tailwind source, built on Radix." },
  "reasoning-trail": { title: "AI Reasoning Trail Component for React", description: "Collapsible, animated trail of an AI model's reasoning steps. React, Tailwind and Motion." },
  select: { title: "Shadcn Select: Animated Dropdown for React", description: "Shadcn select with a spring open and animated option highlight. Copy-paste React and Tailwind source, built on Radix." },
  skeleton: { title: "Shadcn Skeleton: Animated Shimmer Loader", description: "Shadcn skeleton loader with a shimmer animation. Copy-paste React and Tailwind source." },
  slider: { title: "Shadcn Slider: Springy Range Input for React", description: "Shadcn slider with springy thumb feedback. Copy-paste React and Tailwind source, built on Radix." },
  "split-button": { title: "React Split Button Component", description: "Primary action plus dropdown in one animated split button. Radix, Tailwind, copy-paste source." },
  switch: { title: "Shadcn Switch: Animated Toggle for React", description: "Shadcn switch with a spring thumb. Copy-paste React and Tailwind source, built on Radix." },
  table: { title: "Shadcn Table: Animated Data Table for React", description: "Shadcn table with animated rows, sorting and hover states. Copy-paste React and Tailwind source, install with the shadcn CLI." },
  tabs: { title: "Shadcn Tabs: Animated Sliding Indicator", description: "Shadcn tabs with a shared-layout sliding active pill. Copy-paste React, Tailwind and Motion source, built on Radix." },
  textarea: { title: "Shadcn Textarea: Auto-resizing for React", description: "Shadcn textarea that grows with its content and animates height smoothly. Copy-paste React and Tailwind source." },
  "thinking-text": { title: "AI Thinking Text Shimmer for React", description: "Shimmering 'thinking' text for AI chat UIs. React and Tailwind, copy-paste source." },
  "time-picker": { title: "Animated React Time Picker Component", description: "Time picker for React with highlighted slot selection. Tailwind, copy-paste source." },
  toast: { title: "Shadcn Toast: Animated Notifications for React", description: "Shadcn toast notifications with stacked spring animation. Copy-paste React and Tailwind source." },
  tooltip: { title: "Shadcn Tooltip: Animated for React", description: "Shadcn tooltip with a spring entrance. Copy-paste React and Tailwind source, built on Radix." },
} as const satisfies Record<string, ComponentSeo>

export type ComponentSeoSlug = keyof typeof ComponentSeo

/** Pure: title, description and canonical for one component's docs page. */
export function buildComponentHead(slug: ComponentSeoSlug) {
  const { title, description } = ComponentSeo[slug]
  const head = buildPageHead(`${DocsComponentsPath}/${slug}`, title, description)
  if (!(slug in ComponentGuides)) return head
  return { ...head, scripts: [{ type: "application/ld+json", children: JSON.stringify(buildGuideJsonLd(slug as ComponentGuideSlug)) }] }
}

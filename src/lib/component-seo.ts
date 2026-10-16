import { buildPageHead } from "./page-head"

type ComponentSeo = { readonly title: string; readonly description: string }

const DocsComponentsPath = "/docs/components"

/** Per-component search targets: the title leads with the query people type ("animated react X", "shadcn X"). */
export const ComponentSeo = {
  accordion: { title: "Animated React Accordion for shadcn/ui", description: "A spring-animated React accordion built on Radix and Tailwind. Smooth expand and collapse, copy-paste source, installs with the shadcn CLI." },
  "agent-flow": { title: "AI Agent Flow Diagram Component for React", description: "Animated React component that visualizes an AI agent's steps and tool calls as a live flow. Tailwind and Motion, shadcn-installable." },
  "agent-inline-diff": { title: "Inline Code Diff Component for AI Agents in React", description: "Show an AI agent's code edits as an animated inline diff. React, Tailwind and Motion, copy-paste source." },
  "agent-run": { title: "AI Agent Run Timeline Component for React", description: "Animated React timeline for AI agent runs: steps, status and results streaming in. Tailwind and Motion, shadcn-installable." },
  "agent-task-list": { title: "AI Agent Task List Component for React", description: "Animated checklist for AI agent tasks with live progress states. React, Tailwind and Motion, copy-paste source." },
  "agent-thinking": { title: "AI Thinking Indicator Component for React", description: "Animated 'agent is thinking' indicator for chat and agent UIs. React, Tailwind and Motion, copy-paste source." },
  "ai-chart-card": { title: "AI Chart Card Component for React", description: "A chart card for AI answers: animated chart, title and summary in one React component. Tailwind and Motion." },
  "ai-questionnaire": { title: "AI Questionnaire Component for React", description: "Animated multi-step questionnaire for AI assistants to collect structured answers. React, Tailwind and Motion." },
  "area-chart": { title: "Animated Area Chart Component for React", description: "Smooth animated area chart for React with Tailwind theming. Copy-paste source, installs with the shadcn CLI." },
  avatar: { title: "Animated React Avatar and Avatar Group", description: "Avatar and stacked avatar group for React with hover motion, built on Radix and Tailwind. Copy-paste source." },
  badge: { title: "Animated React Badge Component", description: "Badge component for React with variants and subtle motion. Tailwind, shadcn-compatible, copy-paste source." },
  "bar-chart": { title: "Animated Bar Chart Component for React", description: "Animated bar chart for React with spring entrances and Tailwind theming. Copy-paste source, shadcn-installable." },
  button: { title: "Animated React Button Component with Tailwind", description: "Press-and-hover animated button for React with variants and sizes. Built on Tailwind and Motion, shadcn-compatible." },
  calendar: { title: "Animated React Calendar Component", description: "Month calendar for React with animated month transitions and day selection. Tailwind, copy-paste source." },
  chart: { title: "Animated Chart Components for React and shadcn/ui", description: "Animated chart primitives for React: bar, area and pie with Tailwind theming. Copy-paste source." },
  checkbox: { title: "Animated React Checkbox Component", description: "Checkbox with a drawn check animation for React, built on Radix and Tailwind. Copy-paste source." },
  citations: { title: "AI Citations Component for React", description: "Inline source citations with hover previews for AI answers. React, Tailwind and Motion, copy-paste source." },
  "code-block": { title: "React Code Block Component with Copy Button", description: "Syntax-highlighted code block for React with an animated copy button. Tailwind, copy-paste source." },
  "color-picker": { title: "Animated React Color Picker Component", description: "Color picker for React with smooth swatch and slider interactions. Tailwind, copy-paste source." },
  combobox: { title: "Animated React Combobox for shadcn/ui", description: "Searchable combobox for React with animated list and selection highlight. Radix, Tailwind, copy-paste source." },
  "command-menu": { title: "React Command Menu (Cmd+K) Component", description: "Animated Cmd+K command palette for React with keyboard navigation. Tailwind, copy-paste source." },
  "date-picker": { title: "Animated React Date Picker Component", description: "Date picker for React with animated calendar popover. Tailwind, shadcn-compatible, copy-paste source." },
  dialog: { title: "Shadcn Animated Dialog and Modal for React", description: "Spring-animated dialog and modal variants for React and shadcn/ui, including confirm-then-close buttons. Copy-paste source." },
  "dither-avatar": { title: "Dithered Avatar Component for React", description: "Generate a unique dithered avatar from any string. React component, Tailwind, copy-paste source." },
  "dither-button": { title: "Dithered Button Component for React", description: "A button with a dithered texture and press motion for React. Tailwind and Motion, copy-paste source." },
  "dither-loader": { title: "Dithered Loading Spinner for React", description: "Pixel-dither loader animation for React. Lightweight, Tailwind-themed, copy-paste source." },
  "dither-voice-orb": { title: "Voice Orb Component for React AI Assistants", description: "A dithered voice orb that reacts to listening and speaking states. React and Motion, copy-paste source." },
  "dropdown-menu": { title: "Animated React Dropdown Menu for shadcn/ui", description: "Dropdown menu for React with spring open and staggered items. Radix and Tailwind, copy-paste source." },
  "icon-transition": { title: "Animated Icon Transition Component for React", description: "Morph between icons with a smooth transition. React and Motion, copy-paste source." },
  "image-generation": { title: "AI Image Generation UI Component for React", description: "Prompt-to-image generation card with loading and reveal animation. React, Tailwind and Motion." },
  "logo-marquee": { title: "React Logo Marquee (Logo Cloud) Component", description: "Infinite scrolling logo marquee for React landing pages. Tailwind and CSS animation, copy-paste source." },
  "mention-input": { title: "React @Mention Input Component", description: "Textarea with @mention suggestions and animated popover for React. Tailwind, copy-paste source." },
  "model-selector": { title: "AI Model Selector Dropdown for React", description: "Model picker for AI chat UIs with a sliding selection highlight. React, Tailwind and Motion." },
  "morph-select": { title: "Morphing Select Component for React", description: "A select whose trigger morphs into its menu. React and Motion, copy-paste source." },
  "multi-select": { title: "Animated React Multi Select Component", description: "Multi-select with animated chips and search for React. Tailwind, copy-paste source." },
  pagination: { title: "Animated React Pagination Component", description: "Pagination for React with a sliding active-page highlight. Tailwind, copy-paste source." },
  "people-picker": { title: "React People Picker Component", description: "Searchable people picker with avatars and animated selection for React. Tailwind, copy-paste source." },
  "pie-chart": { title: "Animated Pie and Donut Chart for React", description: "Animated pie and donut chart for React with Tailwind theming. Copy-paste source." },
  "pixel-burst": { title: "Pixel Burst Effect Component for React", description: "Pixel burst micro-interaction for buttons and success states. React and Motion, copy-paste source." },
  progress: { title: "Animated React Progress Bar Component", description: "Progress bar for React with spring-smoothed fill. Radix, Tailwind, copy-paste source." },
  "prompt-input": { title: "AI Prompt Input Component for React", description: "Chat prompt input with attachments, model picker and animated send button. React, Tailwind and Motion." },
  "radio-group": { title: "Animated React Radio Group Component", description: "Radio group for React with a sliding selection indicator. Radix, Tailwind, copy-paste source." },
  "reasoning-trail": { title: "AI Reasoning Trail Component for React", description: "Collapsible, animated trail of an AI model's reasoning steps. React, Tailwind and Motion." },
  select: { title: "Animated React Select for shadcn/ui", description: "Select dropdown for React with spring open and animated option highlight. Radix, Tailwind, copy-paste source." },
  skeleton: { title: "Animated React Skeleton Loader", description: "Skeleton loading placeholders for React with shimmer animation. Tailwind, copy-paste source." },
  slider: { title: "Animated React Slider Component", description: "Range slider for React with springy thumb feedback. Radix, Tailwind, copy-paste source." },
  "split-button": { title: "React Split Button Component", description: "Primary action plus dropdown in one animated split button. Radix, Tailwind, copy-paste source." },
  switch: { title: "Animated React Switch (Toggle) Component", description: "Toggle switch for React with a spring thumb. Radix, Tailwind, copy-paste source." },
  table: { title: "Animated React Table Component for shadcn/ui", description: "Data table for React with row hover and animated sorting. Tailwind, copy-paste source." },
  tabs: { title: "Animated React Tabs with Sliding Indicator", description: "Tabs for React with a shared-layout sliding active pill. Radix, Tailwind, Motion, copy-paste source." },
  textarea: { title: "Auto-resizing React Textarea Component", description: "Textarea for React that grows with its content, with smooth height animation. Tailwind, copy-paste source." },
  "thinking-text": { title: "AI Thinking Text Shimmer for React", description: "Shimmering 'thinking' text for AI chat UIs. React and Tailwind, copy-paste source." },
  "time-picker": { title: "Animated React Time Picker Component", description: "Time picker for React with highlighted slot selection. Tailwind, copy-paste source." },
  toast: { title: "Animated React Toast Notifications", description: "Toast notifications for React with stacked spring animation. Tailwind, copy-paste source." },
  tooltip: { title: "Animated React Tooltip Component", description: "Tooltip for React with a spring entrance. Radix, Tailwind, copy-paste source." },
} as const satisfies Record<string, ComponentSeo>

export type ComponentSeoSlug = keyof typeof ComponentSeo

/** Pure: title, description and canonical for one component's docs page. */
export function buildComponentHead(slug: ComponentSeoSlug) {
  const { title, description } = ComponentSeo[slug]
  return buildPageHead(`${DocsComponentsPath}/${slug}`, title, description)
}

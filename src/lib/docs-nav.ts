// Single source of truth for sidebar + command search.
import { isHiddenPreLaunch, PreLaunch } from "./launch-flags.ts"

/** Sidebar sub-groups inside a nav group. Items with no category render flat. */
export const Category = {
  Buttons: "Buttons",
  Selects: "Selects",
  Toggles: "Toggles",
  TextFields: "Text fields",
  Pickers: "Pickers",
  Overlays: "Overlays",
  Navigation: "Navigation",
  Ranges: "Ranges",
  DataDisplay: "Data display",
  Prompting: "Prompting",
  AgentRuns: "Agent runs",
  Reasoning: "Reasoning",
  Outputs: "Outputs",
  LandingPages: "Marketing",
  Dashboards: "Dashboards",
  FormsInput: "Forms & input",
  UiPatterns: "Containers",
} as const

export type NavItem = { title: string; url: string; description?: string; category?: (typeof Category)[keyof typeof Category]; /** Shows a "New" badge in the sidebar. */ isNew?: boolean }
export type NavGroup = { title: string; url: string; items: NavItem[] }

// Pages that hold several components or blocks: each one also gets its own page at /docs/<group>/<parent>/<slug>.
export const SUB_PAGE_PARENTS = {
  components: [
    "button",
    "prompt-input",
    "dialog",
    "table",
    "skeleton",
    "model-selector",
    "agent-task-list",
    "agent-run",
    "agent-flow",
    "accordion",
  ],
  blocks: [
    "dialog-blocks",
    "schedule-blocks",
    "auth-blocks",
    "card-blocks",
    "calendar-blocks",
    "analytics-blocks",
    "blog-blocks",
    "hero-blocks",
    "faq-blocks",
    "feedback-blocks",
    "search-blocks",
    "feature-blocks",
    "dashboard-blocks",
  ],
} as const

/** Where each section's index (the card gallery) lives. Agents is /docs/agents because /docs/ai-agents is the "use it from your coding agent" guide. */
export const SectionPath = { Components: "/docs/components", Blocks: "/docs/blocks", Agents: "/docs/agents" } as const

export const SubPageGroup = { Components: "components", Blocks: "blocks" } as const
export type SubPageGroup = (typeof SubPageGroup)[keyof typeof SubPageGroup]

// A curated cross-section: these pages also live in their own groups, so search skips this one.
export const DITHER_STACK_TITLE = "Dither Stack"
export const GUIDES_TITLE = "Guides"

export const fullDocsNav: { navMain: NavGroup[] } = {
  navMain: [
    {
      title: GUIDES_TITLE,
      url: "#",
      items: [
        { title: "Introduction", url: "/docs/introduction", description: "What DitherUI is, what is inside and how it works." },
        { title: "Installation", url: "/docs/installation", description: "Register the DitherUI registry with the shadcn CLI and install components." },
        { title: "AI Agents", url: "/docs/ai-agents", description: "Use DitherUI from your coding agent: MCP server, registry and llms.txt." },
      ],
    },
    {
      title: "AI Agents",
      url: "#",
      items: [
        { title: "Prompt Input", url: "/docs/components/prompt-input", isNew: true, category: Category.Prompting },
        { title: "Agent Task List", url: "/docs/components/agent-task-list", category: Category.AgentRuns },
        { title: "Code Block", url: "/docs/components/code-block", category: Category.AgentRuns },
        { title: "Inline Diff", url: "/docs/components/agent-inline-diff", category: Category.AgentRuns },
        { title: "Agent Run", url: "/docs/components/agent-run", category: Category.AgentRuns },
        { title: "Agent Flow", url: "/docs/components/agent-flow", category: Category.AgentRuns },
        { title: "Dither Loader", url: "/docs/components/dither-loader", category: Category.Reasoning },
        { title: "Citations", url: "/docs/components/citations", category: Category.Outputs },
        { title: "Model Selector", url: "/docs/components/model-selector", category: Category.Prompting },
        { title: "Reasoning Trail", url: "/docs/components/reasoning-trail", category: Category.Reasoning },
        { title: "AI Questionnaire", url: "/docs/components/ai-questionnaire", category: Category.Prompting },
        { title: "Dither Voice Orb", url: "/docs/components/dither-voice-orb", category: Category.Prompting, isNew: true },
        { title: "Image Generation", url: "/docs/components/image-generation", category: Category.Outputs },
        { title: "AI Chart Card", url: "/docs/components/ai-chart-card", category: Category.Outputs },
        { title: "Thinking Text", url: "/docs/components/thinking-text", category: Category.Reasoning },
        { title: "Agent Thinking", url: "/docs/components/agent-thinking", category: Category.Reasoning },
      ],
    },
    {
      title: "Components",
      url: "#",
      items: [
        { title: "Button", url: "/docs/components/button", category: Category.Buttons },
        { title: "Dither Button", url: "/docs/components/dither-button", category: Category.Buttons },
        { title: "Pixel Burst", url: "/docs/components/pixel-burst", category: Category.Buttons },
        { title: "Dither Avatar", url: "/docs/components/dither-avatar", category: Category.DataDisplay },
        { title: "Avatar", url: "/docs/components/avatar", category: Category.DataDisplay },
        { title: "Select", url: "/docs/components/select", category: Category.Selects },
        { title: "Checkbox", url: "/docs/components/checkbox", category: Category.Toggles },
        { title: "Radio Group", url: "/docs/components/radio-group", category: Category.Toggles },
        { title: "Switch", url: "/docs/components/switch", category: Category.Toggles },
        { title: "Dialog", url: "/docs/components/dialog", category: Category.Overlays },
        { title: "Tabs", url: "/docs/components/tabs", category: Category.Navigation },
        { title: "Accordion", url: "/docs/components/accordion", isNew: true, category: Category.Navigation },
        { title: "Table", url: "/docs/components/table", category: Category.DataDisplay },
        { title: "Icon Transition", url: "/docs/components/icon-transition", category: Category.Buttons },
        { title: "Badge", url: "/docs/components/badge", category: Category.DataDisplay },
        { title: "Progress", url: "/docs/components/progress", category: Category.Ranges },
        { title: "Slider", url: "/docs/components/slider", category: Category.Ranges },
        { title: "Textarea", url: "/docs/components/textarea", category: Category.TextFields },
        { title: "Pagination", url: "/docs/components/pagination", category: Category.Navigation },
        { title: "Command Menu", url: "/docs/components/command-menu", category: Category.Overlays },
        { title: "Combobox", url: "/docs/components/combobox", category: Category.Selects },
        { title: "Multi Select", url: "/docs/components/multi-select", category: Category.Selects },
        { title: "Tooltip", url: "/docs/components/tooltip", category: Category.Overlays },
        { title: "Calendar", url: "/docs/components/calendar", category: Category.Pickers },
        { title: "Date Picker", url: "/docs/components/date-picker", category: Category.Pickers },
        { title: "Time Picker", url: "/docs/components/time-picker", category: Category.Pickers },
        { title: "Color Picker", url: "/docs/components/color-picker", isNew: true, category: Category.Pickers },
        { title: "Split Button", url: "/docs/components/split-button", category: Category.Buttons },
        { title: "Skeleton", url: "/docs/components/skeleton", category: Category.DataDisplay },
        { title: "Toast", url: "/docs/components/toast", category: Category.Overlays },
        { title: "Logo Marquee", url: "/docs/components/logo-marquee", category: Category.DataDisplay },
        { title: "People Picker", url: "/docs/components/people-picker", category: Category.Selects },
        { title: "Dropdown Menu", url: "/docs/components/dropdown-menu", category: Category.Overlays },
        { title: "Mention Input", url: "/docs/components/mention-input", category: Category.TextFields },
        { title: "Chart", url: "/docs/components/chart", category: Category.DataDisplay },
      ],
    },
    {
      title: "Blocks",
      url: "#",
      items: [
        { title: "Dialog Blocks", url: "/docs/blocks/dialog-blocks", category: Category.UiPatterns },
        { title: "Schedule Blocks", url: "/docs/blocks/schedule-blocks", category: Category.Dashboards },
        { title: "Auth Blocks", url: "/docs/blocks/auth-blocks", category: Category.FormsInput },
        { title: "Card Blocks", url: "/docs/blocks/card-blocks", category: Category.UiPatterns },
        { title: "Calendar Blocks", url: "/docs/blocks/calendar-blocks", category: Category.Dashboards },
        { title: "Empty State Blocks", url: "/docs/blocks/empty-state-blocks", category: Category.UiPatterns },
        { title: "Hero Blocks", url: "/docs/blocks/hero-blocks", category: Category.LandingPages },
        { title: "Feature Blocks", url: "/docs/blocks/feature-blocks", category: Category.LandingPages },
        { title: "Form Blocks", url: "/docs/blocks/form-blocks", category: Category.FormsInput },
        { title: "FAQ Blocks", url: "/docs/blocks/faq-blocks", category: Category.LandingPages },
        { title: "Feedback Blocks", url: "/docs/blocks/feedback-blocks", category: Category.FormsInput },
        { title: "Search Blocks", url: "/docs/blocks/search-blocks", category: Category.FormsInput },
        { title: "Blog Blocks", url: "/docs/blocks/blog-blocks", category: Category.LandingPages },
        { title: "Analytics Blocks", url: "/docs/blocks/analytics-blocks", category: Category.Dashboards },
        { title: "Dashboard Blocks", url: "/docs/blocks/dashboard-blocks", category: Category.Dashboards },
        // { title: "Text Blocks", url: "/docs/blocks/text-blocks" }, // v2
        // { title: "Profile Blocks", url: "/docs/blocks/profile-blocks" }, // v2
        // { title: "Dock Blocks", url: "/docs/blocks/dock-blocks" }, // v2
      ],
    },
    {
      title: DITHER_STACK_TITLE,
      url: "#",
      items: [
        { title: "Dither Button", url: "/docs/components/dither-button", description: "A square-cornered button with a dithered fill that follows the pointer." },
        { title: "Dither Loader", url: "/docs/components/dither-loader", description: "Dithered orbs, swirls and ripples for thinking and generating states." },
        { title: "Dither Avatar", url: "/docs/components/dither-avatar", description: "Pixel-art avatars generated from a name, with checker-dithered cells." },
        { title: "Image Generation", url: "/docs/components/image-generation", description: "Prompt-to-image cards that dither away to reveal the picture." },
        { title: "Reasoning Trail", url: "/docs/components/reasoning-trail", description: "A collapsible trail of the reasoning steps behind a response, with a dithered thinking orb." },
        { title: "Dither Voice Orb", url: "/docs/components/dither-voice-orb", isNew: true, description: "A dithered globe that swells and shrinks smoothly with the voice level." },
        { title: "Hero Dither", url: "/docs/blocks/hero-blocks/hero-dither", description: "A centered hero with a fine-dot dither backdrop and a pointer spotlight with a tail." },
        { title: "Feature Dither", url: "/docs/blocks/feature-blocks/feature-dither", description: "Square feature cards with an accent-colored dither spotlight on hover." },
      ],
    },
  ],
}

/** Pure: `nav` without the pages hidden before launch (every premium page); groups left empty are dropped. */
function filterHiddenPages(nav: { navMain: NavGroup[] }) {
  const navMain = nav.navMain
    .map((group) => ({ ...group, items: group.items.filter((item) => !isHiddenPreLaunch(item.url)) }))
    .filter((group) => group.items.length > 0)
  return { navMain }
}

// PRE-LAUNCH: premium pages are left out of the sidebar, search and galleries. See LAUNCH-LOG.md.
export const docsNav: { navMain: NavGroup[] } = PreLaunch ? filterHiddenPages(fullDocsNav) : fullDocsNav

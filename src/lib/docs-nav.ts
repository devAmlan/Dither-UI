// Single source of truth for sidebar + command search.
import { isHiddenPreLaunch, PreLaunch } from "./launch-flags.ts"
import { Section } from "./section-descriptions.ts"

export type NavItem = { title: string; url: string; description?: string }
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
        { title: "Prompt Input", url: "/docs/components/prompt-input" },
        { title: "Agent Task List", url: "/docs/components/agent-task-list" },
        { title: "Code Block", url: "/docs/components/code-block" },
        { title: "Inline Diff", url: "/docs/components/agent-inline-diff" },
        { title: "Agent Run", url: "/docs/components/agent-run" },
        { title: "Agent Flow", url: "/docs/components/agent-flow" },
        { title: "Dither Loader", url: "/docs/components/dither-loader" },
        { title: "Citations", url: "/docs/components/citations" },
        { title: "Model Selector", url: "/docs/components/model-selector" },
        { title: "Reasoning Trail", url: "/docs/components/reasoning-trail" },
        { title: "AI Questionnaire", url: "/docs/components/ai-questionnaire" },
        { title: "Image Generation", url: "/docs/components/image-generation" },
        { title: "AI Chart Card", url: "/docs/components/ai-chart-card" },
        { title: "Thinking Text", url: "/docs/components/thinking-text" },
        { title: "Agent Thinking", url: "/docs/components/agent-thinking" },
      ],
    },
    {
      title: "Components",
      url: "#",
      items: [
        { title: "Button", url: "/docs/components/button" },
        { title: "Dither Button", url: "/docs/components/dither-button" },
        { title: "Pixel Burst", url: "/docs/components/pixel-burst" },
        { title: "Dither Avatar", url: "/docs/components/dither-avatar" },
        { title: "Avatar", url: "/docs/components/avatar" },
        { title: "Select", url: "/docs/components/select" },
        { title: "Checkbox", url: "/docs/components/checkbox" },
        { title: "Radio Group", url: "/docs/components/radio-group" },
        { title: "Switch", url: "/docs/components/switch" },
        { title: "Dialog", url: "/docs/components/dialog" },
        { title: "Tabs", url: "/docs/components/tabs" },
        { title: "Accordion", url: "/docs/components/accordion" },
        { title: "Table", url: "/docs/components/table" },
        { title: "Icon Transition", url: "/docs/components/icon-transition" },
        { title: "Badge", url: "/docs/components/badge" },
        { title: "Progress", url: "/docs/components/progress" },
        { title: "Slider", url: "/docs/components/slider" },
        { title: "Textarea", url: "/docs/components/textarea" },
        { title: "Pagination", url: "/docs/components/pagination" },
        { title: "Command Menu", url: "/docs/components/command-menu" },
        { title: "Combobox", url: "/docs/components/combobox" },
        { title: "Multi Select", url: "/docs/components/multi-select" },
        { title: "Tooltip", url: "/docs/components/tooltip" },
        { title: "Calendar", url: "/docs/components/calendar" },
        { title: "Date Picker", url: "/docs/components/date-picker" },
        { title: "Time Picker", url: "/docs/components/time-picker" },
        { title: "Color Picker", url: "/docs/components/color-picker" },
        { title: "Split Button", url: "/docs/components/split-button" },
        { title: "Skeleton", url: "/docs/components/skeleton" },
        { title: "Toast", url: "/docs/components/toast" },
        { title: "Logo Marquee", url: "/docs/components/logo-marquee" },
        { title: "People Picker", url: "/docs/components/people-picker" },
        { title: "Dropdown Menu", url: "/docs/components/dropdown-menu" },
        { title: "Mention Input", url: "/docs/components/mention-input" },
        { title: "Chart", url: "/docs/components/chart" },
      ],
    },
    {
      title: "Blocks",
      url: "#",
      items: [
        { title: "Dialog Blocks", url: "/docs/blocks/dialog-blocks" },
        { title: "Schedule Blocks", url: "/docs/blocks/schedule-blocks" },
        { title: "Auth Blocks", url: "/docs/blocks/auth-blocks" },
        { title: "Card Blocks", url: "/docs/blocks/card-blocks" },
        { title: "Calendar Blocks", url: "/docs/blocks/calendar-blocks" },
        { title: "Empty State Blocks", url: "/docs/blocks/empty-state-blocks" },
        { title: "Hero Blocks", url: "/docs/blocks/hero-blocks" },
        { title: "Feature Blocks", url: "/docs/blocks/feature-blocks" },
        { title: "Form Blocks", url: "/docs/blocks/form-blocks" },
        { title: "FAQ Blocks", url: "/docs/blocks/faq-blocks" },
        { title: "Feedback Blocks", url: "/docs/blocks/feedback-blocks" },
        { title: "Search Blocks", url: "/docs/blocks/search-blocks" },
        { title: "Blog Blocks", url: "/docs/blocks/blog-blocks" },
        { title: "Analytics Blocks", url: "/docs/blocks/analytics-blocks" },
        { title: "Dashboard Blocks", url: "/docs/blocks/dashboard-blocks" },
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
        { title: "Hero Dither", url: "/docs/blocks/hero-blocks/hero-dither", description: "A centered hero whose backdrop dithers in under the pointer." },
        { title: "Feature Dither", url: "/docs/blocks/feature-blocks/feature-dither", description: "Square feature cards with an accent-colored dither spotlight on hover." },
      ],
    },
  ],
}

/** Pure: `nav` without the pages hidden before launch (the AI Agents group and every premium page); groups left empty are dropped. */
function filterHiddenPages(nav: { navMain: NavGroup[] }) {
  const navMain = nav.navMain
    .filter((group) => group.title !== Section.Agents)
    .map((group) => ({ ...group, items: group.items.filter((item) => !isHiddenPreLaunch(item.url)) }))
    .filter((group) => group.items.length > 0)
  return { navMain }
}

// PRE-LAUNCH: premium pages are left out of the sidebar, search and galleries. See LAUNCH-LOG.md.
export const docsNav: { navMain: NavGroup[] } = PreLaunch ? filterHiddenPages(fullDocsNav) : fullDocsNav

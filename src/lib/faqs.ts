import { PreLaunch } from "./launch-flags"
import { FutureIncluded, SiteUrl } from "./site-links"

export type Faq = { id: string; question: string; answer: string; code?: string; paid?: boolean }
export type FaqGroup = { id: string; title: string; description: string; faqs: ReadonlyArray<Faq> }

export const FaqPath = "/faq"

const AllFaqGroups: ReadonlyArray<FaqGroup> = [
  {
    id: "getting-started",
    title: "Getting started",
    description: "Install, stack and framework questions.",
    faqs: [
      { id: "install", question: "How do I install a DitherUI component?", answer: "Run the shadcn CLI with the component's name. The source lands in your project, so you can edit it like any other file.", code: "pnpm dlx shadcn@latest add @ditherui/<name>" },
      { id: "shadcn", question: "Is DitherUI a shadcn/ui alternative?", answer: "It's an add-on, not a replacement. DitherUI builds on shadcn/ui and Radix primitives, installs through the same CLI, and adds animated components, blocks and AI-agent interfaces on top." },
      { id: "frameworks", question: "Does it work with Next.js, Vite and TanStack Start?", answer: "Yes. Components are plain React 19 with Tailwind CSS v4 and Motion, so they work in any React project that uses Tailwind, including Next.js, Vite and TanStack Start." },
      { id: "stack", question: "What does it run on?", answer: "React 19, TypeScript, Tailwind CSS v4 and Motion, with shadcn/ui primitives underneath. Copy the source and it works in your project." },
      { id: "updates", question: "How do I get updates to a component?", answer: "Components are copied into your project, so nothing updates behind your back. Run the add command again to pull the latest source; the CLI asks before it overwrites your edits.", code: "pnpm dlx shadcn@latest add @ditherui/<name>" },
    ],
  },
  {
    id: "compare",
    title: "Design and customization",
    description: "How it compares, how it animates, how far you can bend it.",
    faqs: [
      { id: "compare", question: "How is it different from Magic UI, Aceternity UI or React Bits?", answer: "Those are good animated libraries. DitherUI focuses on shadcn-style components with motion built into every state, ready-made blocks for real product screens, and chat, tool-call and reasoning UI for AI agents." },
      { id: "animation", question: "Which animation library does it use?", answer: "Motion (the successor to Framer Motion). Springs drive anything that moves or scales, quick tweens handle fades, and shared-layout highlights animate selections." },
      { id: "customize", question: "Can I customize the components?", answer: "Yes. You own the source after install. Colors, radius and fonts come from your Tailwind and shadcn theme tokens, so restyling the theme restyles every component." },
      { id: "accessibility", question: "Are the components accessible?", answer: "Interactive components such as dialogs, tabs, selects and menus are built on Radix primitives, which handle keyboard navigation, focus management and ARIA attributes." },
    ],
  },
  {
    id: "ai",
    title: "AI and agents",
    description: "Chat UI and working with coding agents.",
    faqs: [
      { id: "ai-ui", question: "Does it include UI for AI chat and agents?", answer: "Yes. There are prompt inputs, model selectors, thinking indicators, reasoning trails, tool-call and agent-run views, citations and more, all animated." },
      { id: "agents", question: "Does it work with my coding agent?", answer: "Yes. Any agent can install components with the shadcn CLI, and llms.txt lists every item. All-Access members also get an MCP server for Claude Code and other clients that support HTTP MCP.", paid: true },
    ],
  },
  {
    id: "pricing",
    title: "Pricing and licence",
    description: "What's free, what's paid, and where you can use it.",
    faqs: [
      { id: "future", question: "Do future components, blocks and templates cost extra?", answer: `No. ${FutureIncluded} There are no upgrade fees and no subscription.`, paid: true },
      { id: "projects", question: "Can I use it in client and commercial projects?", answer: "Yes. All-Access can be used in unlimited projects, and the code is yours to edit and restyle.", paid: true },
      { id: "free", question: "What do I get on the free plan?", answer: "The source of every free component, live previews and props tables, usable in personal projects.", paid: true },
      { id: "cadence", question: "How often do you ship new things?", answer: "New drops every week: a fresh component and a fresh block, built in public. Follow along on X to see each one the moment it lands." },
    ],
  },
]

// PRE-LAUNCH: answers that talk about All-Access or the free plan stay hidden. See LAUNCH-LOG.md.
export const FaqGroups: ReadonlyArray<FaqGroup> = AllFaqGroups.map((group) => ({
  ...group,
  faqs: group.faqs.filter((faq) => !(PreLaunch && faq.paid)),
})).filter((group) => group.faqs.length > 0)

/** The five answers shown on the landing page, in order. */
const HomeFaqIds = ["install", "shadcn", "frameworks", "compare", "ai-ui"] as const

export const HomeFaqs: ReadonlyArray<Faq> = HomeFaqIds.flatMap((id) => FaqGroups.flatMap((group) => group.faqs).filter((faq) => faq.id === id))

/** Pure: schema.org FAQPage so the visible questions can earn rich results and AI citations. */
export function buildFaqJsonLd(faqs: ReadonlyArray<Faq>, pathname: string = "/", siteUrl: string = SiteUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${siteUrl}${pathname === "/" ? "" : pathname}`,
    mainEntity: faqs.map(({ question, answer, code }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: code ? `${answer} ${code}` : answer },
    })),
  }
}

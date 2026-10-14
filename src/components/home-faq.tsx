import { PreLaunch } from "@/lib/launch-flags"
import { FutureIncluded, XProfile } from "@/lib/site-links"
import { FaqMorph } from "@/components/faq-morph"

const FAQS = [
  { id: "future", question: "Do future components, blocks and templates cost extra?", answer: `No. ${FutureIncluded} There are no upgrade fees and no subscription.` },
  { id: "cadence", question: "How often do you ship new things?", answer: "New drops every week: a fresh component and a fresh block, built in public. Follow along on X to see each one the moment it lands." },
  { id: "projects", question: "Can I use it in client and commercial projects?", answer: "Yes. All-Access can be used in unlimited projects, and the code is yours to edit and restyle." },
  { id: "stack", question: "What does it run on?", answer: "React 19, TypeScript, Tailwind CSS v4 and Motion, with shadcn/ui primitives underneath. Copy the source and it works in your project." },
  { id: "agents", question: "Does it work with my coding agent?", answer: "Yes. Any agent can install components with the shadcn CLI, and llms.txt lists every item. All-Access members also get an MCP server for Claude Code and other clients that support HTTP MCP." },
  { id: "free", question: "What do I get on the free plan?", answer: "The source of every free component, live previews and props tables, usable in personal projects." },
] as const

// PRE-LAUNCH: these answers talk about All-Access or the free plan. See LAUNCH-LOG.md.
const PaidFaqIds: ReadonlyArray<string> = ["future", "projects", "agents", "free"]
const VisibleFaqs = PreLaunch ? FAQS.filter((faq) => !PaidFaqIds.includes(faq.id)) : FAQS

/** Questions buyers ask before paying; the first answer repeats the future-included promise. */
export function HomeFaq() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20">
      <FaqMorph
        items={VisibleFaqs.map(({ id, question, answer }) => ({ id, question, answer }))}
        defaultOpenId={VisibleFaqs[0].id}
        description="What people ask before they buy. Anything else, send us a message on X."
        action={{ label: "Ask on X", href: XProfile.url }}
      />
    </section>
  )
}

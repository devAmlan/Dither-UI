import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"
import { FaqGroups } from "@/lib/faqs"
import { XProfile } from "@/lib/site-links"
import { SiteHeader } from "@/components/site-header"
import { HomeFooter } from "@/components/home-footer"
import { CodeBlock } from "@/components/code-block"
import { FaqMorph } from "@/components/faq-morph"

const Spring = { type: "spring", stiffness: 260, damping: 26 } as const
const PillSpring = { type: "spring", stiffness: 400, damping: 30 } as const
const ShellLang = "bash"

/** The full FAQ as tabs: one topic at a time, the pill slides between topics and the answers crossfade. */
export function FaqPage() {
  const reduceMotion = useReducedMotion()
  const pillId = React.useId()
  const [activeId, setActiveId] = React.useState(FaqGroups[0]?.id)
  const group = FaqGroups.find((entry) => entry.id === activeId) ?? FaqGroups[0]

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl px-4 py-12 sm:py-16">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={Spring} className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Frequently asked questions</h1>
          <p className="max-w-2xl text-muted-foreground">
            Everything about installing, customizing and licensing DitherUI. Not here? Message us on{" "}
            <a href={XProfile.url} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline-offset-4 hover:underline">
              X
            </a>
            .
          </p>
        </motion.div>

        <div role="tablist" aria-label="FAQ topics" className="mt-8 flex flex-wrap gap-1.5">
          {FaqGroups.map((entry) => {
            const active = entry.id === group?.id
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(entry.id)}
                className="relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {active && (
                  <motion.span layoutId={`${pillId}-pill`} transition={reduceMotion ? { duration: 0 } : PillSpring} className="absolute inset-0 rounded-full border bg-card shadow-sm" />
                )}
                <span className={cn("relative transition-colors", active ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>{entry.title}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-10">
          <AnimatePresence mode="wait" initial={false}>
            {group && (
              <motion.div
                key={group.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
              >
                <FaqMorph
                  eyebrow="FAQ"
                  title={group.title}
                  description={group.description}
                  action={null}
                  defaultOpenId={group.faqs[0]?.id}
                  items={group.faqs.map(({ id, question, answer, code }) => ({ id, question, answer, extra: code ? <CodeBlock code={code} lang={ShellLang} /> : undefined }))}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <HomeFooter />
    </div>
  )
}

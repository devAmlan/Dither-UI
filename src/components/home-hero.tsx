import { motion } from "framer-motion"
import { Link, useNavigate } from "@tanstack/react-router"
import { ArrowRightIcon, BlocksIcon, SparklesIcon } from "lucide-react"

import { BevelButton } from "@/components/bevel-button"
import { Button } from "@/components/ui/button"
import { AgentFlow } from "@/components/agent-flow"
import { SiteHeader } from "@/components/site-header"

const Stat = [
  { value: "40+", label: "components" },
  { value: "13", label: "block pages" },
  { value: "100%", label: "yours to own" },
] as const

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } }
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 26 } },
} as const

export function HomeHero() {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-svh overflow-hidden bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklch,var(--chart-1)_18%,transparent),transparent)]"
      />

      <SiteHeader />

      <main className="relative mx-auto max-w-5xl px-4 pb-20 pt-12 sm:pt-20">
        <motion.div variants={container} initial="hidden" animate="show" className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            <SparklesIcon className="size-3.5 text-chart-1" />
            Animated React sections &amp; templates
          </motion.span>

          <motion.h1 variants={item} className="mt-5 text-4xl font-semibold sm:text-6xl">
            Ship finished UI,
            <br />
            <span className="text-chart-1">not boilerplate.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            Polished, responsive, motion-first components and blocks for AI agents and apps. Copy the source, drop it in, and make it yours.
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <BevelButton icon={<ArrowRightIcon />} onClick={() => navigate({ to: "/components" })}>
              Browse components
            </BevelButton>
            <Button asChild variant="outline" size="lg">
              <Link to="/blocks">
                <BlocksIcon /> View blocks
              </Link>
            </Button>
          </motion.div>

          <motion.dl variants={item} className="mt-8 flex items-center gap-8 text-center">
            {Stat.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-lg font-semibold tabular-nums">{s.value}</dd>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 22, delay: 0.45 }}
          className="relative mt-14"
        >
          <div aria-hidden className="absolute -inset-x-6 -inset-y-4 -z-10 rounded-[2rem] bg-chart-1/10 blur-3xl" />
          <AgentFlow />
        </motion.div>
      </main>
    </div>
  )
}

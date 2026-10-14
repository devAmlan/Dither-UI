import { motion } from "motion/react"
import { Link, useNavigate } from "@tanstack/react-router"
import { ArrowRightIcon, SparklesIcon } from "lucide-react"

import { MotionButton } from "@/components/ditherui/motion-button"
import { Bezel } from "@/components/bezel"
import { AnalyticsTracker } from "@/components/analytics-tracker"
import { HomeDitherStack } from "@/components/home-dither-stack"
import { PreLaunch } from "@/lib/launch-flags"
import { PricingSection } from "@/components/pricing-section"
import { HomeBento } from "@/components/home-bento"
import { HomeDailyDrops } from "@/components/home-daily-drops"
import { HomeHowItWorks } from "@/components/home-how-it-works"
import { HomeFaq } from "@/components/home-faq"
import { HomeFooter } from "@/components/home-footer"
import { DitherWaves } from "@/components/dither-waves"
import { SiteHeader } from "@/components/site-header"

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 26 } },
} as const

export function HomeHero() {
  const navigate = useNavigate()

  return (
    <div className="bg-background">
      <div className="relative min-h-svh overflow-hidden">
      <DitherWaves className="text-chart-1 opacity-35 [mask-image:linear-gradient(to_bottom,transparent,black_30%)]" />

      <SiteHeader />

      <main className="relative mx-auto max-w-screen-2xl px-4 pb-20 pt-12 sm:pt-20">
        <motion.div variants={container} initial="hidden" animate="show" className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            <SparklesIcon className="size-3.5 text-chart-1" />
            Free animated React components, blocks and agent UI
          </motion.span>

          <motion.h1 variants={item} className="mt-5 text-4xl font-semibold sm:text-7xl">
            Your next UI shouldn't
            <br />
            <span className="text-chart-1">look like AI made it.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 max-w-2xl text-xl text-foreground/75 sm:text-2xl">
            Install with the shadcn CLI or let your coding agent pull them over MCP. React, Tailwind and Motion, with the source in your repo.
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <MotionButton ripple className="h-12 gap-2.5 rounded-xl bg-chart-1 px-8 text-base font-semibold text-black hover:bg-chart-1/85 [&_svg]:size-5" onClick={() => navigate({ to: "/docs" })}>
              Browse free components <ArrowRightIcon />
            </MotionButton>
          </motion.div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 22, delay: 0.45 }}
          className="relative mt-14"
        >
          <div aria-hidden className="absolute -inset-x-6 -inset-y-4 -z-10 rounded-[2rem] bg-chart-1/10 blur-3xl" />
          {/* Whatever sits in this frame is the day's drop. Preview only, the landing page never shows source. */}
          <Link
            to="/docs/blocks/analytics-blocks/$sub"
            params={{ sub: "analytics-tracker" }}
            className="bezel-chip group mb-4 flex w-fit items-center gap-2 rounded-full! py-1 pr-3 pl-2.5 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="relative flex size-2">
              <motion.span
                animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                className="absolute inline-flex size-full rounded-full bg-chart-1"
              />
              <span className="relative inline-flex size-2 rounded-full bg-chart-1" />
            </span>
            Today&apos;s drop
            <span className="text-muted-foreground">Analytics Tracker</span>
            <ArrowRightIcon className="size-3.5 text-chart-1 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Bezel>
            <div className="bezel-surface flex items-center justify-center rounded-xl! bg-background! p-4 sm:p-8">
              <AnalyticsTracker />
            </div>
          </Bezel>
        </motion.div>
      </main>
      </div>

      <HomeBento />
      <HomeDitherStack />
      <HomeHowItWorks />
      <HomeDailyDrops />
      {/* PRE-LAUNCH: no pricing. See LAUNCH-LOG.md. */}
      {!PreLaunch && <PricingSection />}
      <HomeFaq />
      <HomeFooter />
    </div>
  )
}

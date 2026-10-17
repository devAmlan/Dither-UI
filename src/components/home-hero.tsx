import { motion } from "motion/react"
import { Link, useNavigate } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"

import { MotionButton } from "@/components/ditherui/motion-button"
import { Bezel } from "@/components/bezel"
import { HomeBookingSchedulerDemo } from "@/components/home-booking-scheduler-demo"
import { HomeDitherStack } from "@/components/home-dither-stack"
import { PreLaunch } from "@/lib/launch-flags"
import { PricingSection } from "@/components/pricing-section"
import { HomeBento } from "@/components/home-bento"
import { HomeDailyDrops } from "@/components/home-daily-drops"
import { HomeHowItWorks } from "@/components/home-how-it-works"
import { HomeFaq } from "@/components/home-faq"
import { HomeFooter } from "@/components/home-footer"
import { DitherWaves } from "@/components/dither-waves"
import { DitherVariant } from "@/lib/dither"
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
      <DitherWaves variant={DitherVariant.Halftone} className="text-chart-1 opacity-60" />

      <SiteHeader />

      <main className="relative mx-auto max-w-screen-2xl px-4 pb-20 pt-12 sm:pt-20">
        <motion.div variants={container} initial="hidden" animate="show" className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.div variants={item}>
            <Link to="/docs" className="group block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97] transition-transform">
              <Bezel className="rounded-full! p-1">
                <span className="bezel-surface relative flex items-center gap-2 overflow-hidden rounded-full! bg-background! py-1.5 pr-3.5 pl-2 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                  <motion.span
                    aria-hidden
                    initial={{ x: "-150%", skewX: -20 }}
                    animate={{ x: "350%", skewX: -20 }}
                    transition={{ duration: 2.4, ease: [0.4, 0, 0.2, 1], repeat: Infinity, repeatDelay: 2.5 }}
                    className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-1/3 items-stretch justify-center bg-linear-to-r from-transparent via-foreground/25 to-transparent"
                  >
                    <span className="w-px bg-linear-to-b from-transparent via-foreground/70 to-transparent" />
                  </motion.span>
                  <span className="relative rounded-full bg-chart-1/15 px-2 py-0.5 font-semibold text-chart-1">Free</span>
                  <span className="relative">Animated React components, blocks and agent UI</span>
                  <ArrowRightIcon className="relative size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Bezel>
            </Link>
          </motion.div>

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
            to="/docs/blocks/schedule-blocks"
            className="group relative z-10 mb-3 ml-2 flex w-fit items-center gap-1 rounded-lg bg-background/90 px-3 py-1 backdrop-blur-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="-rotate-3 font-hand text-2xl leading-none text-foreground transition-transform group-hover:-rotate-6">
              Today&apos;s pick: Booking Scheduler
            </span>
            <svg aria-hidden viewBox="0 0 48 40" fill="none" className="size-10 shrink-0 text-foreground" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <motion.path
                d="M4 6 C 22 2, 38 12, 34 30"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.9 }}
              />
              <motion.path
                d="M25 24 L34 32 L39 20"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3, ease: "easeOut", delay: 1.55 }}
              />
            </svg>
          </Link>
          <Bezel>
            <div className="bezel-surface flex items-center justify-center rounded-xl! bg-background! p-4 sm:p-8">
              <HomeBookingSchedulerDemo />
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

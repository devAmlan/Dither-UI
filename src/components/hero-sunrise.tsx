import * as React from "react"
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion"
import { ArrowRightIcon, PlayIcon, SunriseIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import sunriseImage from "@/assets/lake-sunrise.png"
import { AvatarStack, type AvatarStackItem } from "@/components/ditherui/avatar-stack"
import { HeroNavbar, type HeroNavLink } from "@/components/hero-navbar"
import { MotionButton } from "@/components/ditherui/motion-button"

const NAV_LINKS: HeroNavLink[] = [
  { id: "ritual", label: "Ritual" },
  { id: "journal", label: "Journal" },
  { id: "sounds", label: "Sounds" },
  { id: "pricing", label: "Pricing" },
]

const EARLY_RISERS: AvatarStackItem[] = [
  { name: "Ava Chen" },
  { name: "Marcus Reid" },
  { name: "Priya Nair" },
  { name: "Nora Wilder" },
  { name: "Marco Bellini" },
]

const PARALLAX_PX = 14
const ZOOM_BASE = 1.08
const ZOOM_DRIFT = 1.14
const SUN_POSITION = "66% 52%" // where the sun sits in the painting
const Spring = { stiffness: 60, damping: 18, mass: 0.6 } as const

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16, filter: "blur(12px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring" as const, stiffness: 120, damping: 24 } },
}

/** A centered hero set straight on a painted sunrise, with no card between the words and the picture. The painting drifts and leans toward the pointer, the sun glows, the accent word gets a hand-drawn underline, Sample copy is for Stillwater, a fictional mindful-mornings app. */
function HeroSunrise({ className, ...props }: React.ComponentProps<"section">) {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(useTransform(pointerX, [-1, 1], [PARALLAX_PX, -PARALLAX_PX]), Spring)
  const y = useSpring(useTransform(pointerY, [-1, 1], [PARALLAX_PX, -PARALLAX_PX]), Spring)

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  function handlePointerLeave() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section
      data-slot="hero-sunrise"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("@container relative isolate flex min-h-[34rem] w-full flex-col overflow-hidden rounded-3xl p-3 @2xl:min-h-[40rem] @2xl:p-4", className)}
      {...props}
    >
      {/* The picture is scaled past the frame so shifting it never shows an edge. */}
      <motion.div aria-hidden style={{ x, y }} className="absolute -inset-4 -z-30">
        <motion.img
          src={sunriseImage}
          alt=""
          initial={false}
          animate={reduceMotion ? { scale: ZOOM_BASE } : { scale: [ZOOM_BASE, ZOOM_DRIFT, ZOOM_BASE] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
          className="size-full object-cover"
        />
      </motion.div>

      {/* A light wash over the whole picture keeps the dark ink readable at every height, in both themes. */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-linear-to-b from-hero-paper/50 via-hero-paper/20 to-hero-paper/5" />
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { opacity: [0.5, 0.9, 0.5], scale: [1, 1.12, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: `radial-gradient(circle at ${SUN_POSITION}, color-mix(in oklch, var(--hero-paper) 70%, transparent), transparent 40%)` }}
        className="pointer-events-none absolute inset-0 -z-10 mix-blend-soft-light"
      />

      <HeroNavbar
        brand="Stillwater"
        links={NAV_LINKS}
        ctaLabel="Get the app"
        className="border-hero-ink/10 bg-hero-paper/80 text-hero-ink [&_a]:text-hero-ink-muted [&_a:hover]:text-hero-ink [&_button]:border-hero-ink/20 [&_button]:bg-transparent [&_button]:text-hero-ink"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative mx-auto my-auto flex max-w-4xl flex-col items-center px-2 py-10 text-center @2xl:py-16"
      >
        <motion.span
          variants={itemVariants}
          className="inline-flex items-center gap-1.5 rounded-full border border-hero-ink/15 bg-hero-paper/70 px-3.5 py-1.5 text-xs font-medium text-hero-ink backdrop-blur"
        >
          <SunriseIcon className="size-3.5 text-hero-accent" />
          Now with sunrise soundscapes
        </motion.span>

        <motion.h1 variants={itemVariants} className="mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-hero-ink @lg:text-5xl @2xl:mt-6 @2xl:text-7xl">
          Wake up to a{" "}
          <span className="relative inline-block font-serif font-normal text-hero-accent italic">
            calmer
            <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-1 h-2.5 w-full overflow-visible">
              <motion.path
                d="M2 8 Q 50 2 100 7 T 198 5"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                initial={{ pathLength: reduceMotion ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.9, ease: "easeOut" }}
              />
            </svg>
          </span>{" "}
          day.
        </motion.h1>

        <motion.p variants={itemVariants} className="mt-5 max-w-xl text-base text-hero-ink-muted @2xl:mt-6 @2xl:text-xl">
          Stillwater turns the first ten minutes of your morning into a quiet ritual: breathe, write one line, set one intention, then begin.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-7 flex flex-wrap items-center justify-center gap-4 @2xl:mt-8 @2xl:gap-5">
          <MotionButton
            ripple
            className="h-12 gap-2 rounded-full bg-hero-ink px-7 text-base text-hero-paper shadow-[0_8px_30px_-6px_var(--hero-accent)] hover:bg-hero-ink/90"
          >
            Start your morning <ArrowRightIcon className="size-4" />
          </MotionButton>
          <motion.button
            type="button"
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 text-sm font-medium text-hero-ink outline-none"
          >
            <span className="flex size-9 items-center justify-center rounded-full border border-hero-ink/20 bg-hero-paper/70 backdrop-blur">
              <PlayIcon className="size-3.5 fill-current" />
            </span>
            Hear a sample
          </motion.button>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-hero-ink @2xl:mt-10">
          <AvatarStack items={EARLY_RISERS} max={4} />
          Joined by 12,000 early risers
        </motion.div>
      </motion.div>
    </section>
  )
}

export { HeroSunrise }

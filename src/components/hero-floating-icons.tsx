import { motion, useReducedMotion } from "framer-motion"
import { ArrowRightIcon } from "lucide-react"
import {
  siDiscord,
  siDropbox,
  siFigma,
  siGithub,
  siGmail,
  siLinear,
  siNotion,
  siSpotify,
  siStripe,
  siZoom,
  type SimpleIcon,
} from "simple-icons"

import { cn } from "@/lib/utils"
import { HeroNavbar, type HeroNavLink } from "@/components/hero-navbar"

type FloatingIcon = {
  id: string
  brand: SimpleIcon
  /** Absolute position classes. */
  position: string
  /** Seconds for one float cycle. */
  duration: number
  /** Seconds before the first float starts. */
  delay: number
  /** Resting rotation in degrees. */
  tilt: number
  /** Hidden below the sm breakpoint so small screens keep clear space around the copy. */
  desktopOnly?: boolean
}

const NAV_LINKS: HeroNavLink[] = [
  { id: "product", label: "Product" },
  { id: "integrations", label: "Integrations" },
  { id: "pricing", label: "Pricing" },
  { id: "docs", label: "Docs" },
]

const FLOATING_ICONS: FloatingIcon[] = [
  { id: "gmail", brand: siGmail, position: "top-[15%] left-[7%]", duration: 6, delay: 0, tilt: -8 },
  { id: "notion", brand: siNotion, position: "top-[40%] left-[3%]", duration: 7, delay: 0.8, tilt: 6, desktopOnly: true },
  { id: "github", brand: siGithub, position: "bottom-[14%] left-[9%]", duration: 5.5, delay: 0.4, tilt: -5 },
  { id: "figma", brand: siFigma, position: "top-[19%] left-[24%]", duration: 7.5, delay: 1.2, tilt: 8, desktopOnly: true },
  { id: "discord", brand: siDiscord, position: "top-[15%] right-[8%]", duration: 6.5, delay: 0.2, tilt: 7 },
  { id: "dropbox", brand: siDropbox, position: "top-[42%] right-[3%]", duration: 5.8, delay: 1, tilt: -6, desktopOnly: true },
  { id: "spotify", brand: siSpotify, position: "bottom-[12%] right-[10%]", duration: 7, delay: 0.6, tilt: 9 },
  { id: "zoom", brand: siZoom, position: "top-[19%] right-[25%]", duration: 6.2, delay: 1.5, tilt: -9, desktopOnly: true },
  { id: "stripe", brand: siStripe, position: "bottom-[6%] left-[30%]", duration: 8, delay: 0.9, tilt: 5, desktopOnly: true },
  { id: "linear", brand: siLinear, position: "bottom-[7%] right-[30%]", duration: 6.8, delay: 0.3, tilt: -7, desktopOnly: true },
]

// Near-black logos (GitHub, Notion) vanish on the dark tile, so they render in the tile's white text colour instead of their brand colour.
const DARK_LOGO_LUMINANCE = 0.25

function getLogoFill(hex: string) {
  const [red, green, blue] = [0, 2, 4].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue
  return luminance < DARK_LOGO_LUMINANCE ? "currentColor" : `#${hex}`
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 130, damping: 24 },
  },
}

function FloatingTile({ item }: { item: FloatingIcon }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.5, filter: "blur(8px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.15 + item.delay * 0.3 }}
      className={cn("absolute", item.position, item.desktopOnly && "hidden @xl:block")}
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -12, 0], rotate: [item.tilt, item.tilt + 4, item.tilt] }}
        transition={{ duration: item.duration, delay: item.delay, repeat: Infinity, ease: "easeInOut" }}
        style={{ rotate: item.tilt }}
        whileHover={reduceMotion ? undefined : { scale: 1.15 }}
        className="pointer-events-auto size-12 rounded-[1.4rem] border border-white/10 bg-neutral-950 p-1 text-white shadow-lg @md:size-14 @2xl:size-[4.5rem]"
      >
        {/* Double border: the outer frame above, plus this inner border around the gradient face. */}
        <div className="flex size-full items-center justify-center rounded-[1.1rem] border border-white/15 bg-linear-to-b from-neutral-700 via-neutral-900 to-neutral-950 shadow-[inset_0_1px_0_rgb(255_255_255/0.14)]">
          <svg viewBox="0 0 24 24" role="img" aria-label={item.brand.title} className="size-1/2" fill={getLogoFill(item.brand.hex)}>
            <path d={item.brand.path} />
          </svg>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Pill CTA: a light sheen sweeps across on hover while the arrow slides out and a fresh one slides in.
function HeroCta({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.button
      type="button"
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className="group relative inline-flex h-[clamp(2.5rem,11cqw,3.5rem)] cursor-pointer items-center gap-[clamp(0.625rem,3.4cqw,1rem)] overflow-hidden rounded-full bg-foreground py-1.5 pr-1.5 pl-[clamp(1.125rem,5cqw,1.75rem)] text-[clamp(0.875rem,4cqw,1rem)] font-medium text-background shadow-[0_10px_30px_-10px] shadow-foreground/50 ring-1 ring-foreground/10 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span
        aria-hidden
        className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-background/40 to-transparent opacity-0 transition-[transform,opacity] duration-700 ease-out group-hover:translate-x-[450%] group-hover:opacity-100"
      />
      <span className="relative">{children}</span>
      <span className="relative flex aspect-square h-full shrink-0 items-center justify-center overflow-hidden rounded-full bg-background text-foreground transition-transform duration-300 group-hover:scale-105">
        <ArrowRightIcon className="absolute size-5 transition-all duration-300 ease-out group-hover:translate-x-7 group-hover:opacity-0" />
        <ArrowRightIcon className="absolute size-5 -translate-x-7 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100" />
      </span>
    </motion.button>
  )
}

export type HeroFloatingIconsProps = React.ComponentProps<"section">

function HeroFloatingIcons({ className, ...props }: HeroFloatingIconsProps) {
  return (
    <section
      data-slot="hero-floating-icons"
      className={cn("@container relative w-full overflow-hidden rounded-2xl bg-background", className)}
      {...props}
    >
      {/* Breakpoints here are container queries (@xl:, @3xl:…), so the block adapts to the width it's placed in, not the browser window. */}
      <div className="relative flex min-h-[600px] items-center justify-center px-4 pt-48 pb-44 @xl:min-h-[680px] @xl:px-6 @xl:pt-32 @xl:pb-20">
        <div className="absolute inset-x-0 top-0 z-20 p-3 @xl:p-4">
          <HeroNavbar brand="Orbit" links={NAV_LINKS} ctaLabel="Sign in" />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-border)_1px,transparent_1px)] bg-[length:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
        />

        {FLOATING_ICONS.map((item) => (
          <FloatingTile key={item.id} item={item} />
        ))}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex max-w-3xl flex-col items-center text-center"
        >
          <motion.span
            variants={itemVariants}
            className="rounded-full border bg-card px-3 py-1 text-[clamp(0.6875rem,3.2cqw,0.75rem)] font-medium text-muted-foreground"
          >
            200+ integrations
          </motion.span>
          <motion.h1 variants={itemVariants} className="mt-6 font-display text-[clamp(1.75rem,10.2cqw,4.5rem)] leading-[1.05] font-semibold tracking-tight whitespace-nowrap">
            <span className="block">Every tool you use,</span>
            <span className="block text-muted-foreground">one workspace.</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="mt-6 max-w-md text-[clamp(0.9375rem,4.2cqw,1.125rem)] leading-relaxed text-muted-foreground text-pretty">
            Orbit connects your inbox, calendar, docs and code so nothing falls between tabs.
          </motion.p>
          <motion.div variants={itemVariants} className="mt-10 flex w-full justify-center">
            <HeroCta>Get started free</HeroCta>
          </motion.div>
          <motion.p variants={itemVariants} className="mt-4 text-[clamp(0.75rem,3.4cqw,0.875rem)] text-muted-foreground">
            No credit card · Set up in two minutes
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

export { HeroFloatingIcons }

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ClipboardIcon, MenuIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { AppleLogoIcon } from "@/components/ditherui/apple-logo-icon"
import { BlurHoverButton } from "@/components/ditherui/blur-hover-button"
import { MotionButton } from "@/components/ditherui/motion-button"

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14, filter: "blur(12px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 120, damping: 24 },
  },
}

const NAV_LINKS = [
  { id: "features", label: "Features" },
  { id: "pricing", label: "Pricing" },
  { id: "changelog", label: "Changelog" },
  { id: "docs", label: "Docs" },
]

const navSpring = { type: "spring", stiffness: 500, damping: 36 } as const

const menuItemVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0 },
}

function HeroNavbar() {
  const highlightId = React.useId()
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)
  const [menuOpen, setMenuOpen] = React.useState(false)

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ type: "spring", stiffness: 140, damping: 22 }}
      className="relative z-10 mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-4 py-2 pr-2 pl-4">
        <a href="#" className="flex items-center gap-2 text-base font-semibold tracking-tight">
          <span className="flex size-7 items-center justify-center rounded-lg bg-linear-to-b from-emerald-300 to-emerald-600 text-emerald-950">
            <ClipboardIcon className="size-4" />
          </span>
          Clipwise
        </a>

        <ul className="hidden items-center gap-1 @3xl:flex" onMouseLeave={() => setHoveredId(null)}>
          {NAV_LINKS.map((link) => (
            <li key={link.id} className="relative">
              {hoveredId === link.id && (
                <motion.span
                  layoutId={highlightId}
                  transition={navSpring}
                  className="absolute inset-0 rounded-full bg-white/10"
                />
              )}
              <a
                href="#"
                onMouseEnter={() => setHoveredId(link.id)}
                className="relative block px-3.5 py-1.5 text-sm text-emerald-50/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <MotionButton className="hidden h-9 rounded-full bg-white px-4 text-emerald-950 hover:bg-white/90 @sm:inline-flex">
            Download
          </MotionButton>
          <motion.button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen((open) => !open)}
            className="relative flex size-9 cursor-pointer items-center justify-center rounded-full text-white outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-emerald-300 @3xl:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                transition={{ duration: 0.15 }}
                className="flex"
              >
                {menuOpen ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="overflow-hidden @3xl:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.05, delayChildren: 0.05 }}
              className="flex flex-col gap-1 border-t border-white/10 p-2"
            >
              {NAV_LINKS.map((link) => (
                <motion.li key={link.id} variants={menuItemVariants}>
                  <a
                    href="#"
                    className="block rounded-xl px-3 py-2.5 text-base text-emerald-50/80 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={menuItemVariants} className="pt-1 @sm:hidden">
                <MotionButton className="h-10 w-full rounded-xl bg-white text-emerald-950 hover:bg-white/90">
                  Download
                </MotionButton>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export type HeroHandoffProps = React.ComponentProps<"section">

function HeroHandoff({ className, ...props }: HeroHandoffProps) {
  return (
    <section
      data-slot="hero-handoff"
      className={cn(
        "@container relative w-full overflow-hidden rounded-2xl bg-emerald-950 text-white",
        "bg-[radial-gradient(60%_50%_at_50%_45%,oklch(0.45_0.12_165/0.55),transparent_70%)]",
        className
      )}
      {...props}
    >
      <div className="flex min-h-[640px] flex-col p-4 @3xl:min-h-[780px]">
        <HeroNavbar />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-2 py-16 text-center"
        >
          <motion.h1 variants={itemVariants} className="font-display text-[clamp(1.75rem,10.6cqw,4.5rem)] leading-[1.1] font-semibold tracking-tight whitespace-nowrap">
            <span className="block text-emerald-300/70">Your clipboard,</span>
            <span className="block">with a memory.</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="mt-6 text-[clamp(0.8125rem,3.9cqw,1.125rem)] leading-relaxed whitespace-nowrap text-emerald-50/70">
            {/* Three fixed lines at every width; the size scales with the container so they never wrap. */}
            <span className="block">Clipwise keeps everything you copy</span>
            <span className="block">searchable from your menu bar. Press ⌘⇧V</span>
            <span className="block">to paste anything from the last 90 days.</span>
          </motion.p>
          <motion.div variants={itemVariants} className="mt-10 flex w-full flex-wrap items-center justify-center gap-3">
            <BlurHoverButton icon={<AppleLogoIcon />} className="h-[clamp(2.5rem,11cqw,3.5rem)] px-[clamp(1.25rem,5.5cqw,2rem)] text-[clamp(0.875rem,4cqw,1.125rem)] [&_svg]:size-[clamp(1.125rem,5cqw,1.5rem)]">
              Download for macOS
            </BlurHoverButton>
          </motion.div>
          <motion.p variants={itemVariants} className="mt-4 text-[clamp(0.6875rem,3.2cqw,0.875rem)] whitespace-nowrap text-emerald-50/50">
            Free 14-day trial · Requires macOS 13 or later
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

export { HeroHandoff }

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { MenuIcon, OrbitIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MotionButton } from "@/components/ditherui/motion-button"

export type HeroNavLink = { id: string; label: string }

const navSpring = { type: "spring", stiffness: 500, damping: 36 } as const

const menuItemVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0 },
}

export type HeroNavbarProps = React.ComponentProps<"nav"> & {
  brand: string
  links: HeroNavLink[]
  ctaLabel: string
}

// Theme-token navbar for hero blocks. Breakpoints are container queries, so place it inside an `@container` ancestor.
function HeroNavbar({ brand, links, ctaLabel, className, ...props }: HeroNavbarProps) {
  const highlightId = React.useId()
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)
  const [menuOpen, setMenuOpen] = React.useState(false)

  return (
    <nav
      data-slot="hero-navbar"
      className={cn("relative mx-auto w-full max-w-3xl rounded-3xl border bg-card/80 backdrop-blur-md", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-4 py-2 pr-2 pl-4">
        <a href="#" className="flex items-center gap-2 text-base font-semibold tracking-tight">
          <span className="flex size-7 items-center justify-center rounded-lg bg-foreground text-background">
            <OrbitIcon className="size-4" />
          </span>
          {brand}
        </a>

        <ul className="hidden items-center gap-1 @2xl:flex" onMouseLeave={() => setHoveredId(null)}>
          {links.map((link) => (
            <li key={link.id} className="relative">
              {hoveredId === link.id && (
                <motion.span layoutId={highlightId} transition={navSpring} className="absolute inset-0 rounded-full bg-muted" />
              )}
              <a
                href="#"
                onMouseEnter={() => setHoveredId(link.id)}
                className="relative block px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <MotionButton variant="outline" className="hidden h-9 rounded-full px-4 @sm:inline-flex">
            {ctaLabel}
          </MotionButton>
          <motion.button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen((open) => !open)}
            className="relative flex size-9 cursor-pointer items-center justify-center rounded-full outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring @2xl:hidden"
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

      {/* Mobile menu floats over the hero instead of pushing it down. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="absolute inset-x-0 top-full z-30 mt-2 origin-top rounded-3xl border bg-card p-2 shadow-xl @2xl:hidden"
          >
            <motion.ul initial="hidden" animate="visible" transition={{ staggerChildren: 0.05, delayChildren: 0.05 }} className="flex flex-col gap-1">
              {links.map((link) => (
                <motion.li key={link.id} variants={menuItemVariants}>
                  <a href="#" className="block rounded-xl px-3 py-2.5 text-base text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={menuItemVariants} className="pt-1 @sm:hidden">
                <MotionButton variant="outline" className="h-10 w-full rounded-xl">
                  {ctaLabel}
                </MotionButton>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export { HeroNavbar }

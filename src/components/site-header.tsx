import * as React from "react"
import { Link, useRouterState } from "@tanstack/react-router"
import { AnimatePresence, motion } from "framer-motion"
import { SiX } from "@icons-pack/react-simple-icons"
import { MenuIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { XProfile } from "@/lib/site-links"
import { AuthButton } from "@/components/auth-button"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { label: "AI Agents", to: "/ai-agents" },
  { label: "Components", to: "/components" },
  { label: "Blocks", to: "/blocks" },
  { label: "Dither Stack", to: "/dither-stack" },
  { label: "Docs", to: "/docs" },
  { label: "Free Tools", to: "/tools/dither-art" },
  { label: "Pricing", to: "/pricing" },
] as const

const Spring = { type: "spring", stiffness: 500, damping: 36 } as const

const menuItemVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0 },
}

function isActivePath(pathname: string, to: string) {
  return pathname === to || pathname.startsWith(`${to}/`)
}

/** The site navbar: a pill glides under the hovered link, the current page gets a dot, and below `lg` the links fold into an animated menu. */
export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const pillId = React.useId()
  const [hovered, setHovered] = React.useState<string | null>(null)
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => {
    if (!menuOpen) return
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [menuOpen])

  return (
    <header className="relative z-30 mx-auto flex max-w-screen-2xl items-center justify-between gap-4 px-4 py-5">
      <Link to="/" className="group flex items-center gap-2 text-sm font-semibold tracking-tight">
        <motion.span
          whileHover={{ scale: 1.4 }}
          transition={Spring}
          className="size-2.5 rounded-full bg-chart-1"
        />
        DitherUI
      </Link>

      <nav aria-label="Main" className="flex items-center gap-1">
        <ul className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.to)
            return (
              <li key={link.to} className="relative">
                {hovered === link.to && (
                  <motion.span layoutId={pillId} transition={Spring} className="absolute inset-0 rounded-md bg-muted" />
                )}
                <Link
                  to={link.to}
                  onMouseEnter={() => setHovered(link.to)}
                  onFocus={() => setHovered(link.to)}
                  className={cn(
                    "relative flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                  {active && <motion.span layoutId={`${pillId}-dot`} transition={Spring} className="size-1.5 rounded-full bg-chart-1" />}
                </Link>
              </li>
            )
          })}
        </ul>

        <motion.a
          href={XProfile.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`DitherUI on X, @${XProfile.handle}`}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.9 }}
          transition={Spring}
          className="flex size-8 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SiX className="size-3.5" />
        </motion.a>
        <ThemeToggle />
        <AuthButton />

        <motion.button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          whileTap={{ scale: 0.9 }}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex size-8 cursor-pointer items-center justify-center rounded-md outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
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
      </nav>

      {/* The menu floats over the page instead of pushing it down. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="absolute inset-x-4 top-full origin-top rounded-3xl border bg-card p-2 shadow-xl lg:hidden"
          >
            <motion.ul initial="hidden" animate="visible" transition={{ staggerChildren: 0.05, delayChildren: 0.05 }} className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <motion.li key={link.to} variants={menuItemVariants}>
                  <Link
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-2.5 text-base transition-colors hover:bg-muted hover:text-foreground",
                      isActivePath(pathname, link.to) ? "bg-muted/60 text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {link.label}
                    {isActivePath(pathname, link.to) && <span className="size-1.5 rounded-full bg-chart-1" />}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

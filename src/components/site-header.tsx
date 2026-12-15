import * as React from "react"
import { Link, useNavigate, useRouterState } from "@tanstack/react-router"
import { AnimatePresence, motion } from "motion/react"
import { SiGithub, SiX } from "@icons-pack/react-simple-icons"
import { ChevronDownIcon, MenuIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { GithubUrl, XProfile } from "@/lib/site-links"
import { SectionPath } from "@/lib/docs-nav"
import { DitherLogo } from "@/components/dither-logo"
// AUTH DISABLED: import { AuthButton } from "@/components/auth-button"
import { ThemeToggle } from "@/components/theme-toggle"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ditherui/motion-dropdown-menu"

const LibraryKey = "library"
const LibraryTag = "New"

const libraryLinks = [
  { label: "Components", to: SectionPath.Components, description: "Animated primitives you copy and own.", tag: undefined },
  { label: "Blocks", to: SectionPath.Blocks, description: "Finished sections, ready to drop in.", tag: undefined },
  { label: "AI Agents", to: SectionPath.Agents, description: "Agent UI pieces and the MCP server.", tag: undefined },
  { label: "Dither Stack", to: "/dither-stack", description: "The signature dithered pieces.", tag: LibraryTag },
] as const

const navLinks = [
  { label: "Docs", to: "/docs" },
  { label: "Free Tools", to: "/tools" },
] as ReadonlyArray<{ label: string; to: string }>

/** Flat list for the mobile menu: the Library entries sit inline, in the same order as the desktop dropdown. */
const mobileLinks = [...libraryLinks, ...navLinks] as ReadonlyArray<{ label: string; to: string; tag?: string }>

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full bg-chart-1/15 px-1.5 py-0.5 text-[10px] leading-none font-medium text-chart-1">{children}</span>
)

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
  const navigate = useNavigate()
  const pillId = React.useId()
  const [hovered, setHovered] = React.useState<string | null>(null)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const libraryActive = libraryLinks.some((link) => isActivePath(pathname, link.to))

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
      <Link to="/" aria-label="DitherUI home">
        <DitherLogo size="xs" />
      </Link>

      <nav aria-label="Main" className="flex items-center gap-1">
        <ul className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
          <li className="relative">
            {hovered === LibraryKey && <motion.span layoutId={pillId} transition={Spring} className="absolute inset-0 rounded-md bg-muted" />}
            <DropdownMenu>
              <DropdownMenuTrigger
                onMouseEnter={() => setHovered(LibraryKey)}
                onFocus={() => setHovered(LibraryKey)}
                className={cn(
                  "group relative flex cursor-pointer items-center gap-1 rounded-md px-3 py-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  libraryActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                Library
                <ChevronDownIcon className="size-3.5 transition-transform group-data-[state=open]:rotate-180" />
                {libraryActive && <motion.span layoutId={`${pillId}-dot`} transition={Spring} className="size-1.5 rounded-full bg-chart-1" />}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" sideOffset={8} wrapperClassName="w-64" className="p-1.5">
                {libraryLinks.map((link) => (
                  <DropdownMenuItem
                    key={link.to}
                    onSelect={() => void navigate({ to: link.to })}
                    className="cursor-pointer items-start rounded-lg px-2.5 py-2"
                  >
                    <span className="flex flex-col gap-0.5">
                      <span className="flex items-center gap-2 font-medium">
                        {link.label}
                        {link.tag && <Tag>{link.tag}</Tag>}
                      </span>
                      <span className="text-xs text-muted-foreground">{link.description}</span>
                    </span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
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
          href={GithubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="DitherUI on GitHub"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={Spring}
          className="flex size-8 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SiGithub className="size-4" />
        </motion.a>
        <motion.a
          href={XProfile.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`DitherUI on X, @${XProfile.handle}`}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={Spring}
          className="flex size-8 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SiX className="size-3.5" />
        </motion.a>
        <ThemeToggle />
        {/* AUTH DISABLED: <AuthButton /> */}

        <motion.button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          whileTap={{ scale: 0.96 }}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex size-8 cursor-pointer items-center justify-center rounded-md outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "open"}
              initial={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
              transition={{ type: "spring", duration: 0.3, bounce: 0 }}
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
              {mobileLinks.map((link) => (
                <motion.li key={link.to} variants={menuItemVariants}>
                  <Link
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-2.5 text-base transition-colors hover:bg-muted hover:text-foreground",
                      isActivePath(pathname, link.to) ? "bg-muted/60 text-foreground" : "text-muted-foreground"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      {link.label}
                      {link.tag && <Tag>{link.tag}</Tag>}
                    </span>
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

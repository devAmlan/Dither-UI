import { cn } from "@/lib/utils"
import { SectionPath, SubPageGroup } from "@/lib/docs-nav"
import { Link, Outlet, useLocation } from "@tanstack/react-router"
import { motion } from "motion/react"
import { GetProButton } from "@/components/get-pro-button"
import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { SuggestedComponents } from "@/components/suggested-components"
import { DocsSearch } from "@/components/docs-search"
import { SoundToggle } from "@/components/sound-toggle"
import { PreLaunch } from "@/lib/launch-flags"
import { AuthButton } from "@/components/auth-button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Separator } from "@/components/ui/separator"

// Enter-only: the incoming page rises out of a soft blur, then its sections
// cascade in. (Exit animations would need to freeze the old route's Outlet.)
const PAGE_EASE = [0.16, 1, 0.3, 1] as const
const PageVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.985, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: PAGE_EASE, when: "beforeChildren" },
  },
} as const

// Each link also counts as current for its docs section, so the highlight follows you through /docs/<section>/...
const topNav = [
  { label: "Components", to: SectionPath.Components, match: [SectionPath.Components] },
  { label: "Blocks", to: SectionPath.Blocks, match: [SectionPath.Blocks] },
  { label: "Agents", to: SectionPath.Agents, match: [SectionPath.Agents, "/docs/ai-agents"] },
  { label: "Free Tools", to: "/tools", match: ["/tools"] },
] as const

const isCurrent = (pathname: string, match: readonly string[]) => match.some((base) => pathname === base || pathname.startsWith(`${base}/`))

// /docs/<components|blocks>/<parent>/<slug>: one item of a multi-item page, shown alone.
const isSubPage = (pathname: string) => {
  const segments = pathname.split("/").filter(Boolean)
  return segments.length === 4 && (segments[1] === SubPageGroup.Components || segments[1] === SubPageGroup.Blocks)
}

export function DocsLayout() {
  const { pathname } = useLocation()
  // /docs/<components|blocks>/<page>[/<sub>] -> the page's own url; other docs routes get no suggestions.
  const [, group, page] = pathname.split("/").filter(Boolean)
  const pageUrl = (group === SubPageGroup.Components || group === SubPageGroup.Blocks) && page ? `/docs/${group}/${page}` : null

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <header className="sticky top-(--banner-h) z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background/80 px-3 backdrop-blur sm:gap-4 sm:px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-4" />
          <nav aria-label="Main" className="hidden items-center gap-4 text-sm md:flex">
            {topNav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn("transition-colors", isCurrent(pathname, item.match) ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <DocsSearch />
          <SoundToggle />
          <ThemeToggle />
          {!PreLaunch && (
            <>
              <GetProButton />
              <AuthButton />
            </>
          )}
        </header>
        <motion.div
          key={pathname}
          variants={PageVariants}
          initial="hidden"
          animate="show"
          className={cn("min-w-0 flex flex-1 flex-col gap-6 p-4 sm:p-6", isSubPage(pathname) && "[&>div>nav]:hidden [&>div>[data-slot=separator]]:hidden [&>div>div:has(>h1)]:hidden")}
        >
          <Outlet />
          {pageUrl && <SuggestedComponents pageUrl={pageUrl} />}
        </motion.div>
      </SidebarInset>
    </SidebarProvider>
  )
}

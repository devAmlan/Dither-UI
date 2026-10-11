import * as React from "react"
import { Link, useLocation } from "@tanstack/react-router"
import { animate, motion, useMotionValue } from "framer-motion"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { SidebarPromo } from "@/components/sidebar-promo"
import { GalleryVerticalEndIcon } from "lucide-react"
import { GUIDES_TITLE, docsNav as data } from "@/lib/docs-nav"

// The pill slides straight to the new item on a critically damped spring: no stretch, no overshoot, same height as the item.
// Each active item mounts its own branch, so it always grows fresh from the main line.
const BRANCH_DELAY = 0.1
const BRANCH_W = 12
const BRANCH_H = 32
const LINE_X = 1.5 // x of the group's border line inside the branch svg
const PILL_SPRING = { type: "spring", stiffness: 420, damping: 40, mass: 0.8 } as const

function NavGroupIndicator({
  items,
  pathname,
}: {
  items: { title: string; url: string }[]
  pathname: string
}) {
  const containerRef = React.useRef<HTMLUListElement>(null)
  const top = useMotionValue(0)
  const height = useMotionValue(0)
  const opacity = useMotionValue(0)
  const prevRect = React.useRef<{ top: number; height: number } | null>(null)

  const activeUrl = items.find((item) => item.url === pathname)?.url ?? null

  React.useEffect(() => {
    const container = containerRef.current
    if (!container) return

    if (!activeUrl) {
      animate(opacity, 0, { duration: 0.15 })
      prevRect.current = null
      return
    }

    const target = container.querySelector<HTMLElement>(`[data-nav-url="${activeUrl}"]`)
    if (!target) return

    const containerRect = container.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()
    const nextRect = {
      top: targetRect.top - containerRect.top + container.scrollTop,
      height: targetRect.height,
    }

    if (!prevRect.current) {
      top.set(nextRect.top)
      height.set(nextRect.height)
      animate(opacity, 1, { duration: 0.15 })
    } else {
      opacity.set(1)
      animate(top, nextRect.top, PILL_SPRING)
      animate(height, nextRect.height, PILL_SPRING)
    }

    prevRect.current = nextRect
  }, [activeUrl, items, opacity, top, height])

  return (
    <SidebarMenuSub ref={containerRef} className="relative">
      <motion.span
        aria-hidden
        style={{ top, height, opacity }}
        className="bezel-chip pointer-events-none absolute inset-x-2.5 z-0"
      >
      </motion.span>
      {items.map((item) => {
        const isActive = item.url === pathname

        return (
          <SidebarMenuSubItem key={item.title}>
            {isActive && (
              <svg
                aria-hidden
                width={BRANCH_W}
                height={BRANCH_H}
                viewBox={`0 0 ${BRANCH_W} ${BRANCH_H}`}
                className="absolute right-full top-1/2 -translate-y-1/2 overflow-visible"
              >
                <motion.path
                  d={`M ${LINE_X} 0 C ${LINE_X} 11, 4 ${BRANCH_H / 2}, ${BRANCH_W + 1} ${BRANCH_H / 2}`}
                  fill="none"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  className="stroke-sidebar-primary"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.35, delay: BRANCH_DELAY, ease: "easeOut" }}
                />
                <motion.circle
                  cx={LINE_X}
                  cy={0}
                  r={2.5}
                  className="fill-sidebar-primary"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 22, delay: BRANCH_DELAY }}
                />
              </svg>
            )}
            <SidebarMenuSubButton
              asChild
              isActive={isActive}
              className="relative z-10 -translate-x-0 rounded-lg text-muted-foreground focus-visible:ring-inset data-[size=md]:text-[14px] transition-colors duration-300 hover:text-sidebar-foreground data-active:bg-transparent data-active:font-medium data-active:text-sidebar-foreground"
            >
              <Link to={item.url} data-nav-url={item.url}>
                <motion.span
                  whileHover={{ x: 3 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  {item.title}
                </motion.span>
              </Link>
            </SidebarMenuSubButton>
          </SidebarMenuSubItem>
        )
      })}
    </SidebarMenuSub>
  )
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { pathname } = useLocation()

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="/">
                <motion.div
                  whileHover={{ rotate: -8, scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                >
                  <GalleryVerticalEndIcon className="size-4" />
                </motion.div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold tracking-tight">DitherUI</span>
                  <span className="text-xs text-muted-foreground">Documentation · v1.0.0</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {data.navMain.map((item, index) => (
              <SidebarMenuItem key={item.title} className="mb-2">
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 28, delay: index * 0.05 }}
                  className="flex items-center justify-between px-2 py-1.5 text-xs font-medium tracking-wider text-muted-foreground uppercase"
                >
                  {item.title}
                  {item.title !== GUIDES_TITLE && (
                    <span className="bezel-chip rounded-full! px-1.5 py-0.5 text-[10px] tracking-normal tabular-nums">
                      {item.items.length}
                    </span>
                  )}
                </motion.div>
                {item.items?.length ? (
                  <NavGroupIndicator items={item.items} pathname={pathname} />
                ) : null}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-0">
        <SidebarPromo />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

import * as React from "react"
import { Link, useLocation } from "@tanstack/react-router"
import { animate, motion, useMotionValue } from "framer-motion"

import {
  Sidebar,
  SidebarContent,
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
import { GalleryVerticalEndIcon } from "lucide-react"
import { docsNav as data } from "@/lib/docs-nav"

// Two-phase indicator: phase one snaps the leading edge ahead and lets the
// pill dilate to span both slots; phase two brings the trailing edge home
// with a slight overshoot. Splitting the move like this (rather than easing
// straight from A to B) is what makes it read as one continuous piece of
// glass rather than a box that teleports.
const STRETCH_DURATION = 0.3
const STRETCH_EASE = [0.45, 0.05, 0.25, 1] as const
const SETTLE_DURATION = 0.55
const SETTLE_EASE_POSITION = [0.22, 1.1, 0.36, 1] as const
const SETTLE_EASE_SIZE = [0.22, 1.12, 0.36, 1] as const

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
      const prevActive = prevRect.current
      const movingDown = nextRect.top >= prevActive.top
      const stretch = movingDown
        ? { top: prevActive.top, height: nextRect.top + nextRect.height - prevActive.top }
        : { top: nextRect.top, height: prevActive.top + prevActive.height - nextRect.top }

      opacity.set(1)
      Promise.all([
        animate(top, stretch.top, { duration: STRETCH_DURATION, ease: STRETCH_EASE }),
        animate(height, stretch.height, { duration: STRETCH_DURATION, ease: STRETCH_EASE }),
      ]).then(() => {
        animate(top, nextRect.top, { duration: SETTLE_DURATION, ease: SETTLE_EASE_POSITION })
        animate(height, nextRect.height, { duration: SETTLE_DURATION, ease: SETTLE_EASE_SIZE })
      })
    }

    prevRect.current = nextRect
  }, [activeUrl, items, opacity, top, height])

  return (
    <SidebarMenuSub ref={containerRef} className="relative">
      <motion.span
        aria-hidden
        style={{ top, height, opacity }}
        className="pointer-events-none absolute inset-x-2.5 z-0 rounded-md bg-sidebar-accent ring-1 ring-sidebar-border"
      >
        <span className="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-sidebar-primary" />
      </motion.span>
      {items.map((item) => {
        const isActive = item.url === pathname

        return (
          <SidebarMenuSubItem key={item.title}>
            <SidebarMenuSubButton
              asChild
              isActive={isActive}
              className="relative z-10 text-muted-foreground transition-colors duration-300 hover:text-sidebar-foreground data-active:bg-transparent data-active:font-medium data-active:text-sidebar-foreground"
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
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                >
                  <GalleryVerticalEndIcon className="size-4" />
                </motion.div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold tracking-tight">MorphUI</span>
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
                  <span className="rounded-full bg-sidebar-accent px-1.5 py-0.5 text-[10px] tracking-normal tabular-nums">
                    {item.items.length}
                  </span>
                </motion.div>
                {item.items?.length ? (
                  <NavGroupIndicator items={item.items} pathname={pathname} />
                ) : null}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}

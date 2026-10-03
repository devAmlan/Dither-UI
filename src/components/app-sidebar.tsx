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

const data = {
  navMain: [
    {
      title: "AI Agents",
      url: "#",
      items: [
        { title: "Prompt Input", url: "/docs/components/prompt-input" },
        { title: "Agent Task List", url: "/docs/components/agent-task-list" },
        { title: "Code Block", url: "/docs/components/code-block" },
        { title: "Inline Diff", url: "/docs/components/agent-inline-diff" },
        { title: "Agent Console", url: "/docs/components/agent-console" },
        { title: "Agent Run", url: "/docs/components/agent-run" },
      ],
    },
    {
      title: "Components",
      url: "#",
      items: [
        { title: "Button", url: "/docs/components/button" },
        { title: "Avatar", url: "/docs/components/avatar" },
        { title: "Select", url: "/docs/components/select" },
        { title: "Checkbox", url: "/docs/components/checkbox" },
        { title: "Radio Group", url: "/docs/components/radio-group" },
        { title: "Switch", url: "/docs/components/switch" },
        { title: "Dialog", url: "/docs/components/dialog" },
        { title: "Tabs", url: "/docs/components/tabs" },
        { title: "Popover", url: "/docs/components/popover" },
        { title: "Accordion", url: "/docs/components/accordion" },
        { title: "Table", url: "/docs/components/table" },
        { title: "Icon Transition", url: "/docs/components/icon-transition" },
        { title: "Badge", url: "/docs/components/badge" },
        { title: "Progress", url: "/docs/components/progress" },
        { title: "Slider", url: "/docs/components/slider" },
        { title: "Textarea", url: "/docs/components/textarea" },
        { title: "Pagination", url: "/docs/components/pagination" },
        { title: "Command Menu", url: "/docs/components/command-menu" },
        { title: "Combobox", url: "/docs/components/combobox" },
        { title: "Tooltip", url: "/docs/components/tooltip" },
        { title: "Sheet", url: "/docs/components/sheet" },
        { title: "Calendar", url: "/docs/components/calendar" },
        { title: "Date Picker", url: "/docs/components/date-picker" },
        { title: "Skeleton", url: "/docs/components/skeleton" },
        { title: "Toast", url: "/docs/components/toast" },
        { title: "Dropdown Menu", url: "/docs/components/dropdown-menu" },
        { title: "Mention Input", url: "/docs/components/mention-input" },
      ],
    },
    {
      title: "Blocks",
      url: "#",
      items: [
        { title: "Dialog Blocks", url: "/docs/blocks/dialog-blocks" },
        { title: "Schedule Blocks", url: "/docs/blocks/schedule-blocks" },
        { title: "Auth Blocks", url: "/docs/blocks/auth-blocks" },
        { title: "Card Blocks", url: "/docs/blocks/card-blocks" },
        { title: "List Blocks", url: "/docs/blocks/list-blocks" },
        { title: "Calendar Blocks", url: "/docs/blocks/calendar-blocks" },
        // { title: "Text Blocks", url: "/docs/blocks/text-blocks" }, // v2
        // { title: "Profile Blocks", url: "/docs/blocks/profile-blocks" }, // v2
        // { title: "Dock Blocks", url: "/docs/blocks/dock-blocks" }, // v2
      ],
    },
    {
      title: "Animations",
      url: "#",
      items: [],
    },
  ],
}

// Two-phase indicator: phase one snaps the leading edge ahead and lets the
// pill dilate to span both slots; phase two brings the trailing edge home
// with a slight overshoot. Splitting the move like this (rather than easing
// straight from A to B) is what makes it read as one continuous piece of
// glass rather than a box that teleports.
const STRETCH_DURATION = 0.13
const STRETCH_EASE = [0.32, 0.72, 0.24, 1] as const
const SETTLE_DURATION = 0.26
const SETTLE_EASE_POSITION = [0.28, 1.28, 0.36, 1] as const
const SETTLE_EASE_SIZE = [0.24, 1.34, 0.38, 1] as const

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
        className="pointer-events-none absolute inset-x-2.5 z-0 rounded-md bg-sidebar-accent"
      />
      {items.map((item) => {
        const isActive = item.url === pathname

        return (
          <SidebarMenuSubItem key={item.title}>
            <SidebarMenuSubButton
              asChild
              isActive={isActive}
              className="relative z-10 transition-colors duration-200 data-active:bg-transparent"
            >
              <Link to={item.url} data-nav-url={item.url}>
                <motion.span
                  whileHover={{ x: 3 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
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
              <a href="#">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <GalleryVerticalEndIcon className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">Documentation</span>
                  <span className="">v1.0.0</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {data.navMain.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild>
                  <a href={item.url} className="font-medium">
                    {item.title}
                  </a>
                </SidebarMenuButton>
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

import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { MagnifyingDock } from "@/components/magnifying-dock"

const magnifyingDockCode = `import * as React from "react"
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import {
  CalendarIcon,
  FolderIcon,
  ImageIcon,
  MailIcon,
  MessageSquareIcon,
  MusicIcon,
  NotebookPenIcon,
  TerminalIcon,
  Trash2Icon,
} from "lucide-react"

import { cn } from "@/lib/utils"

type DockApp = {
  name: string
  icon: React.ElementType
  active?: boolean
}

const DOCK_APPS: DockApp[] = [
  { name: "Finder", icon: FolderIcon, active: true },
  { name: "Messages", icon: MessageSquareIcon, active: true },
  { name: "Mail", icon: MailIcon },
  { name: "Calendar", icon: CalendarIcon },
  { name: "Notes", icon: NotebookPenIcon },
  { name: "Music", icon: MusicIcon },
  { name: "Photos", icon: ImageIcon },
  { name: "Terminal", icon: TerminalIcon, active: true },
]

// Same radial-orb family as the Avatar component — keeps the dock's icon
// colors consistent with the rest of the library instead of plain gray tiles.
const DOCK_GRADIENTS = [
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.75_0.17_335),_oklch(0.48_0.22_300)_75%)]",
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.78_0.13_250),_oklch(0.5_0.22_288)_75%)]",
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.82_0.17_145),_oklch(0.72_0.15_195)_75%)]",
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.72_0.18_30),_oklch(0.65_0.19_55)_75%)]",
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.83_0.15_80),_oklch(0.65_0.21_350)_75%)]",
]

const BASE_SIZE = 44
const MAGNIFIED_SIZE = 76
const MAGNIFY_DISTANCE = 140

function DockIcon({ app, index, mouseX }: { app: DockApp; index: number; mouseX: MotionValue<number> }) {
  const ref = React.useRef<HTMLButtonElement>(null)
  const [hovered, setHovered] = React.useState(false)
  const controls = useAnimationControls()

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect()
    if (!bounds) return MAGNIFY_DISTANCE
    return value - (bounds.left + bounds.width / 2)
  })

  const sizeTarget = useTransform(
    distance,
    [-MAGNIFY_DISTANCE, 0, MAGNIFY_DISTANCE],
    [BASE_SIZE, MAGNIFIED_SIZE, BASE_SIZE]
  )
  const size = useSpring(sizeTarget, { mass: 0.1, stiffness: 150, damping: 12 })
  const iconSize = useTransform(size, (value) => value * 0.5)

  function handleClick() {
    controls.start({ y: [0, -14, 0], transition: { duration: 0.4, ease: "easeOut" } })
  }

  return (
    <div className="relative flex flex-col items-center">
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute -top-9 rounded-md bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background shadow-md"
          >
            {app.name}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        ref={ref}
        type="button"
        aria-label={app.name}
        style={{ width: size, height: size }}
        animate={controls}
        whileTap={{ scale: 0.96 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={handleClick}
        className={cn(
          "flex aspect-square items-center justify-center rounded-2xl text-white/95 shadow-sm ring-1 ring-black/10",
          DOCK_GRADIENTS[index % DOCK_GRADIENTS.length]
        )}
      >
        <motion.span style={{ width: iconSize, height: iconSize }} className="flex items-center justify-center">
          <app.icon className="size-full" />
        </motion.span>
      </motion.button>

      <span
        className={cn(
          "mt-1 size-1 rounded-full bg-foreground/70 transition-opacity",
          app.active ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  )
}

export type MagnifyingDockProps = React.ComponentProps<"div">

function MagnifyingDock({ className, ...props }: MagnifyingDockProps) {
  const mouseX = useMotionValue(Infinity)

  return (
    <div
      data-slot="magnifying-dock"
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "flex w-fit items-end gap-3 rounded-2xl border bg-background/80 px-3 pt-3 pb-2 shadow-lg backdrop-blur-md",
        className
      )}
      {...props}
    >
      {DOCK_APPS.map((app, index) => (
        <DockIcon key={app.name} app={app} index={index} mouseX={mouseX} />
      ))}
      <div className="mx-1 mb-2 h-9 w-px self-end bg-border" />
      <DockIcon app={{ name: "Trash", icon: Trash2Icon }} index={DOCK_APPS.length} mouseX={mouseX} />
    </div>
  )
}

export { MagnifyingDock }`

const magnifyingDockUsageCode = `import { MagnifyingDock } from "@/components/magnifying-dock"

export function Example() {
  return <MagnifyingDock />
}`

const magnifyingDockProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function DockBlocksPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Blocks</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Dock Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Dock Blocks</h1>
        <p className="text-muted-foreground">
          macOS-style docks and app launchers — cursor-driven magnification,
          running-app indicators, and launch animations.
        </p>
      </div>

      <ComponentDocSection
        title="Magnifying Dock"
        description="A real magnetic-proximity dock, not a discrete hover scale — each icon's size is a spring driven by its distance from the cursor (useMotionValue + useTransform + useSpring), so neighbors grow too, with falloff. Hover for a name tooltip, click for a launch bounce, and a dot under running apps — divided from Trash by a hairline like the real thing."
        component="magnifying-dock"
        code={magnifyingDockCode}
        filename="components/magnifying-dock.tsx"
        usageCode={magnifyingDockUsageCode}
        props={magnifyingDockProps}
        renderPreview={() => <MagnifyingDock />}
      />
    </div>
  )
}

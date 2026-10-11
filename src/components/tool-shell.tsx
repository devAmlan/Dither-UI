import * as React from "react"
import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, LayersIcon } from "lucide-react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Bezel } from "@/components/bezel"
import { Slider } from "@/components/ui/slider"
import { docsNav } from "@/lib/docs-nav"
import { Tools, type ToolEntry } from "@/lib/tools"


export function ControlGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{title}</h2>
      {children}
    </section>
  )
}

export function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (hex: string) => void }) {
  return (
    <label className="flex flex-1 items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm">
      {label}
      <input
        type="color"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="size-6 cursor-pointer rounded border-0 bg-transparent p-0"
      />
    </label>
  )
}

/** Pill in the corner of a preview that flips between the edited result and the untouched original. */
export function CompareToggle({ showOriginal, onChange }: { showOriginal: boolean; onChange: (showOriginal: boolean) => void }) {
  const pillId = React.useId()
  const options = [
    { label: "Edited", original: false },
    { label: "Original", original: true },
  ] as const
  return (
    <div className="bezel-frame-sm absolute top-3 right-3 z-10 flex rounded-full! text-xs font-medium backdrop-blur">
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          aria-pressed={showOriginal === option.original}
          onClick={() => onChange(option.original)}
          className="relative cursor-pointer rounded-full px-3 py-1"
        >
          {showOriginal === option.original && (
            <motion.span layoutId={pillId} className="bezel-chip absolute inset-0 rounded-full!" transition={{ type: "spring", stiffness: 500, damping: 30 }} />
          )}
          <span className={showOriginal === option.original ? "relative text-foreground" : "relative text-muted-foreground"}>
            {option.label}
          </span>
        </button>
      ))}
    </div>
  )
}

/**
 * Full-height tool layout: a preview card beside a controls card of the same height. The controls scroll inside
 * their card and the actions stay pinned to its bottom edge.
 */
export function ToolWorkspace({
  preview,
  controls,
  actions,
  hideScrollbar = false,
}: {
  preview: React.ReactNode
  controls: React.ReactNode
  actions: React.ReactNode
  hideScrollbar?: boolean
}) {
  return (
    <div className="@container">
      <div className="grid gap-6 @3xl:h-[calc(100svh-8rem)] @3xl:grid-cols-[1fr_320px]">
        <Bezel>
          <div className="bezel-surface relative flex h-full min-h-[28rem] items-center justify-center overflow-hidden p-4">
            {preview}
          </div>
        </Bezel>
        <div className="@3xl:relative">
          <Bezel className="flex flex-col @3xl:absolute @3xl:inset-0">
            <div className="bezel-surface flex min-h-0 flex-1 flex-col overflow-hidden">
              <div className={cn("min-h-0 flex-1 space-y-5 overflow-y-auto p-4", hideScrollbar && "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden")}>
                {controls}
              </div>
              <div className="space-y-2 border-t p-4">{actions}</div>
            </div>
          </Bezel>
        </div>
      </div>
    </div>
  )
}

export function SliderRow({
  label,
  value,
  display,
  range,
  onChange,
}: {
  label: string
  value: number
  display: string
  range: { min: number; max: number; step: number }
  onChange: (value: number) => void
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="text-muted-foreground tabular-nums">{display}</span>
      </div>
      <Slider min={range.min} max={range.max} step={range.step} value={[value]} onValueChange={([next]) => onChange(next)} />
    </div>
  )
}

const DocsPrefix = { Components: "/docs/components/", Blocks: "/docs/blocks/" } as const

/** Pure: how many distinct docs pages live under a URL prefix (groups can list the same page twice). */
function countDocPages(prefix: string) {
  const urls = docsNav.navMain.flatMap((group) => group.items.map((item) => item.url))
  return new Set(urls.filter((url) => url.startsWith(prefix))).size
}

const LibraryStats = [
  { value: String(countDocPages(DocsPrefix.Components)), label: "Components" },
  { value: String(countDocPages(DocsPrefix.Blocks)), label: "Blocks" },
  { value: "1 / week", label: "New drops" },
] as const

const ExploreLinkSizes = {
  default: { link: "h-12 gap-4 pl-6 text-base", tile: "size-10", arrow: "size-5" },
  sm: { link: "h-9 gap-3 pl-4 text-sm", tile: "size-7", arrow: "size-4" },
} as const
type ExploreLinkSize = keyof typeof ExploreLinkSizes

/** Green stitched call-to-action with a black arrow tile; sends visitors to the component library docs. */
export function ExploreLink({ label, size = "default", className }: { label: string; size?: ExploreLinkSize; className?: string }) {
  const styles = ExploreLinkSizes[size]
  return (
    <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} className={className}>
      <Link
        to="/docs"
        className={cn("group relative flex items-center justify-between overflow-hidden rounded-xl border border-dashed border-chart-1/60 bg-chart-1 py-1 pr-1 font-semibold text-black shadow-[0_0_0_4px_color-mix(in_oklab,var(--chart-1)_20%,transparent)] transition-shadow hover:shadow-[0_0_0_6px_color-mix(in_oklab,var(--chart-1)_30%,transparent)]", styles.link)}
      >
        <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/40 transition-transform duration-700 ease-out group-hover:translate-x-[600%]" />
        <span className="relative">{label}</span>
        <span className={cn("relative flex items-center justify-center rounded-lg bg-black text-chart-1", styles.tile)}>
          <ArrowRightIcon className={cn("transition-transform duration-200 group-hover:-rotate-45", styles.arrow)} />
        </span>
      </Link>
    </motion.div>
  )
}

/** Compact card that sends visitors from a free tool to the component library docs. */
export function LibraryCard({ inline = false }: { inline?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.15 }}
      className={cn("bezel-frame", !inline && "flex flex-1 flex-col")}
    >
      <div className={cn("bezel-surface flex gap-3 p-4", inline ? "flex-col @2xl:flex-row @2xl:items-center @2xl:gap-5" : "flex-1 flex-col")}>
      <span className="bezel-chip flex size-9 items-center justify-center rounded-xl!">
        <LayersIcon className="size-4 text-chart-1" />
      </span>
      <div className="space-y-1">
        <h2 className="font-semibold tracking-tight">Like this? There's a whole library.</h2>
        <p className="text-sm text-muted-foreground">
          Animated React components and blocks with live previews. Copy the code and make it yours.
        </p>
      </div>
      {!inline && (
      <dl className="mt-2 grid grid-cols-3 gap-2">
        {LibraryStats.map((stat) => (
          <div key={stat.label} className="bezel-chip rounded-xl! px-2 py-3 text-center">
            <dd className="text-lg font-semibold tracking-tight text-chart-1">{stat.value}</dd>
            <dt className="text-xs text-muted-foreground">{stat.label}</dt>
          </div>
        ))}
      </dl>
      )}
      <ExploreLink label="Explore the component library" className={cn(inline ? "@2xl:ml-auto" : "mt-auto")} />
      </div>
    </motion.div>
  )
}

/** "Explore other free tools" strip shown under every tool; `current` is left out of the list. */
export function MoreTools({ current }: { current: ToolEntry["to"] }) {
  const others = Tools.filter((tool) => tool.to !== current)
  return (
    <section className="space-y-4 pt-6">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight">Explore more free tools</h2>
        <Link to="/tools" className="text-sm font-medium text-chart-1 hover:underline">
          View all
        </Link>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {others.map((tool) => (
          <li key={tool.to}>
            <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 400, damping: 28 }} className="h-full">
              <Bezel className="h-full">
              <Link to={tool.to} className="bezel-surface group flex h-full flex-col gap-3 p-4 transition-colors">
                <span className="bezel-chip flex size-9 items-center justify-center rounded-xl!">
                  <tool.icon className="size-4" />
                </span>
                <span className="text-sm font-semibold tracking-tight">{tool.title}</span>
                <span className="mt-auto flex items-center gap-1.5 text-sm font-medium text-chart-1">
                  Explore
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
              </Bezel>
            </motion.div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Pill-highlight segmented control; `labels` maps each option value to its display text. */
export function Segmented<T extends string>({
  value,
  options,
  labels,
  onChange,
}: {
  value: T
  options: readonly T[]
  labels: Record<T, string>
  onChange: (value: T) => void
}) {
  const pillId = React.useId()
  return (
    <div className="bezel-frame-sm flex">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className="relative flex-1 cursor-pointer rounded-lg px-2 py-1 text-xs transition-transform active:scale-95"
        >
          {value === option && <motion.span layoutId={pillId} className="bezel-chip absolute inset-0" transition={{ type: "spring", stiffness: 500, damping: 30 }} />}
          <span className={cn("relative", value === option ? "text-foreground" : "text-muted-foreground")}>{labels[option]}</span>
        </button>
      ))}
    </div>
  )
}


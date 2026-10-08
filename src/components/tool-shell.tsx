import * as React from "react"
import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, LayersIcon } from "lucide-react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { docsNav } from "@/lib/docs-nav"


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
    <div className="absolute top-3 right-3 z-10 flex gap-0.5 rounded-full border bg-background/80 p-0.5 text-xs font-medium backdrop-blur">
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          aria-pressed={showOriginal === option.original}
          onClick={() => onChange(option.original)}
          className="relative cursor-pointer rounded-full px-3 py-1"
        >
          {showOriginal === option.original && (
            <motion.span layoutId={pillId} className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 500, damping: 30 }} />
          )}
          <span className={showOriginal === option.original ? "relative text-primary-foreground" : "relative text-muted-foreground"}>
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
export function ToolWorkspace({ preview, controls, actions }: { preview: React.ReactNode; controls: React.ReactNode; actions: React.ReactNode }) {
  return (
    <div className="@container">
      <div className="grid gap-6 @3xl:h-[calc(100svh-8rem)] @3xl:grid-cols-[1fr_320px]">
        <div className="relative flex min-h-[28rem] items-center justify-center overflow-hidden rounded-2xl border bg-muted/40 p-4">
          {preview}
        </div>
        <div className="@3xl:relative">
          <div className="flex flex-col rounded-2xl border bg-card @3xl:absolute @3xl:inset-0 @3xl:overflow-hidden">
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4">
            {controls}
            </div>
            <div className="space-y-2 border-t p-4">{actions}</div>
          </div>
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
  { value: "1 / day", label: "New drops" },
] as const

/** Compact card that sends visitors from a free tool to the component library docs. */
export function LibraryCard({ inline = false }: { inline?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.15 }}
      className={cn("flex gap-3 rounded-2xl border bg-card p-4", inline ? "flex-col @2xl:flex-row @2xl:items-center @2xl:gap-5" : "flex-1 flex-col")}
    >
      <span className="flex size-9 items-center justify-center rounded-xl border bg-background">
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
          <div key={stat.label} className="rounded-xl border bg-background px-2 py-3 text-center">
            <dd className="text-lg font-semibold tracking-tight text-chart-1">{stat.value}</dd>
            <dt className="text-xs text-muted-foreground">{stat.label}</dt>
          </div>
        ))}
      </dl>
      )}
      <Button asChild className={cn("h-12 gap-2.5 rounded-xl bg-chart-1 px-8 text-base font-semibold text-black hover:bg-chart-1/85 [&_svg]:size-5", inline ? "@2xl:ml-auto @2xl:w-auto" : "mt-auto w-full")}>
        <Link to="/docs">
          Explore the component library <ArrowRightIcon />
        </Link>
      </Button>
    </motion.div>
  )
}

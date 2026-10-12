import * as React from "react"
import { CheckIcon, CopyIcon, PlayIcon } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { ControlGroup, LibraryCard, SliderRow, MoreTools } from "@/components/tool-shell"
import { ToolSpring } from "@/lib/tool-utils"
import {
  buildBezierCurve,
  buildSpringCurve,
  overshootPercent,
  type BezierConfig,
  type Point,
  type SpringConfig,
} from "@/lib/spring-easing"

const CurveKind = { Spring: "spring", Easing: "easing" } as const
type CurveKind = (typeof CurveKind)[keyof typeof CurveKind]

const KindLabels: Record<CurveKind, string> = { spring: "Spring", easing: "Easing" }
const KindOrder = [CurveKind.Spring, CurveKind.Easing] as const

const SpringRanges = {
  stiffness: { min: 20, max: 1000, step: 1 },
  damping: { min: 1, max: 80, step: 1 },
  mass: { min: 0.2, max: 5, step: 0.1 },
} as const
const DURATION_RANGE = { min: 0.1, max: 2, step: 0.05 } as const
const BEZIER_X = { min: 0, max: 1, step: 0.01 } as const
const BEZIER_Y = { min: -1, max: 2, step: 0.01 } as const

const SpringPresets: { name: string; config: SpringConfig }[] = [
  { name: "Snappy", config: { stiffness: 500, damping: 30, mass: 1 } },
  { name: "Bouncy", config: { stiffness: 300, damping: 10, mass: 1 } },
  { name: "Gentle", config: { stiffness: 120, damping: 14, mass: 1 } },
  { name: "Stiff", config: { stiffness: 900, damping: 40, mass: 1 } },
  { name: "Slow", config: { stiffness: 60, damping: 20, mass: 1 } },
]

const EasingPresets: { name: string; curve: BezierConfig }[] = [
  { name: "Ease", curve: [0.25, 0.1, 0.25, 1] },
  { name: "Ease in-out", curve: [0.42, 0, 0.58, 1] },
  { name: "Out expo", curve: [0.16, 1, 0.3, 1] },
  { name: "In back", curve: [0.36, 0, 0.66, -0.56] },
  { name: "Out back", curve: [0.34, 1.56, 0.64, 1] },
]

const TRACK_PX = 240
const GRAPH = { width: 320, height: 200, pad: 16 } as const
const COPIED_MS = 1500

const CopyTarget = { Snippet: "snippet", Transition: "transition" } as const
type CopyTarget = (typeof CopyTarget)[keyof typeof CopyTarget]

/** Pure: SVG path through the points, scaled into the graph with the y-range padded for overshoot. */
function buildGraphPath(points: readonly Point[], yMin: number, yMax: number) {
  const innerW = GRAPH.width - GRAPH.pad * 2
  const innerH = GRAPH.height - GRAPH.pad * 2
  return points
    .map(([x, y], i) => {
      const px = GRAPH.pad + x * innerW
      const py = GRAPH.pad + (1 - (y - yMin) / (yMax - yMin)) * innerH
      return `${i === 0 ? "M" : "L"}${px.toFixed(1)} ${py.toFixed(1)}`
    })
    .join(" ")
}

export function SpringEasingPage() {
  const [kind, setKind] = React.useState<CurveKind>(CurveKind.Spring)
  const [spring, setSpring] = React.useState<SpringConfig>(SpringPresets[0].config)
  const [bezier, setBezier] = React.useState<BezierConfig>(EasingPresets[0].curve)
  const [duration, setDuration] = React.useState(0.6)
  const [replayKey, setReplayKey] = React.useState(0)
  const [copied, setCopied] = React.useState<CopyTarget | null>(null)

  const springCurve = React.useMemo(() => buildSpringCurve(spring), [spring])
  const bezierPoints = React.useMemo(() => buildBezierCurve(bezier), [bezier])
  const points = kind === CurveKind.Spring ? springCurve.points : bezierPoints
  const seconds = kind === CurveKind.Spring ? springCurve.seconds : duration
  const overshoot = overshootPercent(points)

  const yValues = points.map(([, y]) => y)
  const yMin = Math.min(0, ...yValues) - 0.05
  const yMax = Math.max(1, ...yValues) + 0.05
  const path = buildGraphPath(points, yMin, yMax)
  const baselineY = (value: number) => GRAPH.pad + (1 - (value - yMin) / (yMax - yMin)) * (GRAPH.height - GRAPH.pad * 2)

  const transition =
    kind === CurveKind.Spring
      ? ({ type: "spring", stiffness: spring.stiffness, damping: spring.damping, mass: spring.mass } as const)
      : ({ duration, ease: bezier } as const)

  const transitionCode =
    kind === CurveKind.Spring
      ? `transition={{ type: "spring", stiffness: ${spring.stiffness}, damping: ${spring.damping}, mass: ${spring.mass} }}`
      : `transition={{ duration: ${duration}, ease: [${bezier.join(", ")}] }}`

  const snippet = `import { motion } from "framer-motion"

<motion.div
  initial={{ x: 0 }}
  animate={{ x: ${TRACK_PX} }}
  ${transitionCode}
/>`

  const replay = React.useCallback(() => setReplayKey((key) => key + 1), [])

  // Replay whenever the curve changes so the preview always shows the current settings.
  React.useEffect(() => {
    const timer = window.setTimeout(replay, 150)
    return () => window.clearTimeout(timer)
  }, [kind, spring, bezier, duration, replay])

  const handleCopy = async (text: string, which: CopyTarget) => {
    await navigator.clipboard.writeText(text)
    setCopied(which)
    window.setTimeout(() => setCopied(null), COPIED_MS)
  }

  const setBezierAt = (index: number, value: number) => {
    const next: [number, number, number, number] = [...bezier]
    next[index] = value
    setBezier(next)
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6">
        <h1 className="sr-only">Spring & Easing Visualiser</h1>

        <div className="@container">
          <div className="grid gap-6 @3xl:grid-cols-[1fr_340px]">
            <div className="space-y-6 rounded-2xl border bg-muted/40 p-5">
              <div className="space-y-1">
                <h2 className="text-balance text-xl font-semibold tracking-tight">Spring & Easing Visualiser</h2>
                <p className="max-w-md text-sm text-muted-foreground">
                  Tweak a spring or a cubic-bezier, see its curve and a live preview, then copy the Framer Motion config.
                </p>
              </div>

              <div className="grid gap-6 @2xl:grid-cols-2">
                <div className="rounded-xl border bg-background p-3">
                  <svg viewBox={`0 0 ${GRAPH.width} ${GRAPH.height}`} className="w-full" role="img" aria-label="Animation curve">
                    {[0, 1].map((value) => (
                      <line
                        key={value}
                        x1={GRAPH.pad}
                        x2={GRAPH.width - GRAPH.pad}
                        y1={baselineY(value)}
                        y2={baselineY(value)}
                        className="stroke-border"
                        strokeDasharray="4 4"
                      />
                    ))}
                    <motion.path
                      key={`${replayKey}-${path}`}
                      d={path}
                      fill="none"
                      className="stroke-chart-1"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: Math.min(seconds, 1.2), ease: "easeOut" }}
                    />
                  </svg>
                  <div className="flex justify-between px-1 pt-1 text-xs text-muted-foreground tabular-nums">
                    <span>0s</span>
                    <span>{overshoot > 0.5 ? `overshoots ${overshoot.toFixed(0)}%` : "no overshoot"}</span>
                    <span>{seconds.toFixed(2)}s</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 rounded-xl border bg-background p-4">
                  <div className="flex justify-center overflow-hidden py-6" style={{ minHeight: 120 }}>
                    <div className="relative" style={{ width: TRACK_PX + 48 }}>
                      <div className="absolute top-1/2 h-px w-full bg-border" />
                      <motion.div
                        key={replayKey}
                        initial={{ x: 0 }}
                        animate={{ x: TRACK_PX }}
                        transition={transition}
                        className="relative size-12 rounded-2xl bg-chart-1"
                      />
                    </div>
                  </div>
                  <Button variant="outline" onClick={replay}>
                    <PlayIcon /> Replay
                  </Button>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border bg-background">
                <div className="flex items-center justify-between gap-2 border-b px-3 py-2">
                  <span className="text-xs font-medium text-muted-foreground">Framer Motion</span>
                  <div className="flex gap-2">
                    {([
                      { target: CopyTarget.Transition, label: "Copy transition", text: transitionCode, primary: false },
                      { target: CopyTarget.Snippet, label: "Copy snippet", text: snippet, primary: true },
                    ] as const).map((item) => (
                      <Button
                        key={item.target}
                        size="sm"
                        variant={item.primary ? "default" : "outline"}
                        onClick={() => handleCopy(item.text, item.target)}
                        className={cn(item.primary && "bg-chart-1 font-medium text-background hover:bg-chart-1/90")}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={copied === item.target ? "done" : "idle"}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.12 }}
                            className="flex items-center gap-1.5"
                          >
                            {copied === item.target ? <CheckIcon /> : <CopyIcon />}
                            {copied === item.target ? "Copied" : item.label}
                          </motion.span>
                        </AnimatePresence>
                      </Button>
                    ))}
                  </div>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
                  <code>{snippet}</code>
                </pre>
              </div>
            </div>

            <div className="flex flex-col gap-4">
<div className="space-y-5 rounded-2xl border bg-card p-4">
              <div className="flex gap-1 rounded-lg border p-1">
                {KindOrder.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setKind(item)}
                    className="relative flex-1 cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium"
                  >
                    {kind === item && (
                      <motion.span layoutId="spring-easing-kind" className="absolute inset-0 rounded-md bg-primary" transition={ToolSpring} />
                    )}
                    <span className={cn("relative", kind === item && "text-primary-foreground")}>{KindLabels[item]}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {kind === CurveKind.Spring ? (
                  <motion.div
                    key="spring"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.12 }}
                    className="space-y-5"
                  >
                    <ControlGroup title="Presets">
                      <div className="flex flex-wrap gap-2">
                        {SpringPresets.map((preset) => (
                          <motion.button
                            key={preset.name}
                            type="button"
                            whileTap={{ scale: 0.94 }}
                            transition={ToolSpring}
                            onClick={() => setSpring(preset.config)}
                            className={cn(
                              "cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors hover:bg-muted",
                              JSON.stringify(preset.config) === JSON.stringify(spring) && "border-chart-1 text-chart-1"
                            )}
                          >
                            {preset.name}
                          </motion.button>
                        ))}
                      </div>
                    </ControlGroup>
                    <ControlGroup title="Spring">
                      <div className="space-y-4">
                        <SliderRow label="Stiffness" value={spring.stiffness} display={String(spring.stiffness)} range={SpringRanges.stiffness} onChange={(value) => setSpring({ ...spring, stiffness: value })} />
                        <SliderRow label="Damping" value={spring.damping} display={String(spring.damping)} range={SpringRanges.damping} onChange={(value) => setSpring({ ...spring, damping: value })} />
                        <SliderRow label="Mass" value={spring.mass} display={spring.mass.toFixed(1)} range={SpringRanges.mass} onChange={(value) => setSpring({ ...spring, mass: Number(value.toFixed(1)) })} />
                      </div>
                    </ControlGroup>
                  </motion.div>
                ) : (
                  <motion.div
                    key="easing"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.12 }}
                    className="space-y-5"
                  >
                    <ControlGroup title="Presets">
                      <div className="flex flex-wrap gap-2">
                        {EasingPresets.map((preset) => (
                          <motion.button
                            key={preset.name}
                            type="button"
                            whileTap={{ scale: 0.94 }}
                            transition={ToolSpring}
                            onClick={() => setBezier(preset.curve)}
                            className={cn(
                              "cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors hover:bg-muted",
                              preset.curve.join() === bezier.join() && "border-chart-1 text-chart-1"
                            )}
                          >
                            {preset.name}
                          </motion.button>
                        ))}
                      </div>
                    </ControlGroup>
                    <ControlGroup title="Cubic bezier">
                      <div className="space-y-4">
                        {(["x1", "y1", "x2", "y2"] as const).map((label, index) => (
                          <SliderRow
                            key={label}
                            label={label}
                            value={bezier[index]}
                            display={bezier[index].toFixed(2)}
                            range={index % 2 === 0 ? BEZIER_X : BEZIER_Y}
                            onChange={(value) => setBezierAt(index, value)}
                          />
                        ))}
                        <SliderRow label="Duration" value={duration} display={`${duration.toFixed(2)}s`} range={DURATION_RANGE} onChange={setDuration} />
                      </div>
                    </ControlGroup>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
<LibraryCard />
</div>
          </div>
        </div>

        <MoreTools current="/tools/spring-easing" />
      </main>
    </div>
  )
}

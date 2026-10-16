import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ditherui/motion-command"
import { DEFAULT_MODELS, LEVEL_ORDER, type ModelLevel, type ModelOption } from "@/lib/models"

const SPRING = { type: "spring", stiffness: 500, damping: 34 } as const
const SURFACE_SPRING = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 } as const
const OPEN_WIDTH = 320
const EDGE_GAP = 8 // space kept between the open panel and the right edge of its clipping container
const CHEVRON_INSET = 30 // icon width plus its edge padding

export function ModelLogo({ model, className }: { model: ModelOption; className?: string }) {
  if (model.monoLogo) {
    return (
      <span
        aria-hidden
        className={cn("block shrink-0 bg-current", className)}
        style={{ maskImage: `url(${JSON.stringify(model.logo)})`, maskSize: "contain", maskRepeat: "no-repeat", maskPosition: "center" }}
      />
    )
  }
  return <img src={model.logo} alt="" className={cn("shrink-0", className)} />
}

/** Right edge of the nearest ancestor that clips its content (the phone frame in docs, a card, the viewport otherwise). */
function getClipRight(el: HTMLElement): number {
  for (let node = el.parentElement; node; node = node.parentElement) {
    if (getComputedStyle(node).overflowX !== "visible") return node.getBoundingClientRect().right
  }
  return window.innerWidth
}

/** Four bars that fill up to the chosen level — a quick read on how much effort is selected. */
export function LevelGauge({ level }: { level: ModelLevel }) {
  const filled = LEVEL_ORDER.indexOf(level) + 1
  return (
    <span aria-hidden className="flex h-3 items-end gap-px">
      {LEVEL_ORDER.map((_, i) => (
        <motion.span
          key={i}
          animate={{ opacity: i < filled ? 1 : 0.25, scaleY: i < filled ? 1 : 0.6 }}
          transition={{ type: "spring", stiffness: 500, damping: 24, delay: i * 0.03 }}
          style={{ height: `${50 + i * 17}%`, originY: 1 }}
          className="w-[3px] rounded-[1px] bg-current"
        />
      ))}
    </span>
  )
}

type ModelSelectorOwnProps = {
  /** Models offered in the picker. */
  models?: ModelOption[]
  /** Controlled model id. */
  modelId?: string
  /** Initial model id when uncontrolled. Defaults to the first model. */
  defaultModelId?: string
  /** Extra classes for the root element. */
  className?: string
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the open state changes. */
  onOpenChange?: (open: boolean) => void
  /** Called when the model or effort level changes. */
  onChange?: (model: ModelOption, level: ModelLevel | null) => void
}

export type ModelSelectorProps = ModelSelectorOwnProps & Omit<React.ComponentProps<"div">, keyof ModelSelectorOwnProps>

/** The trigger is the picker: a surface grows from the pill's own size into the full panel, in width and height, with the pill's row staying put on top and the search, models and effort controls fading in beneath. */
function ModelSelector({ models = DEFAULT_MODELS, modelId: modelIdProp, defaultModelId, className, onChange, open: openProp, defaultOpen = false, onOpenChange, ...props }: ModelSelectorProps) {
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange })
  const [slot, setSlot] = React.useState({ width: 0, height: 0 })
  const [panelHeight, setPanelHeight] = React.useState(0)
  const slotRef = React.useRef<HTMLDivElement>(null)
  const panelRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const [modelId, setModelId] = useControllableState({ value: modelIdProp, defaultValue: defaultModelId ?? models[0].id })
  const model = models.find((m) => m.id === modelId) ?? models[0]
  const [level, setLevel] = React.useState<ModelLevel | null>(model.defaultLevel ?? model.levels[0] ?? null)
  const providers = [...new Set(models.map((m) => m.provider))]

  React.useEffect(() => {
    // Measure the pill itself, not the slot: in a stretching flex parent the slot can grow tall, and the surface would follow it.
    const el = triggerRef.current
    if (!el) return
    const measure = () => setSlot({ width: el.offsetWidth, height: el.offsetHeight })
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    measure()
    return () => observer.disconnect()
  }, [])

  // The panel is always laid out at its natural height (the surface just clips it), so its measured height is the open height.
  React.useEffect(() => {
    const el = panelRef.current
    if (!el) return
    const measure = () => setPanelHeight(el.offsetHeight)
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    measure()
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (!open) return
    function handlePointerDown(e: PointerEvent) {
      if (e.target instanceof Node && !slotRef.current?.contains(e.target)) setOpen(false)
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    const frame = requestAnimationFrame(() => slotRef.current?.querySelector("input")?.focus())
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, setOpen])

  const [room, setRoom] = React.useState(OPEN_WIDTH)

  // Measured on open so a narrow container (a phone) gets a narrower panel instead of a clipped one.
  React.useLayoutEffect(() => {
    if (open && slotRef.current) setRoom(getClipRight(slotRef.current) - slotRef.current.getBoundingClientRect().left - EDGE_GAP)
  }, [open])

  const surfaceWidth = open ? Math.max(slot.width, Math.min(OPEN_WIDTH, room)) : slot.width

  function selectModel(next: ModelOption) {
    // Keep the current level when the new model supports it, otherwise fall back to its default.
    const nextLevel = level && next.levels.includes(level) ? level : (next.defaultLevel ?? next.levels[0] ?? null)
    setModelId(next.id)
    setLevel(nextLevel)
    onChange?.(next, nextLevel)
  }

  function selectLevel(next: ModelLevel) {
    setLevel(next)
    onChange?.(model, next)
  }

  return (
    // The slot keeps the pill's size in the page flow; the surface behind it is what grows.
    <div data-slot="model-selector" data-state={open ? "open" : "closed"} {...props} ref={slotRef} className={cn("relative inline-block h-fit self-start", open && "z-50", className)}>
      <motion.div
        initial={false}
        animate={{
          width: surfaceWidth,
          height: open ? Math.max(panelHeight, slot.height) : slot.height,
          borderRadius: open ? 20 : 18,
          boxShadow: open ? "0 18px 36px -10px rgba(0,0,0,0.35)" : "0 0 0 0 rgba(0,0,0,0)",
        }}
        transition={SURFACE_SPRING}
        className="absolute top-0 left-0 overflow-hidden border bg-popover text-popover-foreground"
      >
        <motion.div
          ref={panelRef}
          inert={!open}
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: 0.18, delay: open ? 0.12 : 0 }}
          style={{ paddingTop: slot.height }}
        >
          <Command className="p-1">
          <CommandInput placeholder="Search models..." />
          <CommandList className="max-h-72">
            <CommandEmpty>No models found.</CommandEmpty>
            {providers.map((provider) => (
              <motion.div
                key={provider}
                initial={{ opacity: 0, y: 8 }}
                animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ ...SPRING, delay: open ? 0.05 + providers.indexOf(provider) * 0.05 : 0 }}
              >
              <CommandGroup heading={provider}>
                {models
                  .filter((m) => m.provider === provider)
                  .map((m) => (
                    <CommandItem key={m.id} value={`${m.provider} ${m.name}`} onSelect={() => selectModel(m)} className="group/model gap-3 py-2">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-muted/50 transition-transform duration-200 group-data-[selected=true]/model:scale-110 group-data-[selected=true]/model:-rotate-6">
                        <ModelLogo model={m} className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1 leading-tight">
                        <span className="block truncate text-sm font-medium">{m.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{m.description}</span>
                      </span>
                      <motion.span
                        initial={false}
                        animate={{ scale: m.id === model.id ? 1 : 0, opacity: m.id === model.id ? 1 : 0 }}
                        transition={{ type: "spring", stiffness: 600, damping: 20 }}
                        className="flex shrink-0"
                      >
                        <CheckIcon className="size-4" />
                      </motion.span>
                    </CommandItem>
                  ))}
              </CommandGroup>
              </motion.div>
            ))}
          </CommandList>
        </Command>

        <div className="space-y-2 border-t p-2 pb-3">
          <div className="flex items-center justify-between px-2 pt-1.5 text-xs">
            <span className="font-medium">Reasoning effort</span>
            <span className="text-muted-foreground">{level ? `${model.name}` : "Not adjustable"}</span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={model.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.14 }}>
          {model.levels.length > 0 ? (
            <div className="grid auto-cols-fr grid-flow-col gap-0.5 rounded-lg bg-muted p-0.5">
              {model.levels.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => selectLevel(option)}
                  className={cn("relative rounded-md py-1.5 text-xs font-medium transition-colors active:scale-[0.96]", level === option ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
                >
                  {level === option && (
                    <motion.span layoutId="model-level-pill" transition={SPRING} className="absolute inset-0 rounded-md bg-background shadow-sm" />
                  )}
                  <span className="relative">{option}</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">This model answers right away — no reasoning to tune.</p>
          )}
            </motion.div>
          </AnimatePresence>
        </div>
        </motion.div>
      </motion.div>

      <motion.button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.97 }}
        transition={SPRING}
        className="relative z-10 inline-flex h-9 items-center gap-2 rounded-full pr-8 pl-4 text-sm outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring/50"
      >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={model.id}
              initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 30 }}
              transition={SPRING}
              className="flex"
            >
              <ModelLogo model={model} className="size-4" />
            </motion.span>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={model.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.12 }}
              className="font-medium"
            >
              {model.name}
            </motion.span>
          </AnimatePresence>
          <AnimatePresence initial={false}>
            {level && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={SPRING}
                className="flex items-center gap-1.5 overflow-hidden whitespace-nowrap text-muted-foreground"
              >
                <LevelGauge level={level} />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={level} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.12 }}>
                    {level}
                  </motion.span>
                </AnimatePresence>
              </motion.span>
            )}
          </AnimatePresence>
      </motion.button>

      {/* Pinned to the surface's right edge, not to the pill: it follows the same width and spring as the surface, so it can never slide out when the pill changes size (a longer model name, the level gauge appearing). */}
      <motion.span
        aria-hidden
        initial={false}
        animate={{ x: surfaceWidth - CHEVRON_INSET, rotate: open ? 180 : 0 }}
        transition={SURFACE_SPRING}
        style={{ height: slot.height }}
        className="pointer-events-none absolute top-0 left-0 z-20 flex items-center"
      >
        <ChevronsUpDownIcon className="size-3.5 text-muted-foreground" />
      </motion.span>
    </div>
  )
}

export { ModelSelector }

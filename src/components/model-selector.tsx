import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/motion-command"
import { DEFAULT_MODELS, LEVEL_ORDER, type ModelLevel, type ModelOption } from "@/lib/models"
import { MorphPopover, MorphPopoverContent, MorphPopoverTrigger } from "@/components/popover-morph"

const SPRING = { type: "spring", stiffness: 500, damping: 34 } as const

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

export type ModelSelectorProps = {
  models?: ModelOption[]
  defaultModelId?: string
  className?: string
  onChange?: (model: ModelOption, level: ModelLevel | null) => void
}

function ModelSelector({ models = DEFAULT_MODELS, defaultModelId, className, onChange }: ModelSelectorProps) {
  const [open, setOpen] = React.useState(false)
  const [modelId, setModelId] = React.useState(defaultModelId ?? models[0].id)
  const model = models.find((m) => m.id === modelId) ?? models[0]
  const [level, setLevel] = React.useState<ModelLevel | null>(model.defaultLevel ?? model.levels[0] ?? null)
  const providers = [...new Set(models.map((m) => m.provider))]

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
    <MorphPopover open={open} onOpenChange={setOpen}>
      <MorphPopoverTrigger asChild>
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          transition={SPRING}
          className={cn(
            "inline-flex h-9 items-center gap-2 rounded-full border bg-background pr-2.5 pl-2.5 text-sm shadow-xs transition-colors hover:bg-muted",
            className
          )}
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
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={SPRING} className="flex">
            <ChevronsUpDownIcon className="size-3.5 text-muted-foreground" />
          </motion.span>
        </motion.button>
      </MorphPopoverTrigger>

      <MorphPopoverContent align="start" className="w-80 gap-0 p-0">
        <Command className="p-0">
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

        <div className="space-y-2 border-t p-3">
          <div className="flex items-center justify-between text-xs">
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
                  className={cn("relative rounded-md py-1.5 text-xs font-medium transition-colors active:scale-95", level === option ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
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
      </MorphPopoverContent>
    </MorphPopover>
  )
}

export { ModelSelector }

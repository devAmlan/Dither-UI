import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { DEFAULT_MODELS, type ModelLevel, type ModelOption } from "@/lib/models"
import { LevelGauge, ModelLogo } from "@/components/ditherui/model-selector"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ditherui/motion-command"

const SPRING = { type: "spring", stiffness: 500, damping: 34 } as const

const getValue = (model: ModelOption) => `${model.provider} ${model.name}`
const getDefaultLevel = (model: ModelOption) => model.defaultLevel ?? model.levels[0] ?? null

const RATING_MAX = 5

/** Five dots that fill up to `value`, one after another. */
function Rating({ value }: { value: number }) {
  return (
    <span aria-label={`${value} of ${RATING_MAX}`} className="flex gap-1">
      {Array.from({ length: RATING_MAX }, (_, i) => (
        <motion.span
          key={i}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ ...SPRING, delay: i * 0.04 }}
          className={cn("size-1.5 rounded-full", i < value ? "bg-foreground" : "bg-foreground/15")}
        />
      ))}
    </span>
  )
}

type ModelSelectorDialogOwnProps = {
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

export type ModelSelectorDialogProps = ModelSelectorDialogOwnProps & Omit<React.ComponentProps<typeof motion.button>, keyof ModelSelectorDialogOwnProps>

/** Command-menu style model picker: a ⌘J modal with search on the left and a live detail pane on the right. */
function ModelSelectorDialog({ models = DEFAULT_MODELS, modelId: modelIdProp, defaultModelId, className, onChange, open: openProp, defaultOpen = false, onOpenChange, ...props }: ModelSelectorDialogProps) {
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange })
  const [modelId, setModelId] = useControllableState({ value: modelIdProp, defaultValue: defaultModelId ?? models[0].id })
  const model = models.find((m) => m.id === modelId) ?? models[0]
  const [level, setLevel] = React.useState<ModelLevel | null>(getDefaultLevel(model))
  const [highlight, setHighlight] = React.useState(getValue(model))
  const highlighted = models.find((m) => getValue(m) === highlight) ?? model
  const highlightedLevel = highlighted.id === model.id ? level : getDefaultLevel(highlighted)
  const providers = [...new Set(models.map((m) => m.provider))]

  const show = React.useCallback(() => {
    setHighlight(getValue(model))
    setOpen(true)
  }, [model, setOpen])

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "j" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        if (open) setOpen(false)
        else show()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open, show, setOpen])

  function choose(next: ModelOption, nextLevel: ModelLevel | null, close: boolean) {
    setModelId(next.id)
    setLevel(nextLevel)
    onChange?.(next, nextLevel)
    if (close) setOpen(false)
  }

  return (
    <>
      <motion.button data-slot="model-selector-dialog" data-state={open ? "open" : "closed"} {...props}
        type="button"
        onClick={show}
        whileTap={{ scale: 0.97 }}
        transition={SPRING}
        className={cn("inline-flex h-9 items-center gap-2 rounded-full border bg-background pr-2 pl-2.5 text-sm shadow-xs transition-colors hover:bg-muted", className)}
      >
        <ModelLogo model={model} className="size-4" />
        <span className="font-medium">{model.name}</span>
        {level && (
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <LevelGauge level={level} />
            {level}
          </span>
        )}
        <kbd className="pointer-events-none inline-flex h-5 items-center gap-0.5 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
          <span>⌘</span>J
        </kbd>
      </motion.button>

      <CommandDialog open={open} onOpenChange={setOpen} title="Choose a model" description="Search models and set how hard they think." className="top-1/2 -translate-y-1/2 sm:max-w-3xl">
        <Command value={highlight} onValueChange={setHighlight} className="p-0">
          <CommandInput large placeholder="Search models..." />
          <div className="grid border-t sm:grid-cols-[minmax(0,1fr)_21rem]">
            <CommandList className="max-h-96 p-1.5">
              <CommandEmpty>No models found.</CommandEmpty>
              {providers.map((provider) => (
                <CommandGroup key={provider} heading={provider}>
                  {models
                    .filter((m) => m.provider === provider)
                    .map((m) => (
                      <CommandItem key={m.id} value={getValue(m)} onSelect={() => choose(m, m.id === model.id ? level : getDefaultLevel(m), true)} className="group/model gap-3 rounded-lg py-2">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background transition-transform duration-200 group-data-[selected=true]/model:scale-110 group-data-[selected=true]/model:-rotate-6">
                          <ModelLogo model={m} className="size-4.5" />
                        </span>
                        <span className="min-w-0 flex-1 leading-tight">
                          <span className="block truncate text-sm font-medium">{m.name}</span>
                          <span className="block truncate text-xs text-muted-foreground">{m.description}</span>
                        </span>
                        <motion.span
                          initial={false}
                          animate={{ scale: m.id === model.id ? 1 : 0, opacity: m.id === model.id ? 1 : 0 }}
                          transition={{ type: "spring", stiffness: 600, damping: 20 }}
                          className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
                        >
                          <CheckIcon className="size-3" />
                        </motion.span>
                      </CommandItem>
                    ))}
                </CommandGroup>
              ))}
            </CommandList>

            <aside className="hidden flex-col border-l bg-muted/30 sm:flex">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={highlighted.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.16 }}
                  className="flex flex-1 flex-col"
                >
                  <div className="relative flex items-center gap-3 overflow-hidden border-b p-4">
                    <span aria-hidden className="absolute -top-10 -right-10 size-32 rounded-full bg-foreground/5 blur-2xl" />
                    <span className="relative flex size-12 shrink-0 items-center justify-center rounded-xl border bg-background shadow-sm">
                      <ModelLogo model={highlighted} className="size-6" />
                    </span>
                    <div className="relative min-w-0 leading-tight">
                      <p className="truncate text-base font-semibold">{highlighted.name}</p>
                      <p className="flex items-center gap-1.5 pt-0.5 text-xs text-muted-foreground">
                        {highlighted.provider}
                        {highlighted.id === model.id && <span className="rounded-full bg-primary px-1.5 py-px text-[10px] font-medium text-primary-foreground">Current</span>}
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 space-y-4 p-4">
                    <p className="text-sm text-muted-foreground">{highlighted.description}</p>

                    <dl className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between"><dt className="text-muted-foreground">Intelligence</dt><dd><Rating value={highlighted.intelligence} /></dd></div>
                      <div className="flex items-center justify-between"><dt className="text-muted-foreground">Speed</dt><dd><Rating value={highlighted.speed} /></dd></div>
                      <div className="flex items-center justify-between"><dt className="text-muted-foreground">Context window</dt><dd className="font-mono font-medium">{highlighted.context}</dd></div>
                    </dl>

                    <div className="space-y-2 border-t pt-4">
                      <p className="flex items-center justify-between text-xs font-medium">
                        Reasoning effort
                        {highlightedLevel && (
                          <span className="flex items-center gap-1.5 text-muted-foreground">
                            <LevelGauge level={highlightedLevel} />
                            {highlightedLevel}
                          </span>
                        )}
                      </p>
                      {highlighted.levels.length > 0 ? (
                        <div className="grid auto-cols-fr grid-flow-col gap-0.5 rounded-lg bg-muted p-0.5">
                          {highlighted.levels.map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => choose(highlighted, option, false)}
                              className={cn("relative rounded-md py-1.5 text-xs font-medium transition-colors active:scale-[0.96]", highlightedLevel === option ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
                            >
                              {highlightedLevel === option && (
                                <motion.span layoutId="model-dialog-level-pill" transition={SPRING} className="absolute inset-0 rounded-md bg-background shadow-sm" />
                              )}
                              <span className="relative">{option}</span>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">Answers right away — no reasoning to tune.</p>
                      )}
                    </div>
                  </div>

                  <div className="p-4 pt-0">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING}
                      onClick={() => choose(highlighted, highlightedLevel, true)}
                      className="flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      Use {highlighted.name}
                      <ArrowRightIcon className="size-4" />
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </aside>
          </div>

          <div className="flex items-center justify-between border-t px-3 py-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-3">
              <span className="flex items-center gap-1"><kbd className="rounded border bg-muted px-1 font-mono text-[10px]">↑↓</kbd> Navigate</span>
              <span className="flex items-center gap-1"><kbd className="rounded border bg-muted px-1 font-mono text-[10px]">↵</kbd> Select</span>
            </span>
            <span className="flex items-center gap-1"><kbd className="rounded border bg-muted px-1 font-mono text-[10px]">esc</kbd> Close</span>
          </div>
        </Command>
      </CommandDialog>
    </>
  )
}

export { ModelSelectorDialog }

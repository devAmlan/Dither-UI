import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, ChevronDownIcon, ImageIcon, PlusIcon, SendIcon, SquareIcon, VideoIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { Button } from "@/components/ui/button"

const MODES = [
  { key: "image", label: "Image", icon: ImageIcon },
  { key: "video", label: "Video", icon: VideoIcon },
]

const QUALITIES = [
  { key: "4k", label: "4K" },
  { key: "2k", label: "2K" },
  { key: "1080p", label: "1080p" },
]

const RATIOS = [
  { key: "16:9", label: "16:9" },
  { key: "1:1", label: "1:1" },
  { key: "9:16", label: "9:16" },
  { key: "4:3", label: "4:3" },
]

const MODELS = [
  { key: "3.5-pro", label: "3.5 Pro", hint: "For coding" },
  { key: "flash-3.5", label: "Flash 3.5", hint: "Fast answers" },
  { key: "3.2-pro", label: "3.2 Pro", hint: "Cheaper model" },
]

const menuVariants = {
  hidden: { opacity: 0, scaleX: 0.5, scaleY: 0.4 },
  visible: {
    opacity: 1,
    scaleX: 1,
    scaleY: 1,
    transition: {
      type: "spring" as const,
      stiffness: 420,
      damping: 28,
      staggerChildren: 0.03,
      delayChildren: 0.04,
    },
  },
  exit: { opacity: 0, scaleX: 0.6, scaleY: 0.5, transition: { duration: 0.12, ease: [0.4, 0, 1, 1] as const } },
}

const menuItemVariants = {
  hidden: { opacity: 0, y: -4 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 500, damping: 32 } },
}

type PillOption = { key: string; label: string; hint?: string }

/** A pill trigger whose dropdown grows open from its corner (same technique as the prompt composer's model menu). */
function PillMenu({
  icon: Icon,
  value,
  options,
  onSelect,
  align = "start",
}: {
  icon?: React.ComponentType<{ className?: string }>
  value: string
  options: PillOption[]
  onSelect: (key: string) => void
  align?: "start" | "end"
}) {
  const [open, setOpen] = React.useState(false)
  const selected = options.find((option) => option.key === value)

  return (
    <DropdownMenuPrimitive.Root open={open} onOpenChange={setOpen}>
      <DropdownMenuPrimitive.Trigger asChild>
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          className={cn(
            "flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-base font-medium transition-colors",
            open ? "bg-muted text-foreground" : "bg-muted/60 text-foreground/70 hover:bg-muted"
          )}
        >
          {Icon && <Icon className="size-4" />}
          {selected?.label ?? value}
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="inline-flex"
          >
            <ChevronDownIcon className="size-4" />
          </motion.span>
        </motion.button>
      </DropdownMenuPrimitive.Trigger>
      <AnimatePresence>
        {open && (
          <DropdownMenuPrimitive.Portal forceMount>
            <DropdownMenuPrimitive.Content
              forceMount
              align={align}
              sideOffset={8}
              className="z-50 min-w-40 overflow-hidden rounded-xl"
            >
              <motion.div
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{ transformOrigin: align === "end" ? "top right" : "top left" }}
                className="rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-md"
              >
                {options.map((option) => (
                  <DropdownMenuPrimitive.Item key={option.key} asChild onSelect={() => onSelect(option.key)}>
                    <motion.div
                      variants={menuItemVariants}
                      whileHover={{ x: 3 }}
                      className="flex cursor-default items-center gap-2 rounded-lg px-2.5 py-2 text-base outline-hidden select-none focus:bg-accent focus:text-accent-foreground"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{option.label}</span>
                        {option.hint && <span className="block text-xs text-muted-foreground">{option.hint}</span>}
                      </span>
                      <CheckIcon
                        className={cn("size-4 shrink-0", option.key === value ? "opacity-100" : "opacity-0")}
                      />
                    </motion.div>
                  </DropdownMenuPrimitive.Item>
                ))}
              </motion.div>
            </DropdownMenuPrimitive.Content>
          </DropdownMenuPrimitive.Portal>
        )}
      </AnimatePresence>
    </DropdownMenuPrimitive.Root>
  )
}

type PromptStudioOwnProps = {
  /** Controlled prompt text. */
  value?: string
  /** Initial prompt text when uncontrolled. */
  defaultValue?: string
  /** Called with the next prompt text. */
  onValueChange?: (value: string) => void
  /** Controlled model key. */
  model?: string
  /** Initial model key when uncontrolled. */
  defaultModel?: string
  /** Called with the next model. */
  onModelChange?: (model: string) => void
  /** Fires with the prompt text when a generation starts. */
  onSend?: (text: string) => void
}

export type PromptStudioProps = PromptStudioOwnProps & Omit<React.ComponentProps<"div">, keyof PromptStudioOwnProps>

function PromptStudio({ value, defaultValue = "", onValueChange, model: modelProp, defaultModel, onModelChange, onSend, className, ...props }: PromptStudioProps) {
  const [text, setText] = useControllableState<string>({ value, defaultValue, onChange: onValueChange })
  const [mode, setMode] = React.useState(MODES[0].key)
  const [quality, setQuality] = React.useState(QUALITIES[0].key)
  const [ratio, setRatio] = React.useState(RATIOS[0].key)
  const [model, setModel] = useControllableState<string>({ value: modelProp, defaultValue: defaultModel ?? MODELS[1].key, onChange: onModelChange })
  const [status, setStatus] = React.useState<"idle" | "generating">("idle")

  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 192)}px`
  }, [text])

  function handleSend() {
    if (status === "generating") {
      setStatus("idle")
      return
    }
    if (!text.trim()) return
    onSend?.(text)
    setStatus("generating")
    window.setTimeout(() => {
      setStatus("idle")
      setText("")
    }, 1800)
  }

  return (
    <div
      data-slot="prompt-studio"
      className={cn(
        "w-full rounded-3xl border bg-card p-3 shadow-sm transition-shadow duration-300 focus-within:shadow-md",
        className
      )}
      {...props}
    >
      <input ref={fileInputRef} type="file" className="hidden" />

      <textarea
        ref={textareaRef}
        data-slot="prompt-studio-field"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder="Describe the image you want to create…"
        className="max-h-48 w-full resize-none bg-transparent px-2 pt-1.5 text-base outline-none placeholder:text-muted-foreground"
      />

      <div className="mt-2 flex flex-wrap items-center gap-1.5 px-1 pb-1">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="shrink-0 rounded-full"
          onClick={() => fileInputRef.current?.click()}
        >
          <PlusIcon />
        </Button>

        <PillMenu icon={MODES.find((m) => m.key === mode)?.icon} value={mode} options={MODES} onSelect={setMode} />
        <PillMenu value={quality} options={QUALITIES} onSelect={setQuality} />
        <PillMenu value={ratio} options={RATIOS} onSelect={setRatio} />

        <div className="ml-auto flex items-center gap-1.5">
          <PillMenu value={model} options={MODELS} onSelect={setModel} align="end" />

          <motion.button
            type="button"
            onClick={handleSend}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            disabled={status === "idle" && !text.trim()}
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-40"
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === "generating" ? (
                <motion.span
                  key="stop"
                  initial={{ scale: 0.5, opacity: 0, rotate: -90 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.5, opacity: 0, rotate: 90 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="flex items-center justify-center"
                >
                  <SquareIcon className="size-3 fill-current" />
                </motion.span>
              ) : (
                <motion.span
                  key="send"
                  initial={{ scale: 0.5, opacity: 0, rotate: 90 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.5, opacity: 0, rotate: -90 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="flex items-center justify-center"
                >
                  <SendIcon className="size-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export { PromptStudio }

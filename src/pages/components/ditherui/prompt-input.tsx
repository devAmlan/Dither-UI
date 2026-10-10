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
import { Separator } from "@/components/ui/separator"
import { PromptInput } from "@/components/ditherui/prompt-input"
import { PromptComposer } from "@/components/ditherui/prompt-composer"
import { PromptStudio } from "@/components/ditherui/prompt-studio"

const promptInputCode = `import * as React from "react"
import { ArrowUpIcon, ChevronDownIcon, MicIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ditherui/motion-dropdown-menu"

const models = ["Opus 4.8", "Sonnet 5", "Haiku 4.5"]

export type PromptInputProps = React.ComponentProps<"div">

function PromptInput({ className, ...props }: PromptInputProps) {
  const [model, setModel] = React.useState(models[0])

  return (
    <div
      data-slot="prompt-input"
      className={cn(
        "flex w-full items-center gap-1 rounded-full border bg-background py-2.5 pr-1.5 pl-2 shadow-sm",
        className
      )}
      {...props}
    >
      <Button type="button" variant="ghost" size="icon-sm" className="shrink-0 rounded-full">
        <PlusIcon />
      </Button>

      <input
        data-slot="prompt-input-field"
        placeholder="Ask anything"
        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="shrink-0 rounded-full text-muted-foreground"
          >
            {model}
            <ChevronDownIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {models.map((m) => (
            <DropdownMenuItem key={m} onSelect={() => setModel(m)}>
              {m}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <Button type="button" variant="ghost" size="icon-sm" className="shrink-0 rounded-full">
        <MicIcon />
      </Button>

      <Button type="button" size="icon-sm" className="shrink-0 rounded-full">
        <ArrowUpIcon />
      </Button>
    </div>
  )
}

export { PromptInput }`

const promptInputUsageCode = `import { PromptInput } from "@/components/ditherui/prompt-input"

export function Example() {
  return <PromptInput />
}`

const promptInputProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

const promptComposerCode = `import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowUpIcon,
  CheckIcon,
  ChevronDownIcon,
  DatabaseIcon,
  GhostIcon,
  GitBranchIcon,
  ImageIcon,
  MicIcon,
  PaperclipIcon,
  PlusIcon,
  SquareIcon,
  TelescopeIcon,
  XIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { IconTransition } from "@/components/ditherui/motion-icon-transition"

const MODELS = ["Opus 4.8", "Sonnet 5", "Haiku 4.5"]
const CARET_COLORS = ["#4285F4", "#EA4335", "#FBBC05", "#34A853"]
const CARET_BLINK_MS = 530
const RECORD_MS = 1800
const TRANSCRIPT = "How do micro-interactions make an interface feel alive?"

const growMenuVariants = {
  hidden: { opacity: 0, scaleX: 0.4, scaleY: 0.3 },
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
  exit: {
    opacity: 0,
    scaleX: 0.5,
    scaleY: 0.4,
    transition: { duration: 0.12, ease: [0.4, 0, 1, 1] as const },
  },
}

const growMenuItemVariants = {
  hidden: { opacity: 0, x: -6 },
  visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 500, damping: 32 } },
}

const CONTEXT_OPTIONS = [
  { key: "files", icon: PaperclipIcon, title: "Upload files", subtitle: "PDF, CSV, images" },
  { key: "screenshot", icon: ImageIcon, title: "Add screenshot", subtitle: "From clipboard" },
  { key: "repo", icon: GitBranchIcon, title: "Connect repo", subtitle: "GitHub, GitLab" },
  { key: "database", icon: DatabaseIcon, title: "Query database", subtitle: "Read only" },
]

/** Attach ("+") button's menu — same corner-grow motion as GrowMenu, but two-line items with an icon chip instead of a checkmark list. */
function AddContextMenu({ onSelect }: { onSelect: (key: string) => void }) {
  const [open, setOpen] = React.useState(false)

  return (
    <DropdownMenuPrimitive.Root open={open} onOpenChange={setOpen}>
      <DropdownMenuPrimitive.Trigger asChild>
        <Button type="button" variant="ghost" size="icon-sm" className="shrink-0 rounded-full">
          <PlusIcon />
        </Button>
      </DropdownMenuPrimitive.Trigger>
      <AnimatePresence>
        {open && (
          <DropdownMenuPrimitive.Portal forceMount>
            <DropdownMenuPrimitive.Content
              forceMount
              align="start"
              sideOffset={6}
              className="z-50 min-w-64 overflow-hidden rounded-xl"
            >
              <motion.div
                variants={growMenuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{ transformOrigin: "top left" }}
                className="rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-md"
              >
                <p className="px-2 pt-1 pb-1.5 text-xs font-medium text-muted-foreground">Add context</p>
                {CONTEXT_OPTIONS.map((option) => {
                  const Icon = option.icon
                  return (
                    <DropdownMenuPrimitive.Item key={option.key} asChild onSelect={() => onSelect(option.key)}>
                      <motion.div
                        variants={growMenuItemVariants}
                        whileHover={{ x: 3 }}
                        className="flex cursor-default items-center gap-2.5 rounded-lg px-2 py-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground"
                      >
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-muted/50">
                          <Icon className="size-4 text-muted-foreground" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-medium">{option.title}</span>
                          <span className="block text-xs text-muted-foreground">{option.subtitle}</span>
                        </span>
                      </motion.div>
                    </DropdownMenuPrimitive.Item>
                  )
                })}
              </motion.div>
            </DropdownMenuPrimitive.Content>
          </DropdownMenuPrimitive.Portal>
        )}
      </AnimatePresence>
    </DropdownMenuPrimitive.Root>
  )
}

type GrowMenuItem = {
  key: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
  selected: boolean
}

/** Dropdown used by the model picker — grows from the trigger corner instead of fading/blurring in. */
function GrowMenu({
  trigger,
  items,
  onSelect,
  align = "start",
  contentClassName,
}: {
  trigger: React.ReactNode
  items: GrowMenuItem[]
  onSelect: (key: string) => void
  align?: "start" | "end"
  contentClassName?: string
}) {
  const [open, setOpen] = React.useState(false)

  return (
    <DropdownMenuPrimitive.Root open={open} onOpenChange={setOpen}>
      <DropdownMenuPrimitive.Trigger asChild>{trigger}</DropdownMenuPrimitive.Trigger>
      <AnimatePresence>
        {open && (
          <DropdownMenuPrimitive.Portal forceMount>
            <DropdownMenuPrimitive.Content
              forceMount
              align={align}
              sideOffset={6}
              className={cn("z-50 min-w-36 overflow-hidden rounded-lg", contentClassName)}
            >
              <motion.div
                variants={growMenuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{ transformOrigin: align === "end" ? "top right" : "top left" }}
                className="rounded-lg border bg-popover p-1 text-popover-foreground shadow-md"
              >
                {items.map((item) => {
                  const Icon = item.icon
                  return (
                    <DropdownMenuPrimitive.Item key={item.key} asChild onSelect={() => onSelect(item.key)}>
                      <motion.div
                        variants={growMenuItemVariants}
                        whileHover={{ x: 3 }}
                        className="flex cursor-default items-center gap-1.5 rounded-md px-2 py-1.5 text-sm whitespace-nowrap outline-hidden select-none focus:bg-accent focus:text-accent-foreground"
                      >
                        {Icon ? (
                          <Icon className="size-3.5 text-muted-foreground" />
                        ) : (
                          <CheckIcon className={cn("size-3.5", item.selected ? "opacity-100" : "opacity-0")} />
                        )}
                        {item.label}
                        {Icon && (
                          <CheckIcon className={cn("ml-auto size-3.5", item.selected ? "opacity-100" : "opacity-0")} />
                        )}
                      </motion.div>
                    </DropdownMenuPrimitive.Item>
                  )
                })}
              </motion.div>
            </DropdownMenuPrimitive.Content>
          </DropdownMenuPrimitive.Portal>
        )}
      </AnimatePresence>
    </DropdownMenuPrimitive.Root>
  )
}

function ModelMenu({ model, onSelect }: { model: string; onSelect: (model: string) => void }) {
  return (
    <GrowMenu
      align="end"
      trigger={
        <Button type="button" variant="ghost" size="sm" className="shrink-0 rounded-full text-base text-muted-foreground">
          {model}
          <ChevronDownIcon className="size-4" />
        </Button>
      }
      items={MODELS.map((m) => ({ key: m, label: m, selected: m === model }))}
      onSelect={onSelect}
    />
  )
}

/** Mimics Google AI search's caret: blinks on/off, cycling brand colors each time it blinks on. */
function ColorCycleCaret() {
  const [visible, setVisible] = React.useState(true)
  const [colorIndex, setColorIndex] = React.useState(0)

  React.useEffect(() => {
    const id = setInterval(() => {
      setVisible((prev) => {
        const next = !prev
        if (next) setColorIndex((i) => (i + 1) % CARET_COLORS.length)
        return next
      })
    }, CARET_BLINK_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.span
      aria-hidden
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.08 }}
      style={{ backgroundColor: CARET_COLORS[colorIndex] }}
      className="pointer-events-none absolute top-0.5 left-0 h-5 w-0.5 rounded-full"
    />
  )
}

type ContextItem = { id: number; label: string; icon: React.ReactNode }

function Chip({ item, onRemove }: { item: ContextItem; onRemove: () => void }) {
  return (
    <motion.span
      layout
      initial={{ opacity: 0, scale: 0.8, y: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground"
    >
      {item.icon}
      {item.label}
      <button
        type="button"
        onClick={onRemove}
        className="ml-0.5 rounded-full text-muted-foreground hover:text-foreground"
      >
        <XIcon className="size-3" />
      </button>
    </motion.span>
  )
}

export type PromptComposerProps = React.ComponentProps<"div">

function PromptComposer({ className, ...props }: PromptComposerProps) {
  const [text, setText] = React.useState("")
  const [focused, setFocused] = React.useState(false)
  const [privateMode, setPrivateMode] = React.useState(false)
  const [model, setModel] = React.useState(MODELS[0])
  const [research, setResearch] = React.useState(false)
  const [recording, setRecording] = React.useState(false)
  const [contextItems, setContextItems] = React.useState<ContextItem[]>([])
  const [status, setStatus] = React.useState<"idle" | "streaming">("idle")

  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const fileInputRef = React.useRef<HTMLInputElement>(null)
  const nextId = React.useRef(0)
  const recordTimeoutRef = React.useRef<ReturnType<typeof setTimeout>>(undefined)

  React.useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = \`\${Math.min(el.scrollHeight, 160)}px\`
  }, [text])

  React.useEffect(() => () => clearTimeout(recordTimeoutRef.current), [])

  function addContextItem(label: string, icon: React.ReactNode) {
    nextId.current += 1
    setContextItems((prev) => [...prev, { id: nextId.current, label, icon }])
  }

  function removeContextItem(id: number) {
    setContextItems((prev) => prev.filter((item) => item.id !== id))
  }

  function toggleRecording() {
    if (recording) {
      clearTimeout(recordTimeoutRef.current)
      setRecording(false)
      return
    }
    setRecording(true)
    recordTimeoutRef.current = setTimeout(() => {
      setRecording(false)
      setText((prev) => (prev ? \`\${prev} \${TRANSCRIPT}\` : TRANSCRIPT))
    }, RECORD_MS)
  }

  function handleSend() {
    if (status === "streaming") {
      setStatus("idle")
      return
    }
    if (!text.trim()) return
    setStatus("streaming")
    window.setTimeout(() => {
      setStatus("idle")
      setText("")
    }, 1600)
  }

  return (
    <div
      data-slot="prompt-composer"
      className={cn(
        "w-full rounded-3xl border bg-popover p-4 shadow-sm transition-[box-shadow] duration-300 focus-within:shadow-md",
        privateMode && "border-violet-500/30 ring-1 ring-violet-500/10",
        className
      )}
      {...props}
    >
      <motion.button
        type="button"
        onClick={() => setPrivateMode((v) => !v)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "rounded-full border text-base transition-colors duration-300",
          privateMode
            ? "border-violet-500/40 bg-violet-500/10 text-violet-600 dark:text-violet-400"
            : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        <IconTransition
          variant="blur-scale"
          transitionKey={privateMode ? "on" : "off"}
          duration={0.25}
          icon={<GhostIcon className="size-4" />}
        />
        <span className="leading-none">Private mode</span>
      </motion.button>

      <AnimatePresence initial={false}>
        {contextItems.length > 0 && (
          <motion.div layout className="mt-2 flex flex-wrap gap-1.5">
            {contextItems.map((item) => (
              <Chip key={item.id} item={item} onRemove={() => removeContextItem(item.id)} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative mt-3">
        {focused && !text && <ColorCycleCaret />}
        <textarea
          ref={textareaRef}
          data-slot="prompt-composer-field"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          rows={1}
          placeholder="Learn something new…"
          className={cn(
            "max-h-40 w-full resize-none bg-transparent text-base outline-none placeholder:text-muted-foreground",
            !text && "caret-transparent"
          )}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) addContextItem(file.name, <PaperclipIcon className="size-3" />)
            e.target.value = ""
          }}
        />
        <AddContextMenu
          onSelect={(key) => {
            if (key === "files") {
              fileInputRef.current?.click()
              return
            }
            const option = CONTEXT_OPTIONS.find((o) => o.key === key)
            if (!option) return
            const Icon = option.icon
            addContextItem(option.title, <Icon className="size-3" />)
          }}
        />

        <motion.button
          type="button"
          onClick={() => setResearch((v) => !v)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "shrink-0 rounded-full border text-base transition-colors duration-300",
            research
              ? "border-sky-500/40 bg-sky-500/10 text-sky-600 dark:text-sky-400"
              : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <IconTransition
            variant="blur-scale"
            transitionKey={research ? "on" : "off"}
            duration={0.25}
            icon={
              <motion.span
                animate={{ rotate: research ? -20 : 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="inline-flex"
              >
                <TelescopeIcon className="size-5" />
              </motion.span>
            }
          />
          <span className="leading-none">Research</span>
        </motion.button>

        <div className="ml-auto flex items-center gap-1.5">
          <ModelMenu model={model} onSelect={setModel} />

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className={cn("relative shrink-0 rounded-full", recording && "text-destructive")}
            onClick={toggleRecording}
          >
            {recording && (
              <motion.span
                animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full bg-destructive/20"
              />
            )}
            <AnimatePresence mode="wait" initial={false}>
              {recording ? (
                <motion.span
                  key="recording"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="relative flex items-center justify-center"
                >
                  <span className="size-2.5 rounded-full bg-destructive" />
                </motion.span>
              ) : (
                <motion.span
                  key="mic"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="relative flex items-center justify-center"
                >
                  <MicIcon />
                </motion.span>
              )}
            </AnimatePresence>
          </Button>

          <Button
            type="button"
            size="icon-sm"
            className="shrink-0 rounded-full"
            onClick={handleSend}
            disabled={status === "idle" && !text.trim()}
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === "streaming" ? (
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
                  <ArrowUpIcon />
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </div>
    </div>
  )
}

export { PromptComposer }`

const promptComposerUsageCode = `import { PromptComposer } from "@/components/ditherui/prompt-composer"

export function Example() {
  return <PromptComposer />
}`

const promptComposerProps = [
  { name: "Caret", type: "while empty and focused, a fake caret blinks and cycles through four brand colors each time it blinks on (Google AI search-style); reverts to the native caret once you start typing", default: "—" },
  { name: "Private mode", type: "a toggleable pill — turns violet when active, the ghost icon blur-pops, and the whole card gets a matching violet ring; no explanatory copy needed", default: "—" },
  { name: "Attach", type: "the '+' button opens an Add context menu (Upload files, Add screenshot, Connect repo, Query database); each choice files a removable chip in above the field", default: "—" },
  { name: "Research", type: "a toggleable pill — turns sky blue when active, and the telescope icon blur-pops and tilts on every toggle", default: "—" },
  { name: "Model menu", type: "dropdown that grows in from the trigger's corner (width and height scale up together, no blur) instead of a plain fade", default: "—" },
  { name: "Mic", type: "tap to 'record' — a pulsing ring plays for ~1.8s, then a transcript is appended to the field", default: "—" },
  { name: "Send / stop", type: "animated icon swap between the two states; simulates a brief streaming reply", default: "—" },
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]
const promptStudioCode = `import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, ChevronDownIcon, ImageIcon, PlusIcon, SendIcon, SquareIcon, VideoIcon } from "lucide-react"

import { cn } from "@/lib/utils"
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

export type PromptStudioProps = React.ComponentProps<"div">

function PromptStudio({ className, ...props }: PromptStudioProps) {
  const [text, setText] = React.useState("")
  const [mode, setMode] = React.useState(MODES[0].key)
  const [quality, setQuality] = React.useState(QUALITIES[0].key)
  const [ratio, setRatio] = React.useState(RATIOS[0].key)
  const [model, setModel] = React.useState(MODELS[1].key)
  const [status, setStatus] = React.useState<"idle" | "generating">("idle")

  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = \`\${Math.min(el.scrollHeight, 192)}px\`
  }, [text])

  function handleSend() {
    if (status === "generating") {
      setStatus("idle")
      return
    }
    if (!text.trim()) return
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

export { PromptStudio }`

const promptStudioUsageCode = `import { PromptStudio } from "@/components/ditherui/prompt-studio"

export function Example() {
  return <PromptStudio />
}`

const promptStudioProps = [
  { name: "Mode / Quality / Ratio pills", type: "each opens a small corner-grow dropdown (Image/Video, 4K/2K/1080p, 16:9/1:1/9:16/4:3); the chevron flips 180° while open", default: "—" },
  { name: "Model pill", type: "two-line dropdown (name + hint) with a checkmark on the selected model, same corner-grow motion", default: "—" },
  { name: "Attach", type: "opens the native file picker", default: "—" },
  { name: "Send / stop", type: "animated icon swap between the two states; simulates a brief generating run", default: "—" },
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]


export function PromptInputPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Prompt Input</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Prompt Input"
        description="The composer agents and chat UIs use to receive a message: an attach button, a model picker, a mic toggle, and a send button, all in one pill."
        component="prompt-input"
        slug="prompt-input-basic"
        code={promptInputCode}
        filename="components/ditherui/prompt-input.tsx"
        usageCode={promptInputUsageCode}
        props={promptInputProps}
        renderPreview={() => (
          <div className="w-full max-w-xl">
            <PromptInput />
          </div>
        )}
      />

      <ComponentDocSection
        title="Prompt Composer"
        description="A card-style AI chat composer — a Private mode toggle tints the card violet (no explanatory text, the color says it), an empty focused field blinks a caret that cycles through four brand colors, a '+' button opens an Add context menu (files, screenshot, repo, database) that drops a removable chip in above the field, a toggleable Research pill, and a model dropdown that grows open from the trigger's corner (width and height together, no blur) rather than just fading in, a mic that 'records' with a pulsing ring and then appends a transcript, and an animated send/stop button."
        component="prompt-composer"
        code={promptComposerCode}
        filename="components/ditherui/prompt-composer.tsx"
        usageCode={promptComposerUsageCode}
        props={promptComposerProps}
        renderPreview={() => (
          <div className="w-full max-w-xl">
            <PromptComposer />
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Prompt Studio"
        description="A generation-focused prompt bar — mode, quality, and aspect-ratio pills each open a small dropdown that grows from its own corner, a two-line model picker shows a checkmark on the current selection, and the send button swaps to a stop icon while 'generating'."
        component="prompt-studio"
        code={promptStudioCode}
        filename="components/ditherui/prompt-studio.tsx"
        usageCode={promptStudioUsageCode}
        props={promptStudioProps}
        renderPreview={() => (
          <div className="w-full max-w-xl">
            <PromptStudio />
          </div>
        )}
      />
    </div>
  )
}

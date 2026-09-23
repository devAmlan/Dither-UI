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
import { PromptInput } from "@/components/prompt-input"
import { PromptComposer } from "@/components/prompt-composer"

const promptInputCode = `import * as React from "react"
import { ArrowUpIcon, ChevronDownIcon, MicIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/motion-dropdown-menu"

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

const promptInputUsageCode = `import { PromptInput } from "@/components/prompt-input"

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
  Building2Icon,
  CheckIcon,
  ChevronDownIcon,
  FileIcon,
  GhostIcon,
  GlobeIcon,
  LayersIcon,
  MicIcon,
  PaperclipIcon,
  SquareIcon,
  TelescopeIcon,
  XIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { IconTransition } from "@/components/motion-icon-transition"

const MODELS = ["Opus 4.8", "Sonnet 5", "Haiku 4.5"]
const CARET_COLORS = ["#4285F4", "#EA4335", "#FBBC05", "#34A853"]
const CARET_BLINK_MS = 530
const SOURCES = [
  { label: "All sources", icon: LayersIcon },
  { label: "Web", icon: GlobeIcon },
  { label: "Workspace", icon: Building2Icon },
  { label: "Files", icon: FileIcon },
]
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

type GrowMenuItem = {
  key: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
  selected: boolean
}

/** Shared dropdown used by both the model and source pickers — grows from the trigger corner instead of fading/blurring in. */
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
        <Button type="button" variant="ghost" size="sm" className="shrink-0 rounded-full text-muted-foreground">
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
  const [source, setSource] = React.useState(SOURCES[0].label)
  const SourceIcon = SOURCES.find((s) => s.label === source)?.icon ?? LayersIcon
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
        "w-full rounded-3xl border bg-popover p-4 shadow-sm transition-all duration-300 focus-within:shadow-md",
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
          "rounded-full border transition-colors duration-300",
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
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="shrink-0 rounded-full"
          onClick={() => fileInputRef.current?.click()}
        >
          <PaperclipIcon />
        </Button>

        <motion.button
          type="button"
          onClick={() => setResearch((v) => !v)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "shrink-0 rounded-full border transition-colors duration-300",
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
                <TelescopeIcon className="size-4" />
              </motion.span>
            }
          />
          <span className="leading-none">Research</span>
        </motion.button>

        <GrowMenu
          align="start"
          contentClassName="w-44"
          trigger={
            <Button type="button" variant="ghost" size="sm" className="shrink-0 rounded-full text-muted-foreground">
              <SourceIcon className="size-4" />
              {source}
              <ChevronDownIcon className="size-4" />
            </Button>
          }
          items={SOURCES.map((s) => ({ key: s.label, label: s.label, icon: s.icon, selected: s.label === source }))}
          onSelect={setSource}
        />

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

const promptComposerUsageCode = `import { PromptComposer } from "@/components/prompt-composer"

export function Example() {
  return <PromptComposer />
}`

const promptComposerProps = [
  { name: "Caret", type: "while empty and focused, a fake caret blinks and cycles through four brand colors each time it blinks on (Google AI search-style); reverts to the native caret once you start typing", default: "—" },
  { name: "Private mode", type: "a toggleable pill — turns violet when active, the ghost icon blur-pops, and the whole card gets a matching violet ring; no explanatory copy needed", default: "—" },
  { name: "Attach", type: "opens a file picker and files the chosen file in as a removable chip above the field", default: "—" },
  { name: "Research", type: "a toggleable pill — turns sky blue when active, and the telescope icon blur-pops and tilts on every toggle", default: "—" },
  { name: "All sources", type: "dropdown to scope the search source (All sources / Web / Workspace / Files) — each option has its own icon, the trigger's icon updates to match the selection, and it opens with the same corner-grow animation as the model menu", default: "—" },
  { name: "Model menu", type: "dropdown that grows in from the trigger's corner (width and height scale up together, no blur) instead of a plain fade", default: "—" },
  { name: "Mic", type: "tap to 'record' — a pulsing ring plays for ~1.8s, then a transcript is appended to the field", default: "—" },
  { name: "Send / stop", type: "animated icon swap between the two states; simulates a brief streaming reply", default: "—" },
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
        code={promptInputCode}
        filename="components/prompt-input.tsx"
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
        description="A card-style AI chat composer — a Private mode toggle tints the card violet (no explanatory text, the color says it), an empty focused field blinks a caret that cycles through four brand colors, file attach drops a removable chip in above the field, a toggleable Research pill, and both the 'All sources' and model dropdowns share one menu that grows open from the trigger's corner (width and height together, no blur) rather than just fading in, a mic that 'records' with a pulsing ring and then appends a transcript, and an animated send/stop button."
        component="prompt-composer"
        code={promptComposerCode}
        filename="components/prompt-composer.tsx"
        usageCode={promptComposerUsageCode}
        props={promptComposerProps}
        renderPreview={() => (
          <div className="w-full max-w-xl">
            <PromptComposer />
          </div>
        )}
      />
    </div>
  )
}

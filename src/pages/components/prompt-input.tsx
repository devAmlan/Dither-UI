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
  CheckIcon,
  ChevronDownIcon,
  ImageIcon,
  SparklesIcon,
  SquareIcon,
  XIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/motion-dropdown-menu"

const MODELS = ["Opus 4.8", "Sonnet 5", "Haiku 4.5"]
const SKILLS = ["Web Search", "Code Interpreter", "Image Gen", "File Search"]
const MAX_CONTEXT_CHARS = 4000
const BASE_CONTEXT_PERCENT = 10

const modelMenuVariants = {
  hidden: { opacity: 0, rotateX: -35, y: -4 },
  visible: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 280,
      damping: 22,
      staggerChildren: 0.035,
      delayChildren: 0.03,
    },
  },
  exit: {
    opacity: 0,
    rotateX: -24,
    y: -4,
    transition: { duration: 0.12, ease: [0.4, 0, 1, 1] as const },
  },
}

const modelMenuItemVariants = {
  hidden: { opacity: 0, x: -6 },
  visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 500, damping: 32 } },
}

function ModelMenu({ model, onSelect }: { model: string; onSelect: (model: string) => void }) {
  const [open, setOpen] = React.useState(false)

  return (
    <DropdownMenuPrimitive.Root open={open} onOpenChange={setOpen}>
      <DropdownMenuPrimitive.Trigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="shrink-0 rounded-full text-muted-foreground"
        >
          {model}
          <ChevronDownIcon />
        </Button>
      </DropdownMenuPrimitive.Trigger>
      <AnimatePresence>
        {open && (
          <DropdownMenuPrimitive.Portal forceMount>
            <DropdownMenuPrimitive.Content
              forceMount
              align="end"
              sideOffset={6}
              className="z-50 min-w-36 overflow-hidden rounded-lg"
              style={{ perspective: 600 }}
            >
              <motion.div
                variants={modelMenuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{ transformOrigin: "top" }}
                className="rounded-lg border bg-popover p-1 text-popover-foreground shadow-md"
              >
                {MODELS.map((m) => (
                  <DropdownMenuPrimitive.Item
                    key={m}
                    asChild
                    onSelect={() => onSelect(m)}
                  >
                    <motion.div
                      variants={modelMenuItemVariants}
                      whileHover={{ x: 3 }}
                      className="flex cursor-default items-center gap-1.5 rounded-md px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground"
                    >
                      <CheckIcon className={cn("size-3.5", m === model ? "opacity-100" : "opacity-0")} />
                      {m}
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

function ContextRing({ percent }: { percent: number }) {
  const radius = 8
  const circumference = 2 * Math.PI * radius

  return (
    <div
      title={\`\${percent}% of context used\`}
      className="flex size-6 shrink-0 items-center justify-center"
    >
      <svg viewBox="0 0 20 20" className="size-5 -rotate-90">
        <circle cx="10" cy="10" r={radius} strokeWidth="2" fill="none" className="stroke-muted" />
        <motion.circle
          cx="10"
          cy="10"
          r={radius}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          className="stroke-primary"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: circumference - (percent / 100) * circumference }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </svg>
    </div>
  )
}

function Chip({
  icon,
  label,
  onRemove,
}: {
  icon: React.ReactNode
  label: string
  onRemove: () => void
}) {
  return (
    <motion.span
      layout
      initial={{ opacity: 0, scale: 0.8, y: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground"
    >
      {icon}
      {label}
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
  const [model, setModel] = React.useState(MODELS[0])
  const [skills, setSkills] = React.useState<string[]>([])
  const [image, setImage] = React.useState<string | null>(null)
  const [status, setStatus] = React.useState<"idle" | "streaming">("idle")

  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = \`\${Math.min(el.scrollHeight, 160)}px\`
  }, [text])

  function toggleSkill(skill: string) {
    setSkills((prev) => (prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]))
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

  const contextPercent = Math.min(
    100,
    BASE_CONTEXT_PERCENT + Math.round((text.length / MAX_CONTEXT_CHARS) * 100)
  )

  return (
    <div
      data-slot="prompt-composer"
      className={cn("w-full rounded-2xl border bg-background p-3 shadow-sm", className)}
      {...props}
    >
      <AnimatePresence initial={false}>
        {(image || skills.length > 0) && (
          <motion.div layout className="mb-2 flex flex-wrap gap-1.5">
            {image && (
              <Chip icon={<ImageIcon className="size-3" />} label={image} onRemove={() => setImage(null)} />
            )}
            {skills.map((skill) => (
              <Chip
                key={skill}
                icon={<SparklesIcon className="size-3" />}
                label={skill}
                onRemove={() => toggleSkill(skill)}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <textarea
        ref={textareaRef}
        data-slot="prompt-composer-field"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={1}
        placeholder="Message..."
        className="max-h-40 w-full resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />

      <div className="mt-2 flex items-center gap-1">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => setImage(e.target.files?.[0]?.name ?? null)}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="shrink-0 rounded-full"
          onClick={() => fileInputRef.current?.click()}
        >
          <ImageIcon />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="ghost" size="icon-sm" className="shrink-0 rounded-full">
              <SparklesIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {SKILLS.map((skill) => (
              <DropdownMenuItem
                key={skill}
                onSelect={(e) => {
                  e.preventDefault()
                  toggleSkill(skill)
                }}
              >
                <CheckIcon className={cn("size-3.5", skills.includes(skill) ? "opacity-100" : "opacity-0")} />
                {skill}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="ml-auto flex items-center gap-1.5">
          <ContextRing percent={contextPercent} />
          <ModelMenu model={model} onSelect={setModel} />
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
        description="A textarea-style AI chat composer: image attach, an add-skill menu, a model select with its own flip-open animation, a live context-usage ring, and an animated send/stop button."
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

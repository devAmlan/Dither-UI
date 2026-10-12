import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { BarChart3Icon, CheckIcon, ChevronDownIcon, CodeIcon, FileTextIcon, ImageIcon, LayoutGridIcon, PaperclipIcon, PenLineIcon, SearchIcon, Trash2Icon, XIcon, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Progress } from "@/components/ditherui/motion-progress"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ditherui/motion-dropdown-menu"

const SPRING = { type: "spring", stiffness: 400, damping: 30 } as const
const UPLOAD_TICK_MS = 120
const UPLOAD_STEP = 9

export type AskAgent = { name: string; icon: LucideIcon }

const DEFAULT_AGENTS: AskAgent[] = [
  { name: "Researcher", icon: SearchIcon },
  { name: "Writer", icon: PenLineIcon },
  { name: "Analyst", icon: BarChart3Icon },
  { name: "Coder", icon: CodeIcon },
]

/** Tinted square behind a menu icon. */
const ICON_CHIP = "flex size-6 items-center justify-center rounded-md bg-muted [&_svg]:size-3.5"
const ACCEPT_ANY = ""
const ACCEPT_IMAGES = "image/*"

export type AskInputProps = Omit<React.ComponentProps<typeof motion.div>, "onSubmit"> & {
  placeholder?: string
  /** Called with the prompt text and the attached file (once uploaded). */
  onSubmit?: (value: string, file: File | null) => void
  /** Agents listed in the dropdown. */
  agents?: AskAgent[]
  onAgentChange?: (agent: string) => void
}

function formatSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))}KB` : `${(bytes / 1024 / 1024).toFixed(1)}MB`
}

function FileChip({ file, progress, onRemove }: { file: File; progress: number; onRemove: () => void }) {
  const uploading = progress < 100
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 6 }}
      transition={SPRING}
      className="flex w-64 max-w-full items-center gap-3 rounded-xl border bg-background p-2 shadow-xs"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
        <FileTextIcon className="size-4" />
      </span>
      <div className="min-w-0 flex-1 space-y-1.5">
        <p className="truncate text-xs font-medium">{file.name}</p>
        <AnimatePresence mode="wait" initial={false}>
          {uploading ? (
            <motion.div key="bar" exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
              <Progress value={progress} className="h-1 bg-status-good/20 [&>div]:bg-status-good" />
            </motion.div>
          ) : (
            <motion.p key="size" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-[11px] text-muted-foreground">
              {formatSize(file.size)}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <motion.button
        type="button"
        onClick={onRemove}
        aria-label={uploading ? "Cancel upload" : "Remove file"}
        whileTap={{ scale: 0.96 }}
        className="flex size-8 shrink-0 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={uploading ? "x" : "trash"} initial={{ scale: 0.4, opacity: 0, rotate: -45 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: 0.14 }} className="flex">
            {uploading ? <XIcon className="size-3.5" /> : <Trash2Icon className="size-3.5" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </motion.div>
  )
}

function AskInput({ className, placeholder = "Ask anything from Sagehood", onSubmit, agents = DEFAULT_AGENTS, onAgentChange, ...props }: AskInputProps) {
  const [value, setValue] = React.useState("")
  const [file, setFile] = React.useState<File | null>(null)
  const [agent, setAgent] = React.useState<AskAgent | null>(null)
  const [progress, setProgress] = React.useState(0)
  const fileRef = React.useRef<HTMLInputElement>(null)
  const textRef = React.useRef<HTMLTextAreaElement>(null)
  const uploading = file !== null && progress < 100
  const canSend = value.trim().length > 0 && !uploading

  // Simulated upload so the progress bar is visible; swap for a real upload's progress events.
  React.useEffect(() => {
    if (!file || progress >= 100) return
    const id = window.setTimeout(() => setProgress((p) => Math.min(100, p + UPLOAD_STEP)), UPLOAD_TICK_MS)
    return () => window.clearTimeout(id)
  }, [file, progress])

  // Grow with content, capped so long prompts scroll instead of pushing the page.
  React.useLayoutEffect(() => {
    const el = textRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }, [value])

  function pickFile(accept: string) {
    const el = fileRef.current
    if (!el) return
    el.accept = accept
    el.click()
  }

  function handleAgent(next: AskAgent) {
    setAgent(next)
    onAgentChange?.(next.name)
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const next = e.target.files?.[0]
    if (!next) return
    setFile(next)
    setProgress(0)
    e.target.value = ""
  }

  function handleSend() {
    if (!canSend) return
    onSubmit?.(value.trim(), file)
    setValue("")
    setFile(null)
  }

  const expanded = file !== null || value.length > 0

  return (
    <motion.div
      layout
      transition={SPRING}
      data-slot="ask-input"
      className={cn("w-full max-w-2xl rounded-2xl border bg-card p-2 text-card-foreground shadow-sm transition-shadow focus-within:shadow-md", className)}
      {...props}
    >
      <AnimatePresence initial={false}>
        {file && (
          <motion.div key="file" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={SPRING} className="overflow-hidden">
            <div className="pb-2">
              <FileChip file={file} progress={progress} onRemove={() => setFile(null)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={cn("flex gap-2", expanded ? "flex-col" : "items-center")}>
        <textarea
          ref={textRef}
          rows={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              handleSend()
            }
          }}
          placeholder={placeholder}
          aria-label="Prompt"
          className={cn("min-h-8 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground", expanded && "min-h-12")}
        />

        <div className="flex items-center justify-end gap-1.5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <motion.button type="button" whileTap={{ scale: 0.96 }} className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-muted px-3 text-xs font-medium transition-colors hover:bg-muted/70">
                {agent ? <agent.icon className="size-3.5" /> : <LayoutGridIcon className="size-3.5" />}
                {agent?.name ?? "Agents"}
                <ChevronDownIcon className="size-3 text-muted-foreground" />
              </motion.button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="end" style={{ minWidth: "11rem" }}>
              {agents.map((item) => (
                <DropdownMenuItem key={item.name} onSelect={() => handleAgent(item)}>
                  <span className={ICON_CHIP}>
                    <item.icon />
                  </span>
                  {item.name}
                  {agent?.name === item.name && <CheckIcon className="ml-auto text-status-good" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <input ref={fileRef} type="file" className="hidden" onChange={handleFile} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <motion.button type="button" aria-label="Attach file" whileTap={{ scale: 0.9, rotate: -15 }} className="flex size-8 items-center justify-center rounded-lg bg-muted transition-colors hover:bg-muted/70">
                <PaperclipIcon className="size-3.5" />
              </motion.button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="end" style={{ minWidth: "11rem" }}>
              <DropdownMenuItem onSelect={() => pickFile(ACCEPT_ANY)}>
                <span className={ICON_CHIP}>
                  <FileTextIcon />
                </span>
                Upload a file
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => pickFile(ACCEPT_IMAGES)}>
                <span className={ICON_CHIP}>
                  <ImageIcon />
                </span>
                Upload an image
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <motion.button
            type="button"
            onClick={handleSend}
            disabled={!canSend}
            animate={{ opacity: canSend ? 1 : 0.5 }}
            whileTap={canSend ? { scale: 0.96 } : undefined}
            className="h-8 rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground disabled:cursor-not-allowed"
          >
            Ask
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export { AskInput }

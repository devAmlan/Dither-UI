import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { SiFigma, SiGithub, SiLinear } from "@icons-pack/react-simple-icons"
import { ArrowUpIcon, FileIcon, GlobeIcon, LightbulbIcon, MicIcon, PlusIcon, TelescopeIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ditherui/motion-dialog"
import { Checkbox } from "@/components/ditherui/motion-checkbox"
import { ThinkingText } from "@/components/ditherui/thinking-text"

const LINKING_MS = 2600
const LINKING_PHRASES = ["Reading open pull requests", "Syncing your issue board", "Indexing design files"]

const SourceState = { Idle: "idle", Linking: "linking", Linked: "linked" } as const
type SourceState = (typeof SourceState)[keyof typeof SourceState]

const SOURCES = [
  { name: "GitHub", icon: <SiGithub className="size-3.5 text-foreground" /> },
  { name: "Linear", icon: <SiLinear className="size-3.5" color="default" /> },
  { name: "Figma", icon: <SiFigma className="size-3.5" color="default" /> },
]

// A File has no id, so each one gets a stable key on first sight; index keys would break exit animations.
const fileKeys = new WeakMap<File, number>()
let nextFileKey = 0
function getFileKey(file: File) {
  const existing = fileKeys.get(file)
  if (existing !== undefined) return existing
  fileKeys.set(file, nextFileKey)
  return nextFileKey++
}

const Tool = { Think: "think", Research: "research", Web: "web" } as const
type Tool = (typeof Tool)[keyof typeof Tool]

const TOOLS = [
  { id: Tool.Think, label: "Think longer", icon: LightbulbIcon, active: "bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/30 dark:text-violet-400" },
  { id: Tool.Research, label: "Deep research", icon: TelescopeIcon, active: "bg-blue-500/10 text-blue-600 ring-1 ring-blue-500/30 dark:text-blue-400" },
  { id: Tool.Web, label: "Search the web", icon: GlobeIcon, active: "bg-teal-500/10 text-teal-600 ring-1 ring-teal-500/30 dark:text-teal-400" },
]

const SPRING = { type: "spring", stiffness: 420, damping: 32 } as const

type PromptInputOwnProps = {
  /** Controlled text. */
  value?: string
  /** Initial text when uncontrolled. */
  defaultValue?: string
  /** Called with the next text. */
  onValueChange?: (value: string) => void
  /** Text shown while nothing is entered. */
  placeholder?: string
  /** Fires with the trimmed text and attached files when the send button or Enter is pressed; the field and files then clear. */
  onSend?: (text: string, files: File[]) => void
}

export type PromptInputProps = PromptInputOwnProps & Omit<React.ComponentProps<"div">, keyof PromptInputOwnProps>

function PromptInput({
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Start by typing…",
  onSend,
  className,
  ...props
}: PromptInputProps) {
  const [text, setText] = useControllableState<string>({ value, defaultValue, onChange: onValueChange })
  const [tools, setTools] = React.useState<Tool[]>([])
  const [listening, setListening] = React.useState(false)
  const [files, setFiles] = React.useState<File[]>([])
  const fileInputRef = React.useRef<HTMLInputElement>(null)
  const [filesOpen, setFilesOpen] = React.useState(false)
  const [selected, setSelected] = React.useState<Set<number>>(new Set())
  const [sources, setSources] = React.useState<SourceState>(SourceState.Idle)

  React.useEffect(() => {
    if (sources !== SourceState.Linking) return
    const id = window.setTimeout(() => setSources(SourceState.Linked), LINKING_MS)
    return () => window.clearTimeout(id)
  }, [sources])

  const selectedCount = files.filter((file) => selected.has(getFileKey(file))).length
  const allSelected = files.length > 0 && selectedCount === files.length

  function handleSend() {
    const trimmed = text.trim()
    if (!trimmed && files.length === 0) return
    onSend?.(trimmed, files)
    setText("")
    setFiles([])
  }

  function handleFiles(event: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(event.target.files ?? [])
    setFiles((current) => [...current, ...picked])
    event.target.value = "" // lets the same file be picked again after removal
  }

  function removeFile(index: number) {
    setFiles((current) => current.filter((_, i) => i !== index))
  }

  function toggleSelected(key: number) {
    setSelected((current) => {
      const next = new Set(current)
      if (!next.delete(key)) next.add(key)
      return next
    })
  }

  function handleFilesOpenChange(open: boolean) {
    setFilesOpen(open)
    if (!open) setSelected(new Set())
  }

  function handleSources() {
    if (sources === SourceState.Linking) return
    setSources(sources === SourceState.Idle ? SourceState.Linking : SourceState.Idle)
  }

  return (
    <div data-slot="prompt-input" className={cn("w-full overflow-hidden rounded-3xl bg-muted", className)} {...props}>
      {/* Card: field + controls. */}
      <div className="rounded-3xl border bg-background shadow-sm">
        <input ref={fileInputRef} type="file" multiple className="hidden" onChange={handleFiles} />
        <AnimatePresence initial={false}>
          {files[0] && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={SPRING}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-3 px-5 pt-4 text-sm text-muted-foreground">
                <FileRow file={files[0]} onRemove={() => removeFile(0)} className="min-w-0" />
                {files.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setFilesOpen(true)}
                    className="shrink-0 underline underline-offset-4 transition-colors hover:text-foreground"
                  >
                    +{files.length - 1} more
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <textarea
          data-slot="prompt-input-field"
          rows={2}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault()
              handleSend()
            }
          }}
          placeholder={placeholder}
          className="block w-full resize-none bg-transparent px-5 pt-4 text-base outline-none placeholder:text-muted-foreground/60"
        />
        <div className="flex items-center gap-1 px-3 pt-4 pb-3">
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Attach files" onClick={() => fileInputRef.current?.click()} className="shrink-0 rounded-full text-muted-foreground">
            <PlusIcon />
          </Button>
          <span className="mx-1 h-5 w-px shrink-0 bg-border" />
          {TOOLS.map(({ id, label, icon: Icon, active }) => {
            const on = tools.includes(id)
            return (
              <motion.button
                key={id}
                type="button"
                aria-label={label}
                aria-pressed={on}
                whileTap={{ scale: 0.9 }}
                onClick={() => setTools((current) => (on ? current.filter((t) => t !== id) : [...current, id]))}
                className={cn(
                  "inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors",
                  on ? active : "text-muted-foreground hover:bg-muted"
                )}
              >
                <motion.span animate={{ scale: on ? 1.1 : 1 }} transition={SPRING} className="inline-flex">
                  <Icon className="size-4" />
                </motion.span>
              </motion.button>
            )
          })}
          <div className="ml-auto flex items-center gap-1">
            <motion.button
              type="button"
              aria-label="Dictate"
              aria-pressed={listening}
              whileTap={{ scale: 0.9 }}
              onClick={() => setListening((v) => !v)}
              className={cn(
                "relative inline-flex size-8 items-center justify-center rounded-full transition-colors",
                listening ? "bg-rose-500/10 text-rose-600 ring-1 ring-rose-500/30 dark:text-rose-400" : "text-muted-foreground hover:bg-muted"
              )}
            >
              {listening && (
                <motion.span
                  className="absolute inset-0 rounded-full border border-rose-500"
                  animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                />
              )}
              <MicIcon className="size-4" />
            </motion.button>
            <motion.div whileTap={{ scale: 0.9 }}>
              <Button type="button" size="icon" aria-label="Send" onClick={handleSend} className="rounded-xl">
                <ArrowUpIcon />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom tray: link sources. */}
      <button
        type="button"
        onClick={handleSources}
        className="flex h-11 w-full items-center gap-2 px-5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <AnimatePresence mode="wait" initial={false}>
          {sources === SourceState.Linking ? (
            <motion.span
              key={SourceState.Linking}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="inline-flex"
            >
              <ThinkingText phrases={LINKING_PHRASES} showElapsed={false} />
            </motion.span>
          ) : (
            <motion.span
              key={sources}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-2"
            >
              <span className="flex items-center -space-x-1">
                {SOURCES.map(({ name, icon }, i) => (
                  <motion.span
                    key={name}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ ...SPRING, delay: i * 0.06 }}
                    className="inline-flex size-6 items-center justify-center rounded-full border bg-background"
                  >
                    {icon}
                  </motion.span>
                ))}
              </span>
              {sources === SourceState.Linked ? "3 tools connected" : "Connect your stack"}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
      <Dialog open={filesOpen && files.length > 1} onOpenChange={handleFilesOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Attached files</DialogTitle>
            <DialogDescription>{files.length} files will be sent with your message.</DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-3 px-2 text-sm">
            <Checkbox
              checked={allSelected ? true : selectedCount > 0 ? "indeterminate" : false}
              onCheckedChange={() => setSelected(allSelected ? new Set() : new Set(files.map(getFileKey)))}
              aria-label="Select all files"
            />
            <span className="text-muted-foreground">{selectedCount > 0 ? `${selectedCount} selected` : "Select all"}</span>
            <AnimatePresence>
              {selectedCount > 0 && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => {
                    setFiles((current) => current.filter((file) => !selected.has(getFileKey(file))))
                    setSelected(new Set())
                  }}
                  className="ml-auto rounded-md px-2 py-1 text-rose-600 transition-colors hover:bg-rose-500/10 dark:text-rose-400"
                >
                  Remove selected
                </motion.button>
              )}
            </AnimatePresence>
          </div>
          <ul className="max-h-72 space-y-1 overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <AnimatePresence initial={false}>
              {files.map((file, i) => {
                const key = getFileKey(file)
                return (
                  <motion.li
                    key={key}
                    layout
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.2 }}
                    className="flex min-w-0 items-center gap-3 rounded-lg px-2 py-1.5 text-sm hover:bg-muted"
                  >
                    <Checkbox checked={selected.has(key)} onCheckedChange={() => toggleSelected(key)} aria-label={`Select ${file.name}`} />
                    <FileRow file={file} onRemove={() => removeFile(i)} className="min-w-0 flex-1" />
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ul>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function FileRow({ file, onRemove, className }: { file: File; onRemove: () => void; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <FileIcon className="size-4 shrink-0 text-sky-500" />
      <span className="min-w-0 truncate">{file.name}</span>
      <button
        type="button"
        aria-label={`Remove ${file.name}`}
        onClick={onRemove}
        className="ml-auto shrink-0 rounded-md p-0.5 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
      >
        <XIcon className="size-3.5" />
      </button>
    </span>
  )
}

export { PromptInput }

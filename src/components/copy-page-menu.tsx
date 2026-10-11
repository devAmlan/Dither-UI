import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, ChevronDownIcon, CopyIcon, FileDownIcon, XIcon } from "lucide-react"
import { SiClaude, SiV0 } from "@icons-pack/react-simple-icons"
import { RiOpenaiFill } from "react-icons/ri"

import { cn } from "@/lib/utils"
import { AssistantTarget, buildAssistantPrompt, buildAssistantUrl } from "@/lib/section-markdown"
import { MotionButton } from "@/components/ditherui/motion-button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ditherui/motion-dropdown-menu"

const CopyState = { Idle: "idle", Copied: "copied", Failed: "failed" } as const
type CopyState = (typeof CopyState)[keyof typeof CopyState]

const COPY_LABELS: Record<CopyState, { label: string; icon: React.ReactNode }> = {
  idle: { label: "Copy Page", icon: <CopyIcon /> },
  copied: { label: "Copied", icon: <CheckIcon /> },
  failed: { label: "Copy failed", icon: <XIcon /> },
}

const RESET_AFTER_MS = 1600
// The menu otherwise sizes to its trigger, which here is a small chevron button.
const MENU_MIN_WIDTH = "14rem"
const CHEVRON_SPRING = { type: "spring", stiffness: 400, damping: 28 } as const
const SWAP_SPRING = { type: "spring", stiffness: 500, damping: 32 } as const

const ASSISTANTS = [
  { target: AssistantTarget.V0, label: "Open in v0", icon: SiV0 },
  { target: AssistantTarget.ChatGpt, label: "Open in ChatGPT", icon: RiOpenaiFill },
  { target: AssistantTarget.Claude, label: "Open in Claude", icon: SiClaude },
] as const

export type CopyPageMenuProps = {
  /** Builds the page's markdown. Called on click with the page's current URL, so nothing browser-only runs during render. */
  getMarkdown: (pageUrl: string) => string
  className?: string
}

/** A split button: the left half copies the page as markdown, the chevron opens ways to read it as markdown or hand it to an assistant. */
export function CopyPageMenu({ getMarkdown, className }: CopyPageMenuProps) {
  const [open, setOpen] = React.useState(false)
  const [copyState, setCopyState] = React.useState<CopyState>(CopyState.Idle)

  React.useEffect(() => {
    if (copyState === CopyState.Idle) return
    const timer = window.setTimeout(() => setCopyState(CopyState.Idle), RESET_AFTER_MS)
    return () => window.clearTimeout(timer)
  }, [copyState])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(getMarkdown(window.location.href))
      setCopyState(CopyState.Copied)
    } catch {
      setCopyState(CopyState.Failed)
    }
  }

  function handleViewMarkdown() {
    const url = URL.createObjectURL(new Blob([getMarkdown(window.location.href)], { type: "text/plain;charset=utf-8" }))
    window.open(url, "_blank", "noopener,noreferrer")
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }

  function handleOpenAssistant(target: AssistantTarget) {
    const prompt = buildAssistantPrompt(window.location.href)
    window.open(buildAssistantUrl(target, prompt), "_blank", "noopener,noreferrer")
  }

  return (
    <div data-slot="copy-page-menu" className={cn("inline-flex items-stretch rounded-xl bg-muted/60 p-0.5", className)}>
      <MotionButton variant="ghost" size="sm" onClick={handleCopy} className="overflow-hidden rounded-l-[0.625rem] rounded-r-none">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={copyState}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={SWAP_SPRING}
            className="inline-flex items-center gap-1.5"
            aria-live="polite"
          >
            {COPY_LABELS[copyState].icon}
            {COPY_LABELS[copyState].label}
          </motion.span>
        </AnimatePresence>
      </MotionButton>
      <span aria-hidden className="my-1.5 w-px bg-border" />
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <MotionButton variant="ghost" size="icon-sm" aria-label="More ways to use this page" className="rounded-l-none rounded-r-[0.625rem]">
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={CHEVRON_SPRING} className="inline-flex">
              <ChevronDownIcon />
            </motion.span>
          </MotionButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" style={{ minWidth: MENU_MIN_WIDTH }}>
          <DropdownMenuItem onSelect={handleViewMarkdown}>
            <FileDownIcon /> View as Markdown
          </DropdownMenuItem>
          {ASSISTANTS.map(({ target, label, icon: Icon }) => (
            <DropdownMenuItem key={target} onSelect={() => handleOpenAssistant(target)}>
              <Icon /> {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

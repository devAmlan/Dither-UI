import * as React from "react"
import { ArrowUpIcon, ChevronDownIcon, MicIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ditherui/motion-dropdown-menu"

const DEFAULT_MODELS = ["Opus 4.8", "Sonnet 5", "Haiku 4.5"]

type PromptInputOwnProps = {
  /** Controlled text. */
  value?: string
  /** Initial text when uncontrolled. */
  defaultValue?: string
  /** Called with the next text. */
  onValueChange?: (value: string) => void
  /** Text shown while nothing is entered or selected. */
  placeholder?: string
  /** Models offered in the picker. */
  models?: string[]
  /** Controlled model. */
  model?: string
  /** Initial model when uncontrolled. Defaults to the first model. */
  defaultModel?: string
  /** Called with the next model. */
  onModelChange?: (model: string) => void
  /** Fires with the trimmed text when the send button or Enter is pressed; the field then clears. */
  onSend?: (text: string) => void
}

export type PromptInputProps = PromptInputOwnProps & Omit<React.ComponentProps<"div">, keyof PromptInputOwnProps>

function PromptInput({
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Ask anything",
  models = DEFAULT_MODELS,
  model: modelProp,
  defaultModel,
  onModelChange,
  onSend,
  className,
  ...props
}: PromptInputProps) {
  const [text, setText] = useControllableState<string>({ value, defaultValue, onChange: onValueChange })
  const [model, setModel] = useControllableState<string>({ value: modelProp, defaultValue: defaultModel ?? models[0] ?? "", onChange: onModelChange })

  function handleSend() {
    const trimmed = text.trim()
    if (!trimmed) return
    onSend?.(trimmed)
    setText("")
  }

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
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") handleSend()
        }}
        placeholder={placeholder}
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

      <Button type="button" size="icon-sm" aria-label="Send" onClick={handleSend} className="shrink-0 rounded-full">
        <ArrowUpIcon />
      </Button>
    </div>
  )
}

export { PromptInput }

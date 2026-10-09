import * as React from "react"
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

export { PromptInput }

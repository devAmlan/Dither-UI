import * as React from "react"
import {
  ArrowUpIcon,
  ChevronDownIcon,
  FeatherIcon,
  MicIcon,
  PlusIcon,
  SparklesIcon,
  ZapIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/motion-dropdown-menu"

// ponytail: placeholder icons standing in for real model logos, swap when brand assets exist
const models = [
  { name: "Opus 4.8", icon: SparklesIcon },
  { name: "Sonnet 5", icon: ZapIcon },
  { name: "Haiku 4.5", icon: FeatherIcon },
]

export type PromptInputProps = React.ComponentProps<"div">

function PromptInput({ className, ...props }: PromptInputProps) {
  const [model, setModel] = React.useState(models[0].name)
  const CurrentIcon = models.find((m) => m.name === model)?.icon ?? models[0].icon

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
            <CurrentIcon className="size-3.5" />
            {model}
            <ChevronDownIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {models.map((m) => (
            <DropdownMenuItem key={m.name} onSelect={() => setModel(m.name)}>
              <m.icon
                className={cn(
                  "size-3.5 opacity-0 transition-opacity group-hover/dropdown-menu-item:opacity-100",
                  m.name === model && "opacity-100"
                )}
              />
              {m.name}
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

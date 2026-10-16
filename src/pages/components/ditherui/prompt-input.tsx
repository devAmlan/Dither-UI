import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentGuide } from "@/components/component-guide"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Separator } from "@/components/ui/separator"
import { PromptInput } from "@/components/ditherui/prompt-input"
import { PromptComposer } from "@/components/ditherui/prompt-composer"
import { PromptStudio } from "@/components/ditherui/prompt-studio"
import promptInputCode from "@/components/ditherui/prompt-input.tsx?raw"
import promptComposerCode from "@/components/ditherui/prompt-composer.tsx?raw"
import promptStudioCode from "@/components/ditherui/prompt-studio.tsx?raw"

const promptInputUsageCode = `import { PromptInput } from "@/components/ditherui/prompt-input"

export function Example() {
  return <PromptInput />
}`

const promptInputProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
  { name: "value", type: "string", default: "—" },
  { name: "defaultValue", type: "string", default: '""' },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "placeholder", type: "string", default: '"Start by typing…"' },
  { name: "onSend", type: "(text: string, files: File[]) => void", default: "—" },
]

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
  { name: "value", type: "string", default: "—" },
  { name: "defaultValue", type: "string", default: '""' },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "model", type: "string", default: "—" },
  { name: "defaultModel", type: "string", default: '"Opus 4.8"' },
  { name: "onModelChange", type: "(model: string) => void", default: "—" },
  { name: "onSend", type: "(text: string) => void", default: "—" },
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]
const promptStudioUsageCode = `import { PromptStudio } from "@/components/ditherui/prompt-studio"

export function Example() {
  return <PromptStudio />
}`

const promptStudioProps = [
  { name: "Mode / Quality / Ratio pills", type: "each opens a small corner-grow dropdown (Image/Video, 4K/2K/1080p, 16:9/1:1/9:16/4:3); the chevron flips 180° while open", default: "—" },
  { name: "Model pill", type: "two-line dropdown (name + hint) with a checkmark on the selected model, same corner-grow motion", default: "—" },
  { name: "Attach", type: "opens the native file picker", default: "—" },
  { name: "Send / stop", type: "animated icon swap between the two states; simulates a brief generating run", default: "—" },
  { name: "value", type: "string", default: "—" },
  { name: "defaultValue", type: "string", default: '""' },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "model", type: "string", default: "—" },
  { name: "defaultModel", type: "string", default: "second model" },
  { name: "onModelChange", type: "(model: string) => void", default: "—" },
  { name: "onSend", type: "(text: string) => void", default: "—" },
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
        description="A layered composer: a card with the field, a '+' button that opens the file picker and the first attached file inside the card with an underlined '+N more' that opens a modal listing all files, think / research / web-search toggles, a mic that pulses while listening, and a square send button, and a Connect your stack tray below that swaps to a shimmering thinking line while it syncs."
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
      <ComponentGuide slug="prompt-input" />
    </div>
  )
}

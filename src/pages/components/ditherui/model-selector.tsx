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
import { ModelSelector } from "@/components/ditherui/model-selector"
import modelSelectorCode from "@/components/ditherui/model-selector.tsx?raw"
import { ModelSelectorDialog } from "@/components/ditherui/model-selector-dialog"
import modelSelectorDialogCode from "@/components/ditherui/model-selector-dialog.tsx?raw"
import { Separator } from "@/components/ui/separator"

const modelSelectorUsageCode = `import { ModelSelector } from "@/components/ditherui/model-selector"

export function Example() {
  return (
    <ModelSelector
      defaultModelId="claude-opus"
      onChange={(model, level) => saveChoice(model.name, level)}
    />
  )
}`

const modelSelectorDialogUsageCode = `import { ModelSelectorDialog } from "@/components/ditherui/model-selector-dialog"

export function Example() {
  return <ModelSelectorDialog defaultModelId="claude-opus" />
}`

const modelSelectorProps = [
  { name: "models", type: "ModelOption[]", default: "sample models" },
  { name: "defaultModelId", type: "string", default: "first model" },
  { name: "modelId", type: "string", default: "—" },
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
  { name: "onChange", type: "(model: ModelOption, level: ModelLevel | null) => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

export function ModelSelectorPage() {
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
            <BreadcrumbPage>Model Selector</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Model Selector"
        description="A model picker built on the Command menu, where the trigger itself morphs into the panel: one surface grows from the pill to the full picker in width and height, with the pill staying on top and its chevron riding the right edge. Click outside or press Escape to fold it back. Search across providers, each model with its brand logo and a one-line description. Models that can think harder also get a reasoning-effort level (Low, Medium, High, Max): a sliding pill picks it, a four-bar gauge on the trigger shows it at a glance, and switching to a model that doesn't support your level falls back to its default. Models with no adjustable reasoning say so instead."
        component="model-selector"
        slug="model-selector-menu"
        code={modelSelectorCode}
        filename="components/ditherui/model-selector.tsx"
        usageCode={modelSelectorUsageCode}
        props={modelSelectorProps}
        renderPreview={() => (
          <div className="flex min-h-96 w-full justify-center pt-6">
            <ModelSelector />
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Model Selector Dialog"
        description="The command-menu take on the model picker: a button with a ⌘J hint opens a centered modal (press ⌘J or Ctrl+J from anywhere). Search and arrow through the models on the left while a detail pane on the right follows the highlighted row — big logo, provider, description and its own reasoning-effort levels, which you can set without leaving the keyboard-driven list. Enter picks the highlighted model and closes."
        component="model-selector-dialog"
        code={modelSelectorDialogCode}
        filename="components/ditherui/model-selector-dialog.tsx"
        usageCode={modelSelectorDialogUsageCode}
        props={modelSelectorProps}
        renderPreview={() => <ModelSelectorDialog />}
      />
      <ComponentGuide slug="model-selector" />
    </div>
  )
}

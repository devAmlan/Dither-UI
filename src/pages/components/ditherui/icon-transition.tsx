import * as React from "react"
import { Link } from "@tanstack/react-router"
import { MoonIcon, SunIcon } from "lucide-react"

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
import { IconTransition, type IconTransitionVariant } from "@/components/ditherui/motion-icon-transition"
import iconTransitionCode from "@/components/ditherui/motion-icon-transition.tsx?raw"

const iconTransitionUsageCode = `import { MoonIcon, SunIcon } from "lucide-react"
import { IconTransition } from "@/components/ditherui/motion-icon-transition"

export function Example() {
  const [dark, setDark] = React.useState(false)

  return (
    <button type="button" onClick={() => setDark((v) => !v)}>
      <IconTransition
        variant="blur-scale"
        transitionKey={dark ? "moon" : "sun"}
        icon={dark ? <MoonIcon className="size-4" /> : <SunIcon className="size-4" />}
      />
    </button>
  )
}`

const iconTransitionProps = [
  { name: "icon", type: "React.ReactNode", default: "—" },
  { name: "transitionKey", type: "React.Key", default: "—" },
  { name: "variant", type: '"direct" | "blur" | "blur-scale"', default: '"blur"' },
  { name: "blur", type: "number", default: "6" },
  { name: "duration", type: "number", default: "0.22" },
  { name: "className", type: "string", default: "—" },
]

const variants: { variant: IconTransitionVariant; label: string }[] = [
  { variant: "direct", label: "Direct" },
  { variant: "blur", label: "Blur" },
  { variant: "blur-scale", label: "Blur + Scale" },
]

function IconTransitionTile({ variant, label }: { variant: IconTransitionVariant; label: string }) {
  const [dark, setDark] = React.useState(false)

  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <button
        type="button"
        aria-label="Toggle icon"
        onClick={() => setDark((v) => !v)}
        className="flex size-14 items-center justify-center rounded-xl border bg-background transition-colors hover:bg-muted active:scale-[0.96]"
      >
        <IconTransition
          variant={variant}
          transitionKey={dark ? "moon" : "sun"}
          icon={dark ? <MoonIcon className="size-5" /> : <SunIcon className="size-5" />}
        />
      </button>
    </div>
  )
}

export function IconTransitionPage() {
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
            <BreadcrumbPage>Icon Transition</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Icon Transition · Blurred"
        description="Swaps one icon for another, with the swap style controlled entirely by the variant prop: an instant cut, a blur-to-sharp crossfade, or blur combined with a scale pop."
        component="icon-transition"
        code={iconTransitionCode}
        filename="components/ditherui/motion-icon-transition.tsx"
        usageCode={iconTransitionUsageCode}
        props={iconTransitionProps}
        renderPreview={() => (
          <div className="flex items-center gap-10">
            {variants.map(({ variant, label }) => (
              <IconTransitionTile key={variant} variant={variant} label={label} />
            ))}
          </div>
        )}
      />
      <ComponentGuide slug="icon-transition" />
    </div>
  )
}

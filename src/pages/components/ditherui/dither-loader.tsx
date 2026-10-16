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
import { DitherOrb, DitherLoader, type DitherColor, type DitherPattern } from "@/components/ditherui/dither-loader"
import ditherLoaderCode from "@/components/ditherui/dither-loader.tsx?raw"
import { Separator } from "@/components/ui/separator"
import { Loader } from "@/components/ditherui/loader"
import loaderCode from "@/components/ditherui/loader.tsx?raw"

const ditherLoaderUsageCode = `import { DitherLoader } from "@/components/ditherui/dither-loader"

export function Example() {
  return <DitherLoader pattern="swirl" color="emerald" phrases={["Searching", "Reasoning", "Writing"]} />
}`

const ditherLoaderProps = [
  { name: "phrases", type: "string[]", default: '["Reading your question", "Weighing the options", "Drafting an answer"]' },
  { name: "pattern", type: '"orb" | "swirl" | "ripple"', default: '"orb"' },
  { name: "color", type: '"violet" | "emerald" | "sky" | "amber" | "rose"', default: '"violet"' },
  { name: "interval", type: "number", default: "2200" },
  { name: "speed", type: "number", default: "1" },
  { name: "paused", type: "boolean", default: "false" },
  { name: "className", type: "string", default: "—" },
]

const loaderUsageCode = `import { Loader } from "@/components/ditherui/loader"

export function Example() {
  return <Loader variant="dither" size={24} />
}`

const loaderProps = [
  { name: "variant", type: '"dither"', default: '"dither"' },
  { name: "size", type: "number", default: "24" },
  { name: "duration", type: "number", default: "1.6" },
  { name: "paused", type: "boolean", default: "false" },
  { name: "className", type: "string", default: "—" },
]

const PATTERNS: DitherPattern[] = ["orb", "swirl", "ripple"]
const COLORS: DitherColor[] = ["violet", "emerald", "sky", "amber", "rose"]

export function DitherLoaderPage() {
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
            <BreadcrumbPage>Dither Loader</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Dither Loader"
        description="A 'thinking' indicator for AI replies: a breathing orb rendered in ordered dither — pixels switch on and off against a Bayer threshold as the shape pulses and swirls — beside a status line that rolls through phrases with pulsing dots. Pick from three dither patterns (a breathing orb, a turning swirl, travelling ripples) in five colors."
        component="dither-loader"
        code={ditherLoaderCode}
        filename="components/ditherui/dither-loader.tsx"
        usageCode={ditherLoaderUsageCode}
        props={ditherLoaderProps}
        renderPreview={() => (
          <div className="grid gap-8 py-4">
            <DitherLoader className="justify-center" />
            {PATTERNS.map((pattern) => (
              <div key={pattern} className="space-y-3">
                <p className="text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">{pattern}</p>
                <div className="flex flex-wrap items-center justify-center gap-8">
                  {COLORS.map((color) => (
                    <DitherOrb key={color} pattern={pattern} color={color} size={56} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Loader"
        description="A compact loading indicator. Nine blocks in a 3x3 cube; a wave sweeps diagonally from the top-left block to the bottom-right, each block swelling from a dot to full size and dimming back."
        component="loading"
        code={loaderCode}
        filename="components/ditherui/loader.tsx"
        usageCode={loaderUsageCode}
        props={loaderProps}
        renderPreview={() => (
          <div className="flex items-center justify-center py-8">
            <Loader size={24} />
          </div>
        )}
      />
      <ComponentGuide slug="dither-loader" />
    </div>
  )
}

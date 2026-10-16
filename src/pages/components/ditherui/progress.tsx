import * as React from "react"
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
import { Progress } from "@/components/ditherui/motion-progress"
import { MotionButton } from "@/components/ditherui/motion-button"

const progressCode = `import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root>

function Progress({ className, value, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn("relative h-1.5 w-full overflow-hidden rounded-full bg-muted", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator asChild>
        <motion.div
          data-slot="progress-indicator"
          className="h-full rounded-full bg-primary"
          initial={false}
          animate={{ width: \`\${value ?? 0}%\` }}
          transition={{ type: "spring", stiffness: 200, damping: 28 }}
        />
      </ProgressPrimitive.Indicator>
    </ProgressPrimitive.Root>
  )
}

export { Progress }`

const progressUsageCode = `import { Progress } from "@/components/ditherui/motion-progress"

export function Example() {
  return <Progress value={64} />
}`

const progressProps = [
  { name: "value", type: "number", default: "0" },
  { name: "className", type: "string", default: "—" },
]

export function ProgressPage() {
  const [value, setValue] = React.useState(40)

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
            <BreadcrumbPage>Progress</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Progress"
        description="The Radix Progress indicator with its fill driven by a motion spring instead of a CSS transition, so jumps between values settle with a little weight instead of snapping."
        component="progress"
        code={progressCode}
        filename="components/ditherui/motion-progress.tsx"
        usageCode={progressUsageCode}
        props={progressProps}
        renderPreview={() => (
          <div className="flex w-full max-w-xs flex-col gap-4">
            <Progress value={value} />
            <div className="flex items-center gap-2">
              <MotionButton size="sm" variant="outline" onClick={() => setValue((v) => Math.max(0, v - 20))}>
                -20
              </MotionButton>
              <MotionButton size="sm" variant="outline" onClick={() => setValue((v) => Math.min(100, v + 20))}>
                +20
              </MotionButton>
              <span className="text-sm text-muted-foreground">{value}%</span>
            </div>
          </div>
        )}
      />
      <ComponentGuide slug="progress" />
    </div>
  )
}

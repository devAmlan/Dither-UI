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
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ditherui/motion-tooltip"
import { MotionButton } from "@/components/ditherui/motion-button"
import tooltipCode from "@/components/ditherui/motion-tooltip.tsx?raw"

const tooltipUsageCode = `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ditherui/motion-tooltip"
import { MotionButton } from "@/components/ditherui/motion-button"

export function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <MotionButton variant="outline">Hover me</MotionButton>
        </TooltipTrigger>
        <TooltipContent>Saved 2 minutes ago</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}`

const tooltipProps = [
  { name: "delayDuration", type: "number", default: "0 (on TooltipProvider)" },
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"top"' },
  { name: "sideOffset", type: "number", default: "6" },
]

export function TooltipPage() {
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
            <BreadcrumbPage>Tooltip</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Tooltip"
        description="A fast spring pop instead of the default CSS fade — small enough and frequent enough that the motion has to be instant, not a production."
        component="tooltip"
        code={tooltipCode}
        filename="components/ditherui/motion-tooltip.tsx"
        usageCode={tooltipUsageCode}
        props={tooltipProps}
        renderPreview={() => (
          <TooltipProvider>
            <div className="flex items-center gap-4">
              <Tooltip>
                <TooltipTrigger asChild>
                  <MotionButton variant="outline">Hover me</MotionButton>
                </TooltipTrigger>
                <TooltipContent>Saved 2 minutes ago</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <MotionButton variant="outline">Top</MotionButton>
                </TooltipTrigger>
                <TooltipContent side="top">Runs on the edge</TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        )}
      />
      <ComponentGuide slug="tooltip" />
    </div>
  )
}

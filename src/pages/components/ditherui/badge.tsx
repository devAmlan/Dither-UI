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
import { ComponentDocSection } from "@/components/component-doc-section"
import { Badge } from "@/components/ditherui/motion-badge"

const badgeCode = `import type { ReactNode } from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { type VariantProps } from "class-variance-authority"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { badgeVariants } from "@/components/ui/badge"

export type BadgeProps = HTMLMotionProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Shows a close button that unmounts the badge with an exit animation. */
    onDismiss?: () => void
  }

const popTransition = { type: "spring", stiffness: 480, damping: 26 } as const

function Badge({ className, variant = "default", onDismiss, children, ...props }: BadgeProps) {
  return (
    <motion.span
      data-slot="badge"
      data-variant={variant}
      layout
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={popTransition}
      className={cn(badgeVariants({ variant }), onDismiss && "pr-1", className)}
      {...props}
    >
      {children as ReactNode}
      {onDismiss && (
        <motion.button
          type="button"
          onClick={onDismiss}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="ml-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-full outline-none hover:bg-black/10 dark:hover:bg-white/15"
        >
          <XIcon className="size-2.5!" />
          <span className="sr-only">Remove</span>
        </motion.button>
      )}
    </motion.span>
  )
}

export { Badge }`

const badgeUsageCode = `import { Badge } from "@/components/ditherui/motion-badge"

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Badge>New</Badge>
      <Badge variant="outline">Beta</Badge>
      <Badge variant="destructive">Past due</Badge>
    </div>
  )
}`

const badgeProps = [
  { name: "variant", type: '"default" | "secondary" | "destructive" | "outline" | "ghost" | "link"', default: '"default"' },
  { name: "onDismiss", type: "() => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

export function BadgePage() {
  const [tags, setTags] = React.useState(["React", "Tailwind", "Framer Motion"])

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
            <BreadcrumbPage>Badge</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Badge"
        description="A status pill that pops in with a spring instead of appearing instantly, with an optional dismiss button for removable tags — plan tiers, feature flags, filter chips."
        component="badge"
        code={badgeCode}
        filename="components/ditherui/motion-badge.tsx"
        usageCode={badgeUsageCode}
        props={badgeProps}
        renderPreview={() => (
          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Past due</Badge>
              <Badge variant="outline">Beta</Badge>
              <Badge variant="ghost">Draft</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" onDismiss={() => setTags((prev) => prev.filter((t) => t !== tag))}>
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      />
    </div>
  )
}

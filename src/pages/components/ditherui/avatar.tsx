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
import { AvatarStack } from "@/components/ditherui/avatar-stack"

const avatarStackCode = `import * as React from "react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"

export type AvatarStackItem = {
  name: string
  image?: string
  color?: string
}

// ElevenLabs-style profile orbs: a soft radial highlight blending into a saturated hue.
const PALETTE = [
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.75_0.17_335),_oklch(0.48_0.22_300)_75%)]", // magenta -> purple
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.78_0.13_250),_oklch(0.5_0.22_288)_75%)]", // blue -> violet
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.82_0.17_145),_oklch(0.72_0.15_195)_75%)]", // green -> cyan
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.72_0.18_30),_oklch(0.65_0.19_55)_75%)]", // coral -> orange
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.83_0.15_80),_oklch(0.65_0.21_350)_75%)]", // amber -> pink
]

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("")
}

export type AvatarStackProps = {
  items: AvatarStackItem[]
  max?: number
  className?: string
}

function AvatarStack({ items, max = 3, className }: AvatarStackProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const visible = items.slice(0, max)
  const overflow = items.length - visible.length

  return (
    <div
      data-slot="avatar-stack"
      className={cn("flex items-center", className)}
      onMouseLeave={() => setHovered(null)}
    >
      {visible.map((item, i) => {
        const isHovered = hovered === i
        const shift = hovered === null || isHovered ? 0 : i < hovered ? -4 : 4

        return (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, scale: 0.5, x: -8 }}
            animate={{
              opacity: 1,
              scale: isHovered ? 1.15 : 1,
              x: shift,
              y: isHovered ? -6 : 0,
            }}
            transition={{ type: "spring", stiffness: 420, damping: 24, delay: i * 0.08 }}
            style={{ zIndex: isHovered ? 20 : visible.length - i }}
            className="-ml-2.5 first:ml-0"
            onMouseEnter={() => setHovered(i)}
          >
            <Avatar className={cn("ring-2 ring-background transition-shadow", isHovered && "shadow-lg")}>
              {item.image && <AvatarImage src={item.image} alt={item.name} />}
              <AvatarFallback
                className={cn(
                  "font-medium text-white/95",
                  item.color ?? PALETTE[i % PALETTE.length]
                )}
              >
                {getInitials(item.name)}
              </AvatarFallback>
            </Avatar>
          </motion.div>
        )
      })}

      {overflow > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 24, delay: visible.length * 0.08 }}
          className="-ml-2.5"
        >
          <AvatarGroupCount>+{overflow}</AvatarGroupCount>
        </motion.div>
      )}
    </div>
  )
}

export { AvatarStack }`

const avatarStackUsageCode = `import { AvatarStack } from "@/components/ditherui/avatar-stack"

export function Example() {
  return (
    <AvatarStack
      max={3}
      items={[
        { name: "Ava Chen" },
        { name: "Marcus Reid" },
        { name: "Priya Nair" },
        { name: "Jonas Weber" },
        { name: "Sofia Rossi" },
      ]}
    />
  )
}`

const avatarStackProps = [
  { name: "items", type: "AvatarStackItem[]", default: "—" },
  { name: "max", type: "number", default: "3" },
  { name: "className", type: "string", default: "—" },
]

export function AvatarPage() {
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
            <BreadcrumbPage>Avatar</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Avatar"
        description="A stack of overlapping avatars with a staggered entrance animation and a fan-out hover effect. Falls back to initials on soft radial-gradient profile orbs when no image is set."
        component="avatar-stack"
        code={avatarStackCode}
        filename="components/ditherui/avatar-stack.tsx"
        usageCode={avatarStackUsageCode}
        props={avatarStackProps}
        renderPreview={() => (
          <AvatarStack
            max={3}
            items={[
              { name: "Ava Chen" },
              { name: "Marcus Reid" },
              { name: "Priya Nair" },
              { name: "Jonas Weber" },
              { name: "Sofia Rossi" },
            ]}
          />
        )}
      />
    </div>
  )
}

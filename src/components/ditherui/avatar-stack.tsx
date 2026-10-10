import * as React from "react"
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

type AvatarStackOwnProps = {
  /** The people to show. */
  items: AvatarStackItem[]
  /** Avatars shown before the rest collapse into a +N chip. */
  max?: number
  /** Extra classes for the root element. */
  className?: string
}

export type AvatarStackProps = AvatarStackOwnProps & Omit<React.ComponentProps<"div">, keyof AvatarStackOwnProps>

function AvatarStack({ items, max = 3, className, ...props }: AvatarStackProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const visible = items.slice(0, max)
  const overflow = items.length - visible.length

  return (
    <div {...props}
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

export { AvatarStack }

import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

const DRAW_SPRING = { type: "spring" as const, stiffness: 120, damping: 20 }

const STROKE = "stroke-foreground fill-none [stroke-linecap:round] [stroke-linejoin:round]"

type ClaudeIllustrationProps = React.ComponentProps<"div">

/** One idea, one metaphor: a hand places a finished section card onto the page. */
function ClaudeIllustration({ className, ...props }: ClaudeIllustrationProps) {
  return (
    <div
      data-slot="claude-illustration"
      className={cn("aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted", className)}
      {...props}
    >
      <svg viewBox="0 0 400 300" role="img" aria-label="A hand placing a finished card onto a page" className="size-full">
        <motion.g
          initial={{ y: -14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={DRAW_SPRING}
        >
          <path d="M122 70 L270 64 L278 176 L128 184 Z" className="fill-background stroke-foreground [stroke-width:3] [stroke-linejoin:round]" />
          <path d="M150 100 L246 96" className={cn(STROKE, "[stroke-width:3.5]")} />
          <path d="M150 124 L222 121" className={cn(STROKE, "[stroke-width:3.5]")} />
          <circle cx="160" cy="152" r="7" className="fill-foreground" />
          <path d="M178 152 L246 150" className={cn(STROKE, "[stroke-width:3.5]")} />
        </motion.g>
        <motion.g
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ ...DRAW_SPRING, delay: 0.12 }}
        >
          <path
            d="M96 262 C104 226 124 204 150 196 C176 188 214 192 238 204 C262 216 290 214 304 232 C312 244 306 262 300 266"
            className="fill-background stroke-foreground [stroke-width:3] [stroke-linejoin:round]"
          />
          <path d="M150 196 C146 184 160 176 170 186" className={cn(STROKE, "[stroke-width:3]")} />
          <path d="M184 192 C184 178 202 176 204 190" className={cn(STROKE, "[stroke-width:3]")} />
        </motion.g>
        <motion.path
          d="M312 78 L326 62 M318 96 L342 90 M300 62 L302 44"
          className={cn(STROKE, "[stroke-width:3]")}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, delay: 0.45, ease: "easeOut" }}
        />
      </svg>
    </div>
  )
}

export { ClaudeIllustration }
export type { ClaudeIllustrationProps }

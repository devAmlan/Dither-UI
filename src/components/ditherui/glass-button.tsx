import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion"
import { LoaderCircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export type GlassButtonProps = HTMLMotionProps<"button"> & {
  /** Control size. `"default"` is a deprecated alias of `"md"`. */
  size?: "sm" | "md" | "lg" | "default"
  /** Show a spinner, disable the button and set `aria-busy`. */
  loading?: boolean
}

const sizeClasses = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-6 py-3.5 text-base",
  lg: "px-8 py-4 text-lg",
} as const

export function GlassButton({
  className,
  size = "md",
  loading = false,
  disabled,
  type = "button",
  children,
  ...props
}: GlassButtonProps) {
  const reduceMotion = useReducedMotion()
  const resolvedSize = size === "default" ? "md" : size
  const idle = !disabled && !loading

  return (
    <motion.button
      data-slot="glass-button"
      type={type}
      style={{ transformPerspective: 600 }}
      whileHover={reduceMotion || !idle ? undefined : { scale: 0.975 }}
      whileTap={reduceMotion || !idle ? undefined : { scale: 0.96, rotateX: 25 }}
      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
      className={cn(
        "glass-liquid-btn relative cursor-pointer rounded-full border-none outline-none disabled:pointer-events-none disabled:opacity-50",
        sizeClasses[resolvedSize],
        className
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      <style>{`
        @property --glass-angle-1 {
          syntax: "<angle>";
          inherits: false;
          initial-value: -75deg;
        }
        @property --glass-angle-2 {
          syntax: "<angle>";
          inherits: false;
          initial-value: -45deg;
        }
        .glass-liquid-btn {
          background: linear-gradient(-75deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.05));
          box-shadow:
            inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
            inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
            0 0.25em 0.125em -0.125em rgba(0, 0, 0, 0.2),
            0 0 0.1em 0.25em rgba(255, 255, 255, 0.2) inset,
            0 0 0 0 rgba(255, 255, 255, 1);
          backdrop-filter: blur(clamp(1px, 0.125em, 4px));
          transition: box-shadow 400ms cubic-bezier(0.25, 1, 0.5, 1), backdrop-filter 400ms cubic-bezier(0.25, 1, 0.5, 1);
        }
        .glass-liquid-btn:hover {
          backdrop-filter: blur(0.01em);
          box-shadow:
            inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
            inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
            0 0.15em 0.05em -0.1em rgba(0, 0, 0, 0.25),
            0 0 0.05em 0.1em rgba(255, 255, 255, 0.5) inset,
            0 0 0 0 rgba(255, 255, 255, 1);
        }
        .glass-liquid-btn:active {
          box-shadow:
            inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
            inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
            0 0.125em 0.125em -0.125em rgba(0, 0, 0, 0.2),
            0 0 0.1em 0.25em rgba(255, 255, 255, 0.2) inset,
            0 0.225em 0.05em 0 rgba(0, 0, 0, 0.05),
            0 0.25em 0 0 rgba(255, 255, 255, 0.75),
            inset 0 0.25em 0.05em 0 rgba(0, 0, 0, 0.15);
        }
        .glass-liquid-btn::after {
          content: "";
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          padding: 1px;
          box-sizing: border-box;
          background:
            conic-gradient(from var(--glass-angle-1) at 50% 50%, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0) 5% 40%, rgba(0, 0, 0, 0.5) 50%, rgba(0, 0, 0, 0) 60% 95%, rgba(0, 0, 0, 0.5)),
            linear-gradient(180deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5));
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          transition: --glass-angle-1 500ms ease;
          box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.5);
          pointer-events: none;
        }
        .glass-liquid-btn:hover::after {
          --glass-angle-1: -125deg;
        }
        .glass-liquid-btn:active::after {
          --glass-angle-1: -75deg;
        }
        .glass-liquid-text {
          text-shadow: 0 0.25em 0.05em rgba(0, 0, 0, 0.1);
          transition: text-shadow 400ms cubic-bezier(0.25, 1, 0.5, 1);
        }
        .glass-liquid-btn:hover .glass-liquid-text {
          text-shadow: 0.025em 0.025em 0.025em rgba(0, 0, 0, 0.12);
        }
        .glass-liquid-btn:active .glass-liquid-text {
          text-shadow: 0.025em 0.25em 0.05em rgba(0, 0, 0, 0.12);
        }
        .glass-liquid-shine {
          position: absolute;
          inset: 0.5px;
          border-radius: inherit;
          background: linear-gradient(var(--glass-angle-2), rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.5) 40% 50%, rgba(255, 255, 255, 0) 55%);
          mix-blend-mode: screen;
          pointer-events: none;
          background-size: 200% 200%;
          background-position: 0% 50%;
          background-repeat: no-repeat;
          transition: background-position 500ms cubic-bezier(0.25, 1, 0.5, 1), --glass-angle-2 500ms cubic-bezier(0.25, 1, 0.5, 1);
        }
        .glass-liquid-btn:hover .glass-liquid-shine {
          background-position: 25% 50%;
        }
        .glass-liquid-btn:active .glass-liquid-shine {
          background-position: 50% 15%;
          --glass-angle-2: -15deg;
        }
      `}</style>
      <span className="glass-liquid-text relative block font-medium tracking-tight text-neutral-800 select-none">
        {loading && <LoaderCircleIcon aria-hidden className="mr-2 inline size-[1em] animate-spin align-[-0.125em]" />}
        {children as React.ReactNode}
      </span>
      <span className="glass-liquid-shine" />
    </motion.button>
  )
}

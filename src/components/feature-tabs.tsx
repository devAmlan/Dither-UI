import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

import { cn } from "@/lib/utils"
import { FEATURES } from "@/components/feature-data"

const ADVANCE_SECONDS = 6

const spring = { type: "spring", stiffness: 380, damping: 34 } as const

export type FeatureTabsProps = React.ComponentProps<"div">

function FeatureTabs({ className, ...props }: FeatureTabsProps) {
  const reduceMotion = useReducedMotion()
  const barId = React.useId()
  const [activeId, setActiveId] = React.useState(FEATURES[0].id)
  const activeIndex = Math.max(0, FEATURES.findIndex((feature) => feature.id === activeId))
  const active = FEATURES[activeIndex]

  function advance() {
    setActiveId(FEATURES[(activeIndex + 1) % FEATURES.length].id)
  }

  return (
    <div
      data-slot="feature-tabs"
      className={cn("grid w-full items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-10", className)}
      {...props}
    >
      <div role="tablist" aria-orientation="vertical" className="order-2 flex flex-col gap-1 md:order-1">
        {FEATURES.map((feature) => {
          const isActive = feature.id === activeId
          return (
            <button
              key={feature.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(feature.id)}
              className="group relative cursor-pointer rounded-xl px-5 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {isActive && (
                <motion.span
                  layoutId={`${barId}-pill`}
                  transition={spring}
                  className="absolute inset-0 rounded-xl border bg-card shadow-sm"
                />
              )}
              <span className="relative flex items-center gap-3">
                <feature.icon
                  className={cn("size-5 shrink-0 transition-colors", isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}
                />
                <span className={cn("text-base font-medium tracking-tight transition-colors", !isActive && "text-muted-foreground group-hover:text-foreground")}>
                  {feature.title}
                </span>
              </span>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 32 }}
                    className="relative overflow-hidden"
                  >
                    <p className="pt-2 pl-8 text-sm text-muted-foreground">{feature.description}</p>
                    <div className="mt-4 ml-8 h-0.5 overflow-hidden rounded-full bg-border">
                      <motion.div
                        key={feature.id}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: reduceMotion ? 0 : ADVANCE_SECONDS, ease: "linear" }}
                        onAnimationComplete={reduceMotion ? undefined : advance}
                        className="h-full origin-left rounded-full bg-foreground"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          )
        })}
      </div>

      <div className="order-1 flex h-80 items-center justify-center overflow-hidden rounded-2xl border bg-muted/40 p-6 md:order-2 md:h-96">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 12, scale: 0.97, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, scale: 0.97, filter: "blur(8px)" }}
            transition={{ duration: 0.25 }}
            className="flex w-full justify-center"
          >
            <active.Preview />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export { FeatureTabs }

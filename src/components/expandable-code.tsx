import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"

const COLLAPSED_HEIGHT = 320
const ExpandTransition = { type: "spring", stiffness: 300, damping: 32 } as const
const InstantTransition = { duration: 0 } as const
const FadeTransition = { duration: 0.3 } as const

export function ExpandableCode({ children }: { children: React.ReactNode }) {
  const [expanded, setExpanded] = React.useState(false)
  // Only a click animates the height; the first measurement must snap, or a fresh mount visibly "collapses" from full height.
  const [animated, setAnimated] = React.useState(false)
  const [overflows, setOverflows] = React.useState(false)
  const contentRef = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    const el = contentRef.current
    if (!el) return
    setOverflows(el.scrollHeight > COLLAPSED_HEIGHT)
  }, [])

  React.useEffect(() => {
    const el = contentRef.current
    if (!el) return
    const observer = new ResizeObserver(() => {
      setOverflows(el.scrollHeight > COLLAPSED_HEIGHT)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative">
      <motion.div
        animate={{ height: expanded || !overflows ? "auto" : COLLAPSED_HEIGHT }}
        transition={animated ? ExpandTransition : InstantTransition}
        className="overflow-hidden"
      >
        <div ref={contentRef}>{children}</div>
      </motion.div>

      <AnimatePresence>
      {overflows && !expanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={FadeTransition}
          className="absolute inset-x-0 bottom-0 flex h-24 items-end justify-center rounded-b-xl bg-gradient-to-t from-card to-transparent pb-4"
        >
          <button
            onClick={() => {
              setAnimated(true)
              setExpanded(true)
            }}
            className="bezel-chip rounded-lg! px-4 py-1.5 text-sm font-medium transition-colors hover:text-foreground active:scale-95"
          >
            Expand Code
          </button>
        </motion.div>
      )}
      </AnimatePresence>

      {overflows && expanded && (
        <div className="flex justify-center border-t py-2">
          <button
            onClick={() => {
              setAnimated(true)
              setExpanded(false)
            }}
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Collapse
          </button>
        </div>
      )}
    </div>
  )
}

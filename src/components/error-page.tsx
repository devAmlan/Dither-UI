import { motion } from "framer-motion"
import { useRouter, type ErrorComponentProps } from "@tanstack/react-router"

import { Button } from "@/components/ui/button"

const Spring = { type: "spring", stiffness: 260, damping: 26 } as const

/**
 * The router's fallback when a route throws. Deliberately standalone (no site header, no session context), because the
 * failure may be the very request that loads the session.
 */
export function ErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter()
  return (
    <main className="mx-auto flex min-h-svh max-w-lg flex-col items-center justify-center px-4 text-center">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={Spring} className="space-y-2">
        <p className="text-sm font-medium text-chart-1">Something went wrong</p>
        <h1 className="text-2xl font-semibold tracking-tight">We couldn't load this page</h1>
        <p className="text-muted-foreground">It's on our side, and trying again usually fixes it.</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...Spring, delay: 0.1 }} className="mt-8 flex flex-wrap justify-center gap-3">
        <Button
          className="cursor-pointer"
          onClick={() => {
            reset()
            void router.invalidate()
          }}
        >
          Try again
        </Button>
        <Button asChild variant="outline" className="cursor-pointer">
          <a href="/">Go home</a>
        </Button>
      </motion.div>
    </main>
  )
}

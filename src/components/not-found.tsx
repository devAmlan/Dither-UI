import { motion } from "framer-motion"
import { Link } from "@tanstack/react-router"

import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { DitherWaves } from "@/components/dither-waves"

const Spring = { type: "spring", stiffness: 260, damping: 26 } as const

/** The router's fallback for any URL that matches no route. */
export function NotFound() {
  return (
    <div className="relative min-h-svh overflow-hidden bg-background">
      <DitherWaves className="text-chart-1 opacity-25 [mask-image:linear-gradient(to_bottom,transparent,black_40%)]" />
      <SiteHeader />
      <main className="relative mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center sm:py-32">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={Spring} className="text-7xl font-semibold tracking-tight text-chart-1 sm:text-8xl">
          404
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...Spring, delay: 0.08 }} className="mt-4 space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">This page doesn't exist</h1>
          <p className="text-muted-foreground">The link may be old or mistyped. Head back home or browse the docs.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...Spring, delay: 0.16 }} className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild className="cursor-pointer">
            <Link to="/">Back to home</Link>
          </Button>
          <Button asChild variant="outline" className="cursor-pointer">
            <Link to="/docs">Browse the docs</Link>
          </Button>
        </motion.div>
      </main>
    </div>
  )
}

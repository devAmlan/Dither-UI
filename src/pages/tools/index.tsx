import { Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { motion } from "framer-motion"

import { Bezel } from "@/components/bezel"
import { SiteHeader } from "@/components/site-header"
import { Tools } from "@/lib/tools"
import { ToolSpring } from "@/lib/tool-utils"

const staggerContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const staggerItem = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: ToolSpring } }

export function ToolsIndexPage() {
  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl space-y-10 px-4 py-6">
        <div className="space-y-2">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Free tools</h1>
          <p className="max-w-xl text-muted-foreground">
            Small, useful tools from the DitherUI team. They run in your browser — no sign-up, nothing uploaded.
          </p>
        </div>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="@container grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {Tools.map((tool) => (
            <motion.li key={tool.to} variants={staggerItem}>
              <motion.div whileHover={{ y: -4 }} transition={ToolSpring} className="h-full">
                <Bezel className="h-full">
                <Link
                  to={tool.to}
                  className="bezel-surface group flex h-full flex-col gap-4 p-5 transition-colors"
                >
                  <span className="bezel-chip flex size-10 items-center justify-center rounded-xl!">
                    <tool.icon className="size-5" />
                  </span>
                  <span className="space-y-1">
                    <span className="block text-lg font-semibold tracking-tight">{tool.title}</span>
                    <span className="block text-sm text-muted-foreground">{tool.description}</span>
                  </span>
                  <span className="mt-auto flex items-center gap-1.5 text-sm font-medium text-chart-1">
                    Open tool
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
                </Bezel>
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>

      </main>
    </div>
  )
}

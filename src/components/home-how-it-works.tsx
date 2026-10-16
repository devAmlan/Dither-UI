import { motion } from "motion/react"
import { CopyIcon, EyeIcon, RocketIcon } from "lucide-react"

const STEPS = [
  { icon: EyeIcon, title: "Browse and preview", body: "Every component and block has a live preview, its props table and the full source." },
  { icon: CopyIcon, title: "Copy it in", body: "Paste the source into your project or add it with the shadcn CLI. React, TypeScript and Tailwind, and the code is yours." },
  { icon: RocketIcon, title: "Make it yours and ship", body: "Change the colors, copy and motion until it fits your product. No package to upgrade, nothing to fight, just your code going live." },
] as const

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 240, damping: 26 } },
} as const

/** Three steps from landing to shipping: browse, copy, ship. */
export function HomeHowItWorks() {
  return (
    <section className="mx-auto max-w-screen-2xl px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 200, damping: 26 }}
        className="max-w-2xl"
      >
        <p className="text-sm font-medium text-chart-1">How it works</p>
        <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">Browse, copy, ship.</h2>
      </motion.div>

      <motion.ol
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-10 grid gap-4 md:grid-cols-3"
      >
        {STEPS.map(({ icon: Icon, title, body }, i) => (
          <motion.li
            key={title}
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="bezel-frame"
          >
            <div className="bezel-surface relative p-6">
            <span className="absolute top-5 right-6 text-5xl font-semibold text-muted-foreground/20 tabular-nums">{i + 1}</span>
            <span className="flex size-10 items-center justify-center rounded-xl bg-chart-1/15 text-chart-1">
              <Icon className="size-5" />
            </span>
            <h3 className="mt-5 text-lg font-medium">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  )
}

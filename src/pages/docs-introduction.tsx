import { motion } from "motion/react"
import { Link } from "@tanstack/react-router"
import { SiReact, SiShadcnui, SiTailwindcss, SiTypescript, SiX } from "@icons-pack/react-simple-icons"
import { ArrowUpRightIcon, InfinityIcon, ZapIcon } from "lucide-react"

import { Bezel } from "@/components/bezel"
import { GuidePager } from "@/components/guide-pager"
import { docsNav } from "@/lib/docs-nav"
import { Section, sectionBlurbs } from "@/lib/section-descriptions"
import { OpenSourcePromise, XProfile } from "@/lib/site-links"

const SECTIONS = [Section.Components, Section.Agents, Section.Blocks, Section.Dither] as const

// Brand colors come from the icon set; Motion (a plain icon, the icon set has no logo for it) and shadcn/ui are black, so they follow the text color to stay visible in dark mode.
const STACK = [
  { name: "React 19", icon: SiReact, color: "default" },
  { name: "TypeScript", icon: SiTypescript, color: "default" },
  { name: "Tailwind CSS v4", icon: SiTailwindcss, color: "default" },
  { name: "Motion", icon: ZapIcon, color: "currentColor" },
  { name: "shadcn/ui", icon: SiShadcnui, color: "currentColor" },
] as const

const STEPS = [
  { title: "Browse", body: "Open any page for a live preview, its props table and the full source." },
  { title: "Copy", body: "Paste the source into your project or add it with the CLI." },
  { title: "Own", body: "Edit and restyle it freely. There is no package to depend on." },
] as const

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 280, damping: 26 } },
} as const

/** The Introduction guide, where /docs lands: what DitherUI is, what is inside, how to use it, and the weekly-drop promise. */
export function IntroductionPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-10">
      <motion.div variants={item}>
        <p className="text-sm font-medium text-chart-1">Introduction</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Welcome to DitherUI</h1>
        <p className="mt-2 text-muted-foreground">
          Animated React sections and complete templates, polished, responsive and ready to own. Instead of building every screen from scratch, copy a
          finished component or block, drop it in, and make it yours. Every one ships with motion and micro-interactions already built in.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {STACK.map(({ name, icon: Icon, color }) => (
            <li key={name} className="bezel-chip flex items-center gap-2 rounded-full! py-1.5 pr-4 pl-3 text-sm text-foreground/80">
              <Icon className="size-4" color={color} />
              {name}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div variants={item}>
        <Bezel>
        <div className="bezel-surface flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-chart-1 text-black">
            <InfinityIcon className="size-4" />
          </span>
          <div>
            <p className="font-medium">New component and block drops, every week, in public</p>
            <p className="mt-1 text-sm text-muted-foreground">{OpenSourcePromise}</p>
          </div>
        </div>
        <motion.a
          href={XProfile.url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="flex shrink-0 items-center gap-2 rounded-full bg-chart-1 px-4 py-2 text-sm font-medium text-black outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SiX className="size-3.5" /> Follow @{XProfile.handle}
        </motion.a>
        </div>
        </Bezel>
      </motion.div>

      <motion.section variants={item} className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">What is inside</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {SECTIONS.map((section) => {
            const items = docsNav.navMain.find((group) => group.title === section)?.items ?? []
            const first = items[0]
            return (
              <motion.li key={section} whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 400, damping: 28 }}>
                {first && (
                  <Bezel className="h-full">
                  <Link
                    to={first.url}
                    className="bezel-surface group flex h-full flex-col p-4 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    <span className="flex items-center justify-between">
                      <span className="font-medium">{section}</span>
                      <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-chart-1" />
                    </span>
                    <span className="mt-1 text-sm text-muted-foreground">{sectionBlurbs[section]}</span>
                    <span className="mt-3 text-xs font-medium text-chart-1">{items.length} pages</span>
                  </Link>
                  </Bezel>
                )}
              </motion.li>
            )
          })}
        </ul>
      </motion.section>

      <motion.section variants={item} className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">How it works</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Bezel className="h-full">
                <div className="bezel-surface h-full p-4">
                  <span className="bezel-chip flex size-7 items-center justify-center rounded-full! text-xs font-medium tabular-nums">{i + 1}</span>
                  <p className="mt-3 font-medium">{step.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
                </div>
              </Bezel>
            </li>
          ))}
        </ol>
      </motion.section>
      <motion.div variants={item}>
        <GuidePager current="/docs/introduction" />
      </motion.div>
    </motion.div>
  )
}

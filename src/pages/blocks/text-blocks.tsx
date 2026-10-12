import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { AnnotatedText } from "@/components/annotated-text"

const annotatedTextCode = `import * as React from "react"
import { motion, type Variants } from "framer-motion"
import { RefreshCwIcon, SparklesIcon, ZapIcon } from "lucide-react"

import { IconTransition } from "@/components/ditherui/motion-icon-transition"

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 26 } },
}

const hoverSpring = { type: "spring", stiffness: 400, damping: 20 } as const

function UnderlineWord({ children }: { children: React.ReactNode }) {
  return (
    <motion.span
      variants={fadeUp}
      whileHover={{ scale: 1.04 }}
      transition={hoverSpring}
      className="relative inline-block font-semibold text-violet-600 dark:text-violet-400"
    >
      {children}
      <svg className="absolute -bottom-1 left-0 h-2 w-full" viewBox="0 0 100 8" preserveAspectRatio="none">
        <motion.path
          d="M1 5 Q 50 0 99 5"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          className="text-violet-500 dark:text-violet-400"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </motion.span>
  )
}

function HighlightText({ children }: { children: React.ReactNode }) {
  return (
    <motion.span
      variants={fadeUp}
      whileHover={{ scale: 1.04 }}
      transition={hoverSpring}
      className="relative inline-block px-1 font-semibold text-rose-950 dark:text-rose-50"
    >
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.4, delay: 0.55, ease: [0.65, 0, 0.35, 1] }}
        style={{ originX: 0 }}
        className="absolute inset-0 -z-10 rounded-sm bg-gradient-to-r from-amber-300/80 to-rose-300/80 dark:from-amber-400/30 dark:to-rose-400/30"
      />
      {children}
    </motion.span>
  )
}

function IconChip({ children }: { children: React.ReactNode }) {
  const [hovered, setHovered] = React.useState(false)

  return (
    <motion.span
      variants={fadeUp}
      whileHover={{ scale: 1.06 }}
      transition={hoverSpring}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 align-middle text-sm font-medium text-sky-700 dark:text-sky-300"
    >
      <motion.span
        initial={{ rotate: -25, scale: 0.6 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.5 }}
        className="inline-flex"
      >
        <IconTransition
          variant="blur-scale"
          transitionKey={hovered ? "zap" : "sparkles"}
          icon={
            hovered ? (
              <ZapIcon className="size-3.5 text-sky-500" />
            ) : (
              <SparklesIcon className="size-3.5 text-sky-500" />
            )
          }
        />
      </motion.span>
      {children}
    </motion.span>
  )
}

function AnnotatedText() {
  const [replayKey, setReplayKey] = React.useState(0)

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <motion.p
        key={replayKey}
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-md text-lg leading-relaxed text-muted-foreground"
      >
        <motion.span variants={fadeUp} className="inline">
          Ship sections that feel{" "}
        </motion.span>
        <UnderlineWord>alive</UnderlineWord>
        <motion.span variants={fadeUp} className="inline">
          , with a{" "}
        </motion.span>
        <HighlightText>highlighted</HighlightText>
        <motion.span variants={fadeUp} className="inline">
          {" "}phrase and an inline{" "}
        </motion.span>
        <IconChip>delightful</IconChip>
        <motion.span variants={fadeUp} className="inline">
          {" "}icon — every detail animated on purpose.
        </motion.span>
      </motion.p>

      <motion.button
        type="button"
        onClick={() => setReplayKey((k) => k + 1)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        transition={hoverSpring}
        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <RefreshCwIcon className="size-3.5" />
        Replay
      </motion.button>
    </div>
  )
}

export { AnnotatedText }`

const annotatedTextUsageCode = `import { AnnotatedText } from "@/components/annotated-text"

export function Example() {
  return <AnnotatedText />
}`

const annotatedTextProps = [
  { name: "UnderlineWord", type: "wraps a word with an SVG underline that draws in on mount", default: "—" },
  { name: "HighlightText", type: "wraps a phrase with a background wash that sweeps in", default: "—" },
  { name: "IconChip", type: "inline icon + label that springs in, then blur-swaps icon on hover", default: "—" },
  { name: "Replay button", type: "remounts the paragraph (via key) to retrigger the sequence", default: "—" },
]

export function TextBlocksPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Blocks</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Text Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Text Blocks</h1>
        <p className="text-muted-foreground">
          Copy-driven compositions — headings, animated text, and reading layouts.
        </p>
      </div>

      <ComponentDocSection
        title="Annotated Text"
        description="A paragraph with three kinds of inline annotation — a word with a hand-drawn underline, a phrase with a sweeping highlight wash, and an icon chip that springs in — staggered on mount and each individually hoverable. Hit Replay to watch the sequence again."
        component="annotated-text"
        code={annotatedTextCode}
        filename="components/annotated-text.tsx"
        usageCode={annotatedTextUsageCode}
        props={annotatedTextProps}
        renderPreview={() => <AnnotatedText />}
      />
    </div>
  )
}

import * as React from "react"
import { motion } from "motion/react"
import { Link } from "@tanstack/react-router"
import { SiX } from "@icons-pack/react-simple-icons"

import { cn } from "@/lib/utils"
import { PreLaunch } from "@/lib/launch-flags"
import { isCheckoutConfigured } from "@/lib/dodo-checkout"
import { useCheckout } from "@/lib/use-checkout"
import { FutureIncluded, XProfile } from "@/lib/site-links"
import { LegalPath } from "@/lib/legal"
import { SectionPath } from "@/lib/docs-nav"
import { MotionButton } from "@/components/ditherui/motion-button"

const FOOTER_COLUMNS = [
  {
    title: "Library",
    links: [
      { label: "Components", to: SectionPath.Components },
      { label: "Blocks", to: SectionPath.Blocks },
      { label: "AI Agents", to: SectionPath.Agents },
      { label: "Dither Stack", to: "/dither-stack" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", to: "/docs" },
      { label: "Free tools", to: "/tools" },
      { label: "FAQ", to: "/faq" },
      { label: "Compare", to: "/compare" },
      ...(PreLaunch ? [] : [{ label: "Pricing", to: "/pricing" }]),
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", to: LegalPath.Terms },
      { label: "Privacy", to: LegalPath.Privacy },
      { label: "Refunds", to: LegalPath.Refunds },
    ],
  },
] as const

const WordmarkClassName =
  "select-none bg-clip-text text-center text-[clamp(4rem,19vw,16rem)] leading-none font-bold tracking-tighter text-transparent [background-size:7px_7px]"

/** Pointer position inside the wordmark, handed to CSS so no re-render happens while moving. */
function handleWordmarkMove(event: React.PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`)
  event.currentTarget.style.setProperty("--on", "1")
}

function handleWordmarkLeave(event: React.PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--on", "0")
}

const TAGLINE = "Animated React components, blocks and AI-agent UI. Install with the shadcn CLI and own the source."

/** The closing call to action, then the site footer with the X link. */
export function HomeFooter() {
  const startCheckout = useCheckout()
  return (
    <>
      {/* PRE-LAUNCH: no pay CTA. See LAUNCH-LOG.md. */}
      {!PreLaunch && (
        <section className="mx-auto max-w-screen-2xl px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 200, damping: 26 }}
            className="bezel-frame"
          >
            <div className="bezel-surface px-6 py-14 text-center">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold sm:text-5xl">
              Pay once. <span className="text-chart-1">Get every drop.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{FutureIncluded}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <MotionButton
                ripple
                className="h-12 rounded-xl bg-chart-1 px-8 text-base font-semibold text-black hover:bg-chart-1/85"
                disabled={!isCheckoutConfigured}
                onClick={startCheckout}
              >
                Get All-Access
              </MotionButton>
              <MotionButton
                ripple
                variant="outline"
                className="h-12 gap-2.5 rounded-xl px-6 text-base [&_svg]:size-4"
                onClick={() => window.open(XProfile.url, "_blank", "noopener,noreferrer")}
              >
                <SiX /> Follow on X
              </MotionButton>
            </div>
            </div>
          </motion.div>
        </section>
      )}

      <footer className="mx-auto max-w-screen-2xl overflow-hidden border-t px-4 pt-10 text-sm sm:pt-12 text-muted-foreground">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 26 }}
          className="flex flex-col gap-10 sm:flex-row sm:justify-between"
        >
          <div className="max-w-xs space-y-4">
            <Link to="/" className="flex items-center gap-2 font-semibold text-foreground">
              <span className="size-2.5 rounded-full bg-chart-1" />
              DitherUI
            </Link>
            <p>{TAGLINE}</p>
            <a
              href={XProfile.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`DitherUI on X, @${XProfile.handle}`}
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors hover:border-foreground/30 hover:text-foreground active:scale-[0.96]"
            >
              <SiX className="size-3.5" /> @{XProfile.handle}
            </a>
            <a href="https://domainrating.lol" target="_blank" rel="noopener noreferrer" className="block w-fit">
              <img src="https://domainrating.lol/badge.svg" width={160} height={40} alt="Listed on domainrating.lol" />
            </a>
          </div>
          <nav className="grid grid-cols-2 gap-x-8 gap-y-8 sm:flex sm:gap-16">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="space-y-3">
                <p className="font-medium text-foreground">{column.title}</p>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="group inline-flex items-center gap-1 py-0.5 transition-colors hover:text-foreground">
                        {link.label}
                        <span className="-translate-x-1 opacity-0 transition-[opacity,translate] group-hover:translate-x-0 group-hover:opacity-100">
                          &rarr;
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </motion.div>

        {/* Halftone wordmark: dots clipped to the letters, fading out toward the bottom. A green spotlight of bigger dots follows the pointer. */}
        <div
          onPointerMove={handleWordmarkMove}
          onPointerLeave={handleWordmarkLeave}
          className="relative mt-10 -mb-[0.18em] [--on:0] [--x:50%] [--y:50%] [mask-image:linear-gradient(to_bottom,black_20%,transparent_95%)]"
        >
          <p aria-hidden className={cn(WordmarkClassName, "bg-[radial-gradient(circle,var(--foreground)_1.2px,transparent_1.8px)] opacity-40")}>
            DitherUI
          </p>
          <p
            aria-hidden
            className={cn(
              WordmarkClassName,
              "absolute inset-0 bg-[radial-gradient(circle,var(--chart-1)_2px,transparent_2.6px)] opacity-[var(--on)] transition-opacity duration-300 [mask-image:radial-gradient(circle_14rem_at_var(--x)_var(--y),black,transparent)]"
            )}
          >
            DitherUI
          </p>
        </div>
      </footer>
    </>
  )
}

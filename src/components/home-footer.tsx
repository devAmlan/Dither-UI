import { motion } from "framer-motion"
import { Link } from "@tanstack/react-router"
import { SiX } from "@icons-pack/react-simple-icons"

import { isCheckoutConfigured, openCheckout } from "@/lib/dodo-checkout"
import { FutureIncluded, XProfile } from "@/lib/site-links"
import { MotionButton } from "@/components/ditherui/motion-button"

const FOOTER_LINKS = [
  { label: "Components", to: "/components" },
  { label: "Blocks", to: "/blocks" },
  { label: "AI Agents", to: "/ai-agents" },
  { label: "Docs", to: "/docs" },
  { label: "Pricing", to: "/pricing" },
] as const

/** The closing call to action, then the site footer with the X link. */
export function HomeFooter() {
  return (
    <>
      <section className="mx-auto max-w-screen-2xl px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 200, damping: 26 }}
          className="rounded-3xl border bg-card px-6 py-14 text-center"
        >
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold sm:text-5xl">
            Pay once. <span className="text-chart-1">Get every drop.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{FutureIncluded}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <MotionButton
              ripple
              className="h-12 rounded-xl bg-chart-1 px-8 text-base font-semibold text-black hover:bg-chart-1/85"
              disabled={!isCheckoutConfigured}
              onClick={openCheckout}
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
        </motion.div>
      </section>

      <footer className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-4 border-t px-4 py-8 text-sm text-muted-foreground">
        <Link to="/" className="flex items-center gap-2 font-semibold text-foreground">
          <span className="size-2.5 rounded-full bg-chart-1" />
          DitherUI
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="transition-colors hover:text-foreground">
              {link.label}
            </Link>
          ))}
          <a
            href={XProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`DitherUI on X, @${XProfile.handle}`}
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <SiX className="size-3.5" /> @{XProfile.handle}
          </a>
        </nav>
      </footer>
    </>
  )
}

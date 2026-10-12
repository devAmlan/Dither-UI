import { motion } from "framer-motion"

import { LegalContact, LegalPath, LegalUpdated, type LegalSection } from "@/lib/legal"
import { Link } from "@tanstack/react-router"
import { SiteHeader } from "@/components/site-header"
import { HomeFooter } from "@/components/home-footer"
import { Bezel } from "@/components/bezel"

const Spring = { type: "spring", stiffness: 260, damping: 26 } as const

const LegalLinks = [
  { label: "Terms", to: LegalPath.Terms },
  { label: "Privacy", to: LegalPath.Privacy },
  { label: "Refunds", to: LegalPath.Refunds },
] as const

/** One legal document: the site header, a bezel card of titled sections, a contact line and the footer. */
export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:py-24">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={Spring} className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
          <p className="text-muted-foreground">{intro}</p>
          <p className="text-sm text-muted-foreground">Last updated {LegalUpdated}</p>
          <nav aria-label="Legal pages" className="flex gap-2 pt-2">
            {LegalLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeProps={{ className: "bg-muted text-foreground" }}
                className="rounded-full border px-3 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </motion.div>

        <Bezel className="mt-10">
          <div className="bezel-surface divide-y divide-border">
            {sections.map((section) => (
              <section key={section.heading} className="space-y-2 p-6">
                <h2 className="text-lg font-semibold">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
            <section className="space-y-2 p-6">
              <h2 className="text-lg font-semibold">Contact</h2>
              <p className="text-sm text-muted-foreground">
                Questions about this page or your account? Reach us at{" "}
                <a href={LegalContact.url} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline-offset-4 hover:underline">
                  {LegalContact.label}
                </a>
                .
              </p>
            </section>
          </div>
        </Bezel>
      </main>
      <HomeFooter />
    </div>
  )
}

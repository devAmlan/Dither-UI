import { Check } from "lucide-react"
import { motion } from "motion/react"

import { CompareChoices, CompareRows } from "@/lib/compare"
import { FaqPath } from "@/lib/faqs"
import { SiteHeader } from "@/components/site-header"
import { HomeFooter } from "@/components/home-footer"
import { Bezel } from "@/components/bezel"
import { cn } from "@/lib/utils"
import { Link } from "@tanstack/react-router"

const Spring = { type: "spring", stiffness: 260, damping: 26 } as const
const Columns = [
  { id: "ditherui", name: "DitherUI", logo: "/favicon.svg", invertInDark: false },
  { id: "magicui", name: "Magic UI", logo: "/compare/magicui.png", invertInDark: false },
  { id: "aceternity", name: "Aceternity UI", logo: "/compare/aceternity.png", invertInDark: true },
  { id: "reactbits", name: "React Bits", logo: "/compare/reactbits.png", invertInDark: false },
] as const

const OursCell = "bg-primary/5 font-medium"

/** A fair side-by-side with Magic UI, Aceternity UI and React Bits, for people searching for an alternative. */
export function ComparePage() {
  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl px-4 py-12 sm:py-16">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={Spring} className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">DitherUI vs Magic UI, Aceternity UI and React Bits</h1>
          <p className="max-w-2xl text-muted-foreground">
            All four are copy-paste animated React libraries, so the real question is what you are building. Here is where each one fits. Details about the other libraries come from their public sites and can change, so check theirs before you decide.
          </p>
        </motion.div>

        <Bezel className="mt-10">
          <div className="bezel-surface overflow-x-auto">
            <table className="w-full min-w-[64rem] text-left text-sm">
              <thead>
                <tr className="border-b">
                  <th scope="col" className="sticky left-0 z-10 w-36 bg-card p-4 font-medium text-muted-foreground">
                    <span className="sr-only">Aspect</span>
                  </th>
                  {Columns.map((column, index) => (
                    <th key={column.name} scope="col" className={cn("p-4 font-semibold", index === 0 && "bg-primary/10")}>
                      <span className="flex items-center gap-2">
                        <img src={column.logo} alt="" width={20} height={20} className={cn("size-5 rounded-sm", column.invertInDark && "dark:invert")} />
                        {column.name}
                        {index === 0 && <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">Ours</span>}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {CompareRows.map((row) => (
                  <tr key={row.aspect} className="align-top">
                    <th scope="row" className="sticky left-0 z-10 w-36 bg-card p-4 font-medium">
                      {row.aspect}
                    </th>
                    <td className={cn("p-4", OursCell)}>{row.ditherui}</td>
                    <td className="p-4 text-muted-foreground">{row.magicui}</td>
                    <td className="p-4 text-muted-foreground">{row.aceternity}</td>
                    <td className="p-4 text-muted-foreground">{row.reactbits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Bezel>

        <section className="mt-16 grid gap-4 lg:grid-cols-3">
          {CompareChoices.map((choice, index) => {
            const column = Columns.find((c) => c.id === choice.id)
            const isOurs = choice.id === "ditherui"
            return (
              <motion.div
                key={choice.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true }}
                transition={{ ...Spring, delay: index * 0.05 }}
                className={cn("rounded-xl border bg-card p-6", isOurs && "border-primary/40 bg-primary/5 lg:col-span-3")}
              >
                <h2 className="flex items-center gap-2.5 text-lg font-semibold">
                  {column && <img src={column.logo} alt="" width={24} height={24} className={cn("size-6 rounded-sm", column.invertInDark && "dark:invert")} />}
                  {choice.title}
                  {isOurs && <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">Ours</span>}
                </h2>
                <ul className={cn("mt-4 gap-3 text-sm text-muted-foreground", isOurs ? "grid sm:grid-cols-3" : "space-y-3")}>
                  {choice.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <Check className={cn("mt-0.5 size-4 shrink-0", isOurs ? "text-primary" : "text-muted-foreground/60")} />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </section>

        <p className="mt-10 text-sm text-muted-foreground">
          More questions? Read the{" "}
          <Link to={FaqPath} className="font-medium text-foreground underline-offset-4 hover:underline">
            full FAQ
          </Link>
          .
        </p>
      </main>
      <HomeFooter />
    </div>
  )
}

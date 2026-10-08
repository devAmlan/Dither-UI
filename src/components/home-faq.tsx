import { motion } from "framer-motion"

import { FutureIncluded } from "@/lib/site-links"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/motion-accordion"

const FAQS = [
  { id: "future", question: "Do future components, blocks and templates cost extra?", answer: `No. ${FutureIncluded} There are no upgrade fees and no subscription.` },
  { id: "cadence", question: "How often do you ship new things?", answer: "One new component and one new block every day, built in public. Follow along on X to see each one the moment it lands." },
  { id: "projects", question: "Can I use it in client and commercial projects?", answer: "Yes. All-Access can be used in unlimited projects, and the code is yours to edit and restyle." },
  { id: "stack", question: "What does it run on?", answer: "React 19, TypeScript, Tailwind CSS v4 and Framer Motion, with shadcn/ui primitives underneath. Copy the source and it works in your project." },
  { id: "free", question: "What do I get on the free plan?", answer: "The source of every free component, live previews and props tables, usable in personal projects." },
] as const

/** Questions buyers ask before paying; the first answer repeats the future-included promise. */
export function HomeFaq() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 200, damping: 26 }}
        className="text-center"
      >
        <p className="text-sm font-medium text-chart-1">FAQ</p>
        <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">Questions, answered.</h2>
      </motion.div>

      <Accordion type="single" collapsible defaultValue={FAQS[0].id} className="mt-10 bg-card">
        {FAQS.map((faq) => (
          <AccordionItem key={faq.id} value={faq.id}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}

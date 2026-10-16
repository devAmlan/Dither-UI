import { FaqMorph } from "@/components/faq-morph"
import { ComponentGuides, type ComponentGuideSlug } from "@/lib/component-guides"

/** "When to use it" copy plus a few questions, shown under a component's previews. */
export function ComponentGuide({ slug }: { slug: ComponentGuideSlug }) {
  const { name, whenToUse, faqs } = ComponentGuides[slug]
  return (
    <section className="py-10">
      <FaqMorph
        compact
        header={
          <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-lg font-semibold">When to use the {name}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{whenToUse}</p>
          </div>
        }
        items={faqs.map(({ question, answer }) => ({ id: question, question, answer }))}
        defaultOpenId={faqs[0]?.question}
      />
    </section>
  )
}

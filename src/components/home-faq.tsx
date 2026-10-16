import { FaqPath, HomeFaqs } from "@/lib/faqs"
import { CodeBlock } from "@/components/code-block"
import { FaqMorph } from "@/components/faq-morph"

const ShellLang = "bash"

/** Questions buyers ask before paying; the first answer is the install command. */
export function HomeFaq() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20">
      <FaqMorph
        items={HomeFaqs.map(({ id, question, answer, code }) => ({ id, question, answer, extra: code ? <CodeBlock code={code} lang={ShellLang} /> : undefined }))}
        defaultOpenId={HomeFaqs[0].id}
        description="The questions people ask before they install. Anything else is on the full FAQ page."
        action={{ label: "Read all FAQs", href: FaqPath }}
      />
    </section>
  )
}

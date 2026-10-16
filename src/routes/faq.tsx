import { createFileRoute } from '@tanstack/react-router'
import { FaqGroups, FaqPath, buildFaqJsonLd } from '@/lib/faqs'
import { buildPageHead } from '@/lib/page-head'
import { FaqPage } from '@/pages/faq'

const FaqTitle = 'FAQ: shadcn components, install, frameworks and licence'
const FaqDescription = 'Answers about DitherUI: installing animated shadcn components, Next.js and Vite support, customization, accessibility, AI agent UI and licensing.'

export const Route = createFileRoute('/faq')({
  head: () => ({
    ...buildPageHead(FaqPath, FaqTitle, FaqDescription),
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(buildFaqJsonLd(FaqGroups.flatMap((group) => group.faqs), FaqPath)) }],
  }),
  component: FaqPage,
})

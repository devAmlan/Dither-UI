import { createFileRoute } from '@tanstack/react-router'
import { SectionIndexPage } from '@/pages/section-index'
import { buildPageHead } from '@/lib/page-head'
import { LandingSeo } from '@/lib/site-meta'
import { Section } from '@/lib/section-descriptions'

export const Route = createFileRoute('/docs/blocks/')({
  head: () => buildPageHead('/docs/blocks', LandingSeo.blocks.title, LandingSeo.blocks.description),
  component: () => <SectionIndexPage section={Section.Blocks} embedded />,
})

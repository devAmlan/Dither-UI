import { createFileRoute } from '@tanstack/react-router'
import { SectionIndexPage } from '@/pages/section-index'
import { buildPageHead } from '@/lib/page-head'
import { LandingSeo } from '@/lib/site-meta'
import { Section } from '@/lib/section-descriptions'

export const Route = createFileRoute('/docs/components/')({
  head: () => buildPageHead('/docs/components', LandingSeo.components.title, LandingSeo.components.description),
  component: () => <SectionIndexPage section={Section.Components} embedded />,
})

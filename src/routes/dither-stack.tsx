import { buildPageHead } from '@/lib/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { SectionIndexPage } from '@/pages/section-index'
import { Section } from '@/lib/section-descriptions'

export const Route = createFileRoute('/dither-stack')({
  head: () => buildPageHead('/dither-stack', 'Dither Stack: pixel-dither React components', 'Ordered-dither buttons, loaders, reveals and hero backdrops for React, built with Tailwind CSS and Framer Motion. Copy the source and own it.'),
  component: () => <SectionIndexPage section={Section.Dither} />,
})

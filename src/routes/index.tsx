import { buildPageHead } from '@/lib/page-head'
import { SiteDescription } from '@/lib/site-meta'
import { createFileRoute } from '@tanstack/react-router'
import { HomeHero } from '@/components/home-hero'

export const Route = createFileRoute('/')({
  head: () => buildPageHead('/', 'DitherUI', SiteDescription),
  component: HomeHero,
})

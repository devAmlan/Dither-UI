import { buildPageHead } from '@/lib/page-head'
import { SiteDescription, buildSiteJsonLd } from '@/lib/site-meta'
import { createFileRoute } from '@tanstack/react-router'
import { HomeHero } from '@/components/home-hero'

export const Route = createFileRoute('/')({
  head: () => ({
    ...buildPageHead('/', 'DitherUI', SiteDescription),
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(buildSiteJsonLd()) }],
  }),
  component: HomeHero,
})

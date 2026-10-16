import { buildPageHead } from '@/lib/page-head'
import { LandingSeo, buildSiteJsonLd } from '@/lib/site-meta'
import { HomeFaqs, buildFaqJsonLd } from '@/lib/faqs'
import { createFileRoute } from '@tanstack/react-router'
import { HomeHero } from '@/components/home-hero'

export const Route = createFileRoute('/')({
  head: () => ({
    ...buildPageHead('/', LandingSeo.home.title, LandingSeo.home.description),
    scripts: [
      { type: 'application/ld+json', children: JSON.stringify(buildSiteJsonLd()) },
      { type: 'application/ld+json', children: JSON.stringify(buildFaqJsonLd(HomeFaqs)) },
    ],
  }),
  component: HomeHero,
})

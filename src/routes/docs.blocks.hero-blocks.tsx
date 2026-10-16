import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { HeroBlocksPage } from '@/pages/blocks/hero-blocks'

export const Route = createFileRoute('/docs/blocks/hero-blocks')({ head: () => buildBlockHead('hero-blocks'), component: HeroBlocksPage })

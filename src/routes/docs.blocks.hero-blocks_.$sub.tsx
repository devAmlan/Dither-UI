import { createFileRoute } from '@tanstack/react-router'
import { HeroBlocksPage } from '@/pages/blocks/hero-blocks'

export const Route = createFileRoute('/docs/blocks/hero-blocks_/$sub')({
  component: HeroBlocksPage,
})

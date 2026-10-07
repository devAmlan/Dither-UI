import { createFileRoute } from '@tanstack/react-router'
import { FeatureBlocksPage } from '@/pages/blocks/feature-blocks'

export const Route = createFileRoute('/docs/blocks/feature-blocks_/$sub')({
  component: FeatureBlocksPage,
})

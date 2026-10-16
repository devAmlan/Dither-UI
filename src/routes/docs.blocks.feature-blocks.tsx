import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { FeatureBlocksPage } from '@/pages/blocks/feature-blocks'

export const Route = createFileRoute('/docs/blocks/feature-blocks')({ head: () => buildBlockHead('feature-blocks'), component: FeatureBlocksPage })

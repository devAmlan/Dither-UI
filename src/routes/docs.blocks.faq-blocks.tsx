import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { FaqBlocksPage } from '@/pages/blocks/faq-blocks'

export const Route = createFileRoute('/docs/blocks/faq-blocks')({ head: () => buildBlockHead('faq-blocks'), component: FaqBlocksPage })

import { createFileRoute } from '@tanstack/react-router'
import { FaqBlocksPage } from '@/pages/blocks/faq-blocks'

export const Route = createFileRoute('/docs/blocks/faq-blocks_/$sub')({
  component: FaqBlocksPage,
})

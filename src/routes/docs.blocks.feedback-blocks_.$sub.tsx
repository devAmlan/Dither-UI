import { createFileRoute } from '@tanstack/react-router'
import { FeedbackBlocksPage } from '@/pages/blocks/feedback-blocks'

export const Route = createFileRoute('/docs/blocks/feedback-blocks_/$sub')({
  component: FeedbackBlocksPage,
})

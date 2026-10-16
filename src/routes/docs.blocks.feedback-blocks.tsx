import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { FeedbackBlocksPage } from '@/pages/blocks/feedback-blocks'

export const Route = createFileRoute('/docs/blocks/feedback-blocks')({ head: () => buildBlockHead('feedback-blocks'), component: FeedbackBlocksPage })

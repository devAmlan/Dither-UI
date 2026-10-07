import { createFileRoute } from '@tanstack/react-router'
import { AuthBlocksPage } from '@/pages/blocks/auth-blocks'

export const Route = createFileRoute('/docs/blocks/auth-blocks_/$sub')({
  component: AuthBlocksPage,
})

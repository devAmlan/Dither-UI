import { createFileRoute } from '@tanstack/react-router'
import { DialogBlocksPage } from '@/pages/blocks/dialog-blocks'

export const Route = createFileRoute('/docs/blocks/dialog-blocks_/$sub')({
  component: DialogBlocksPage,
})

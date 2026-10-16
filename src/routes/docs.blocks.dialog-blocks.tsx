import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { DialogBlocksPage } from '@/pages/blocks/dialog-blocks'

export const Route = createFileRoute('/docs/blocks/dialog-blocks')({ head: () => buildBlockHead('dialog-blocks'), component: DialogBlocksPage })

import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { FormBlocksPage } from '@/pages/blocks/form-blocks'

export const Route = createFileRoute('/docs/blocks/form-blocks')({ head: () => buildBlockHead('form-blocks'), component: FormBlocksPage })

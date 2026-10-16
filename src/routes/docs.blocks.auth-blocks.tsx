import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { AuthBlocksPage } from '@/pages/blocks/auth-blocks'

export const Route = createFileRoute('/docs/blocks/auth-blocks')({ head: () => buildBlockHead('auth-blocks'), component: AuthBlocksPage })

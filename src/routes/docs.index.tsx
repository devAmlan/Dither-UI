import { createFileRoute } from '@tanstack/react-router'
import { DocsHome } from '@/pages/docs-home'

export const Route = createFileRoute('/docs/')({ component: DocsHome })

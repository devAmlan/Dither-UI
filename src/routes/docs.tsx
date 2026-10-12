import { createFileRoute } from '@tanstack/react-router'
import { DocsLayout } from '@/pages/docs'

export const Route = createFileRoute('/docs')({ component: DocsLayout })

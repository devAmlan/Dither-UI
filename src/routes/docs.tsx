import { createFileRoute } from '@tanstack/react-router'
import { DocsLayout } from '@/pages/docs'
import { buildDocsHead } from '@/lib/docs-head'

export const Route = createFileRoute('/docs')({
  head: ({ match }) => buildDocsHead(match.pathname),
  component: DocsLayout,
})

import { createFileRoute } from '@tanstack/react-router'
import { DocsLayout } from '@/pages/docs'
import { buildDocsHead } from '@/lib/docs-head'

export const Route = createFileRoute('/docs')({
  // The layout's own match is always "/docs"; the leaf match carries the real page path.
  head: ({ matches }) => buildDocsHead(matches[matches.length - 1]?.pathname ?? '/docs'),
  component: DocsLayout,
})

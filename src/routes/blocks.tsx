import { createFileRoute, redirect } from '@tanstack/react-router'
import { SectionPath } from '@/lib/docs-nav'

// The gallery moved into the docs; old links keep working.
export const Route = createFileRoute('/blocks')({
  beforeLoad: () => {
    throw redirect({ to: SectionPath.Blocks, statusCode: 301 })
  },
})

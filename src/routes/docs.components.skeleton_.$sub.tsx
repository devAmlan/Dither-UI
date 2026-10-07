import { createFileRoute } from '@tanstack/react-router'
import { SkeletonPage } from '@/pages/components/skeleton'

export const Route = createFileRoute('/docs/components/skeleton_/$sub')({
  component: SkeletonPage,
})

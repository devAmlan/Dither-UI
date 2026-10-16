import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { SkeletonPage } from '@/pages/components/ditherui/skeleton'

export const Route = createFileRoute('/docs/components/skeleton')({ head: () => buildComponentHead('skeleton'), component: SkeletonPage })

import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { ProgressPage } from '@/pages/components/ditherui/progress'

export const Route = createFileRoute('/docs/components/progress')({ head: () => buildComponentHead('progress'), component: ProgressPage })

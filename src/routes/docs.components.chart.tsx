import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { ChartPage } from '@/pages/components/ditherui/chart'

export const Route = createFileRoute('/docs/components/chart')({ head: () => buildComponentHead('chart'), component: ChartPage })

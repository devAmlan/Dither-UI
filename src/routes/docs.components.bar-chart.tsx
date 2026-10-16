import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { BarChartPage } from '@/pages/components/ditherui/bar-chart'

export const Route = createFileRoute('/docs/components/bar-chart')({ head: () => buildComponentHead('bar-chart'), component: BarChartPage })

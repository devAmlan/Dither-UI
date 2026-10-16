import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { PieChartPage } from '@/pages/components/ditherui/pie-chart'

export const Route = createFileRoute('/docs/components/pie-chart')({ head: () => buildComponentHead('pie-chart'), component: PieChartPage })

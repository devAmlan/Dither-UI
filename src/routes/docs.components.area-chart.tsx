import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { AreaChartPage } from '@/pages/components/ditherui/area-chart'

export const Route = createFileRoute('/docs/components/area-chart')({ head: () => buildComponentHead('area-chart'), component: AreaChartPage })

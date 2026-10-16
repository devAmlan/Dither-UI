import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { AiChartCardPage } from '@/pages/components/ditherui/ai-chart-card'

export const Route = createFileRoute('/docs/components/ai-chart-card')({ head: () => buildComponentHead('ai-chart-card'), component: AiChartCardPage })

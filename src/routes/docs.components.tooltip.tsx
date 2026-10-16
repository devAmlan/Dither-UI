import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { TooltipPage } from '@/pages/components/ditherui/tooltip'

export const Route = createFileRoute('/docs/components/tooltip')({ head: () => buildComponentHead('tooltip'), component: TooltipPage })

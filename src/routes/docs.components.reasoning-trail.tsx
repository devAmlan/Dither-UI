import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { ReasoningTrailPage } from '@/pages/components/ditherui/reasoning-trail'

export const Route = createFileRoute('/docs/components/reasoning-trail')({ head: () => buildComponentHead('reasoning-trail'), component: ReasoningTrailPage })

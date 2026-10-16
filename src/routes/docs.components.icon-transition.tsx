import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { IconTransitionPage } from '@/pages/components/ditherui/icon-transition'

export const Route = createFileRoute('/docs/components/icon-transition')({ head: () => buildComponentHead('icon-transition'), component: IconTransitionPage })

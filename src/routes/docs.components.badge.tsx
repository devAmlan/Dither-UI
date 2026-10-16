import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { BadgePage } from '@/pages/components/ditherui/badge'

export const Route = createFileRoute('/docs/components/badge')({ head: () => buildComponentHead('badge'), component: BadgePage })

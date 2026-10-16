import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { CitationsPage } from '@/pages/components/ditherui/citations'

export const Route = createFileRoute('/docs/components/citations')({ head: () => buildComponentHead('citations'), component: CitationsPage })

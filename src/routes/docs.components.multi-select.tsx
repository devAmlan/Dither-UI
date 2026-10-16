import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { MultiSelectPage } from '@/pages/components/ditherui/multi-select'

export const Route = createFileRoute('/docs/components/multi-select')({ head: () => buildComponentHead('multi-select'), component: MultiSelectPage })

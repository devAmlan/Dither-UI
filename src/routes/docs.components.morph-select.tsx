import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { MorphSelectPage } from '@/pages/components/ditherui/morph-select'

export const Route = createFileRoute('/docs/components/morph-select')({ head: () => buildComponentHead('morph-select'), component: MorphSelectPage })

import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { SelectPage } from '@/pages/components/ditherui/select'

export const Route = createFileRoute('/docs/components/select')({ head: () => buildComponentHead('select'), component: SelectPage })

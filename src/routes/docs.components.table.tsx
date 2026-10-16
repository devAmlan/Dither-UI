import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { TablePage } from '@/pages/components/ditherui/table'

export const Route = createFileRoute('/docs/components/table')({ head: () => buildComponentHead('table'), component: TablePage })

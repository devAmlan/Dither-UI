import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { PaginationPage } from '@/pages/components/ditherui/pagination'

export const Route = createFileRoute('/docs/components/pagination')({ head: () => buildComponentHead('pagination'), component: PaginationPage })

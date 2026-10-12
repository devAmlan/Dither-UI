import { createFileRoute } from '@tanstack/react-router'
import { TablePage } from '@/pages/components/ditherui/table'

export const Route = createFileRoute('/docs/components/table_/$sub')({
  component: TablePage,
})

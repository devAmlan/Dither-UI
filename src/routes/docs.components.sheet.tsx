import { createFileRoute } from '@tanstack/react-router'
import { SheetPage } from '@/pages/components/sheet'

export const Route = createFileRoute('/docs/components/sheet')({ component: SheetPage })

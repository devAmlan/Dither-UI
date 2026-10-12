import { createFileRoute } from '@tanstack/react-router'
import { SheetPage } from '@/pages/archieve/sheet'

export const Route = createFileRoute('/archieve/sheet')({ component: SheetPage })

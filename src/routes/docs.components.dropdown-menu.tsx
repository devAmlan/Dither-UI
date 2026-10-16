import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { DropdownMenuPage } from '@/pages/components/ditherui/dropdown-menu'

export const Route = createFileRoute('/docs/components/dropdown-menu')({ head: () => buildComponentHead('dropdown-menu'), component: DropdownMenuPage })

import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { DialogPage } from '@/pages/components/ditherui/dialog'

export const Route = createFileRoute('/docs/components/dialog')({ head: () => buildComponentHead('dialog'), component: DialogPage })

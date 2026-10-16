import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { ToastPage } from '@/pages/components/ditherui/toast'

export const Route = createFileRoute('/docs/components/toast')({ head: () => buildComponentHead('toast'), component: ToastPage })

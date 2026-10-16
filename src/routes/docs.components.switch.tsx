import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { SwitchPage } from '@/pages/components/ditherui/switch'

export const Route = createFileRoute('/docs/components/switch')({ head: () => buildComponentHead('switch'), component: SwitchPage })

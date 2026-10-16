import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { TabsPage } from '@/pages/components/ditherui/tabs'

export const Route = createFileRoute('/docs/components/tabs')({ head: () => buildComponentHead('tabs'), component: TabsPage })

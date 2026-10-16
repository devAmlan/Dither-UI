import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { CheckboxPage } from '@/pages/components/ditherui/checkbox'

export const Route = createFileRoute('/docs/components/checkbox')({ head: () => buildComponentHead('checkbox'), component: CheckboxPage })

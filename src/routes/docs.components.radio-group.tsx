import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { RadioGroupPage } from '@/pages/components/ditherui/radio-group'

export const Route = createFileRoute('/docs/components/radio-group')({ head: () => buildComponentHead('radio-group'), component: RadioGroupPage })

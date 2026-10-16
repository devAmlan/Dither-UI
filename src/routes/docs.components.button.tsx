import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { ButtonPage } from '@/pages/components/ditherui/button'

export const Route = createFileRoute('/docs/components/button')({ head: () => buildComponentHead('button'), component: ButtonPage })

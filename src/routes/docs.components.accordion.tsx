import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { AccordionPage } from '@/pages/components/ditherui/accordion'

export const Route = createFileRoute('/docs/components/accordion')({ head: () => buildComponentHead('accordion'), component: AccordionPage })

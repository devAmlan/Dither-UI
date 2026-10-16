import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { TextareaPage } from '@/pages/components/ditherui/textarea'

export const Route = createFileRoute('/docs/components/textarea')({ head: () => buildComponentHead('textarea'), component: TextareaPage })

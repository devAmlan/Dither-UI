import { createFileRoute } from '@tanstack/react-router'
import { TextareaPage } from '@/pages/components/ditherui/textarea'

export const Route = createFileRoute('/docs/components/textarea')({ component: TextareaPage })

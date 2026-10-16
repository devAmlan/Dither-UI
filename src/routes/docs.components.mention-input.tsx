import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { MentionInputPage } from '@/pages/components/ditherui/mention-input'

export const Route = createFileRoute('/docs/components/mention-input')({ head: () => buildComponentHead('mention-input'), component: MentionInputPage })

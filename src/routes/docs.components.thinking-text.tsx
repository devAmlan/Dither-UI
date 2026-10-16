import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { ThinkingTextPage } from '@/pages/components/ditherui/thinking-text'

export const Route = createFileRoute('/docs/components/thinking-text')({ head: () => buildComponentHead('thinking-text'), component: ThinkingTextPage })

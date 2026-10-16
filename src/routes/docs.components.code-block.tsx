import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { CodeBlockPage } from '@/pages/components/ditherui/code-block'

export const Route = createFileRoute('/docs/components/code-block')({ head: () => buildComponentHead('code-block'), component: CodeBlockPage })

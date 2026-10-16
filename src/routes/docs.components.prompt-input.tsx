import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { PromptInputPage } from '@/pages/components/ditherui/prompt-input'

export const Route = createFileRoute('/docs/components/prompt-input')({ head: () => buildComponentHead('prompt-input'), component: PromptInputPage })

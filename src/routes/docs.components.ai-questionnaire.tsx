import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { AIQuestionnairePage } from '@/pages/components/ditherui/ai-questionnaire'

export const Route = createFileRoute('/docs/components/ai-questionnaire')({ head: () => buildComponentHead('ai-questionnaire'), component: AIQuestionnairePage })

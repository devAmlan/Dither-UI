import { createFileRoute } from '@tanstack/react-router'
import { AIQuestionnairePage } from '@/pages/components/ditherui/ai-questionnaire'

export const Route = createFileRoute('/docs/components/ai-questionnaire')({ component: AIQuestionnairePage })

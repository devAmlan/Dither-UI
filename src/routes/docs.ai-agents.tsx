import { createFileRoute } from '@tanstack/react-router'
import { AiAgentsPage } from '@/pages/docs-ai-agents'

export const Route = createFileRoute('/docs/ai-agents')({ component: AiAgentsPage })

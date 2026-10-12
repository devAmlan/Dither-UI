import { createFileRoute } from '@tanstack/react-router'
import { AgentThinkingPage } from '@/pages/components/ditherui/agent-thinking'

export const Route = createFileRoute('/docs/components/agent-thinking')({ component: AgentThinkingPage })

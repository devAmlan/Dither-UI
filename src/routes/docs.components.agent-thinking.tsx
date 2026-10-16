import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { AgentThinkingPage } from '@/pages/components/ditherui/agent-thinking'

export const Route = createFileRoute('/docs/components/agent-thinking')({ head: () => buildComponentHead('agent-thinking'), component: AgentThinkingPage })

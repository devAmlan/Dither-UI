import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { AgentRunPage } from '@/pages/components/ditherui/agent-run'

export const Route = createFileRoute('/docs/components/agent-run')({ head: () => buildComponentHead('agent-run'), component: AgentRunPage })

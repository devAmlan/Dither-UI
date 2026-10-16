import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { AgentFlowPage } from '@/pages/components/ditherui/agent-flow'

export const Route = createFileRoute('/docs/components/agent-flow')({ head: () => buildComponentHead('agent-flow'), component: AgentFlowPage })

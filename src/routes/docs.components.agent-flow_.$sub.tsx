import { createFileRoute } from '@tanstack/react-router'
import { AgentFlowPage } from '@/pages/components/ditherui/agent-flow'

export const Route = createFileRoute('/docs/components/agent-flow_/$sub')({
  component: AgentFlowPage,
})

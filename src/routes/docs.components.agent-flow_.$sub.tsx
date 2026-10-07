import { createFileRoute } from '@tanstack/react-router'
import { AgentFlowPage } from '@/pages/components/agent-flow'

export const Route = createFileRoute('/docs/components/agent-flow_/$sub')({
  component: AgentFlowPage,
})

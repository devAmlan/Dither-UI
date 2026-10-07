import { createFileRoute } from '@tanstack/react-router'
import { AgentRunPage } from '@/pages/components/agent-run'

export const Route = createFileRoute('/docs/components/agent-run_/$sub')({
  component: AgentRunPage,
})

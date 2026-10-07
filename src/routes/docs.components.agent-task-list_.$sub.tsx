import { createFileRoute } from '@tanstack/react-router'
import { AgentTaskListPage } from '@/pages/components/agent-task-list'

export const Route = createFileRoute('/docs/components/agent-task-list_/$sub')({
  component: AgentTaskListPage,
})

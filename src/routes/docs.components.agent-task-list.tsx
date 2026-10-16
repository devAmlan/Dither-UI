import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { AgentTaskListPage } from '@/pages/components/ditherui/agent-task-list'

export const Route = createFileRoute('/docs/components/agent-task-list')({ head: () => buildComponentHead('agent-task-list'), component: AgentTaskListPage })

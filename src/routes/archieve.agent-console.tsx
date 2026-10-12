import { createFileRoute } from '@tanstack/react-router'
import { AgentConsolePage } from '@/pages/archieve/agent-console'

export const Route = createFileRoute('/archieve/agent-console')({ component: AgentConsolePage })

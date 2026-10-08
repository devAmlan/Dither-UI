import { createFileRoute } from '@tanstack/react-router'
import { AgentInlineDiffPage } from '@/pages/components/ditherui/agent-inline-diff'

export const Route = createFileRoute('/docs/components/agent-inline-diff')({ component: AgentInlineDiffPage })

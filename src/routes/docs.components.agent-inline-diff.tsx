import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { AgentInlineDiffPage } from '@/pages/components/ditherui/agent-inline-diff'

export const Route = createFileRoute('/docs/components/agent-inline-diff')({ head: () => buildComponentHead('agent-inline-diff'), component: AgentInlineDiffPage })

import { createFileRoute } from '@tanstack/react-router'
import { CodeBlockPage } from '@/pages/components/code-block'

export const Route = createFileRoute('/docs/components/code-block')({ component: CodeBlockPage })

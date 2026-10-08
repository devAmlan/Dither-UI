import { createFileRoute } from '@tanstack/react-router'
import { ToolsIndexPage } from '@/pages/tools'

export const Route = createFileRoute('/tools/')({ component: ToolsIndexPage })

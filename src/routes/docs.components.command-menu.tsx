import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { CommandMenuPage } from '@/pages/components/ditherui/command-menu'

export const Route = createFileRoute('/docs/components/command-menu')({ head: () => buildComponentHead('command-menu'), component: CommandMenuPage })

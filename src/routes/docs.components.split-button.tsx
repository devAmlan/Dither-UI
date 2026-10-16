import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { SplitButtonPage } from '@/pages/components/ditherui/split-button'

export const Route = createFileRoute('/docs/components/split-button')({ head: () => buildComponentHead('split-button'), component: SplitButtonPage })

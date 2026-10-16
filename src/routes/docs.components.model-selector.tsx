import { createFileRoute } from '@tanstack/react-router'
import { buildComponentHead } from '@/lib/component-seo'
import { ModelSelectorPage } from '@/pages/components/ditherui/model-selector'

export const Route = createFileRoute('/docs/components/model-selector')({ head: () => buildComponentHead('model-selector'), component: ModelSelectorPage })

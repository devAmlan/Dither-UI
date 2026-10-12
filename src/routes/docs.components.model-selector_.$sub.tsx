import { createFileRoute } from '@tanstack/react-router'
import { ModelSelectorPage } from '@/pages/components/ditherui/model-selector'

export const Route = createFileRoute('/docs/components/model-selector_/$sub')({
  component: ModelSelectorPage,
})

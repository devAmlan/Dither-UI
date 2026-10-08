import { createFileRoute } from '@tanstack/react-router'
import { PromptInputPage } from '@/pages/components/ditherui/prompt-input'

export const Route = createFileRoute('/docs/components/prompt-input_/$sub')({
  component: PromptInputPage,
})

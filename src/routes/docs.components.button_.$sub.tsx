import { createFileRoute } from '@tanstack/react-router'
import { ButtonPage } from '@/pages/components/button'

export const Route = createFileRoute('/docs/components/button_/$sub')({
  component: ButtonPage,
})

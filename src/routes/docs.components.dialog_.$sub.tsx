import { createFileRoute } from '@tanstack/react-router'
import { DialogPage } from '@/pages/components/dialog'

export const Route = createFileRoute('/docs/components/dialog_/$sub')({
  component: DialogPage,
})

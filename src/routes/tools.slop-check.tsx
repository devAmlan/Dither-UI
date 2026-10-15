import { buildPageHead } from '@/lib/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { SlopCheckPage } from '@/pages/tools/slop-check'

export const Route = createFileRoute('/tools/slop-check')({
  head: () => buildPageHead('/tools/slop-check', 'AI Slop Checker', 'Paste any website address and get a 0-100 AI slop score, the tells behind it and the components that fix each one. Free, no sign-up.'),
  component: SlopCheckPage,
})

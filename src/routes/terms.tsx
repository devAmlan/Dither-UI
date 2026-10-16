import { createFileRoute } from '@tanstack/react-router'
import { buildPageHead } from '@/lib/page-head'

import { LegalPage } from '@/pages/legal'
import { TermsSections } from '@/lib/legal'

export const Route = createFileRoute('/terms')({
  head: () => buildPageHead('/terms', 'Terms of Service', 'The terms for using DitherUI, its components and licences.'),
  component: () => <LegalPage title="Terms of Service" intro="The rules for using DitherUI and its components." sections={TermsSections} />,
})

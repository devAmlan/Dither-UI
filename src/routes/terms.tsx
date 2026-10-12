import { createFileRoute } from '@tanstack/react-router'

import { LegalPage } from '@/pages/legal'
import { TermsSections } from '@/lib/legal'

export const Route = createFileRoute('/terms')({
  head: () => ({ meta: [{ title: 'Terms of Service | DitherUI' }] }),
  component: () => <LegalPage title="Terms of Service" intro="The rules for using DitherUI and its components." sections={TermsSections} />,
})

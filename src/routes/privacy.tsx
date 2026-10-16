import { createFileRoute } from '@tanstack/react-router'
import { buildPageHead } from '@/lib/page-head'

import { LegalPage } from '@/pages/legal'
import { PrivacySections } from '@/lib/legal'

export const Route = createFileRoute('/privacy')({
  head: () => buildPageHead('/privacy', 'Privacy Policy', 'What DitherUI collects, why, and who handles it.'),
  component: () => <LegalPage title="Privacy Policy" intro="What we collect, why, and who handles it." sections={PrivacySections} />,
})

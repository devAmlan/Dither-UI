import { createFileRoute } from '@tanstack/react-router'

import { LegalPage } from '@/pages/legal'
import { PrivacySections } from '@/lib/legal'

export const Route = createFileRoute('/privacy')({
  head: () => ({ meta: [{ title: 'Privacy Policy | DitherUI' }] }),
  component: () => <LegalPage title="Privacy Policy" intro="What we collect, why, and who handles it." sections={PrivacySections} />,
})

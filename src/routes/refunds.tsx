import { createFileRoute } from '@tanstack/react-router'

import { LegalPage } from '@/pages/legal'
import { RefundSections } from '@/lib/legal'

export const Route = createFileRoute('/refunds')({
  head: () => ({ meta: [{ title: 'Refund Policy | DitherUI' }] }),
  component: () => <LegalPage title="Refund Policy" intro="What happens if DitherUI isn't right for you." sections={RefundSections} />,
})

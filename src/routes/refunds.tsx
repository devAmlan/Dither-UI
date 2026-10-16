import { createFileRoute } from '@tanstack/react-router'
import { buildPageHead } from '@/lib/page-head'

import { LegalPage } from '@/pages/legal'
import { RefundSections } from '@/lib/legal'

export const Route = createFileRoute('/refunds')({
  head: () => buildPageHead('/refunds', 'Refund Policy', 'How refunds work for DitherUI purchases.'),
  component: () => <LegalPage title="Refund Policy" intro="What happens if DitherUI isn't right for you." sections={RefundSections} />,
})

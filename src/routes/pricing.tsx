import { buildPageHead } from '@/lib/page-head'
import { createFileRoute } from '@tanstack/react-router'
import { PricingPage } from '@/pages/pricing'

export const Route = createFileRoute('/pricing')({
  head: () => buildPageHead('/pricing', 'Pricing: one-time All-Access for animated React UI', 'One payment, lifetime access to every animated React component, block and AI-agent piece, including all future releases. Free components included.'),
  component: PricingPage,
})

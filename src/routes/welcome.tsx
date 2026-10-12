import { createFileRoute, redirect } from '@tanstack/react-router'

import { WelcomePath } from '@/lib/dodo-checkout'
import { WelcomePage } from '@/pages/welcome'

export const Route = createFileRoute('/welcome')({
  beforeLoad: ({ context }) => {
    if (!context.user) throw redirect({ to: '/login', search: { redirect: WelcomePath } })
  },
  component: WelcomePage,
})

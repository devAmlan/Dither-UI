import { createFileRoute, redirect } from '@tanstack/react-router'

import { SignupRoute } from '@/pages/auth'
import { getLoginOptions } from '@/server/session'

export const Route = createFileRoute('/signup')({
  beforeLoad: ({ context }) => {
    if (context.user) throw redirect({ to: '/' })
  },
  loader: () => getLoginOptions(),
  component: SignupRoute,
})

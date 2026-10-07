import { createFileRoute, redirect } from '@tanstack/react-router'

import { LoginRoute } from '@/pages/login'
import { getLoginOptions } from '@/server/session'

export const Route = createFileRoute('/login')({
  beforeLoad: ({ context }) => {
    if (context.user) throw redirect({ to: '/' })
  },
  loader: () => getLoginOptions(),
  component: LoginRoute,
})

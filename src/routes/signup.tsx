import { createFileRoute, redirect } from '@tanstack/react-router'

import { SignupRoute } from '@/pages/auth'
import { parseAuthSearch } from '@/lib/auth-redirect'
import { getLoginOptions } from '@/server/session'

export const Route = createFileRoute('/signup')({
  validateSearch: parseAuthSearch,
  beforeLoad: ({ context, search }) => {
    if (context.user) throw redirect({ to: search.redirect ?? '/' })
  },
  loader: () => getLoginOptions(),
  component: SignupRoute,
})

import * as React from 'react'
import { useNavigate } from '@tanstack/react-router'

import { openCheckout } from './dodo-checkout'
import { useCurrentUser } from './use-current-user'

const PricingPath = '/pricing'

/** Buy-button handler: signed-in visitors go to Dodo checkout; everyone else signs in first and lands back on pricing. */
export function useCheckout() {
  const user = useCurrentUser()
  const navigate = useNavigate()
  return React.useCallback(() => {
    if (user) openCheckout({ id: user.id, email: user.email })
    else void navigate({ to: '/login', search: { redirect: PricingPath } })
  }, [user, navigate])
}

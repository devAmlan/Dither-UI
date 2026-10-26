import * as React from 'react'

import { openCheckout } from './dodo-checkout'
import { AnalyticsEvent, trackEvent } from './posthog'
import { useCurrentUser } from './use-current-user'

/** Buy-button handler: straight to Dodo checkout for everyone. A signed-in buyer's account is tagged on; a guest gets an account from the payment webhook. */
export function useCheckout() {
  const user = useCurrentUser()
  return React.useCallback(() => {
    trackEvent(AnalyticsEvent.CheckoutStarted, { signed_in: Boolean(user) })
    openCheckout(user ? { id: user.id, email: user.email } : undefined)
  }, [user])
}

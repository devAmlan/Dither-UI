import * as React from 'react'
import { useRouter } from '@tanstack/react-router'

import { authClient } from '@/lib/auth-client'
import { AnalyticsEvent, resetAnalyticsIdentity, trackEvent } from '@/lib/posthog'

/** Ends the session and refreshes route data. Stable identity: LogoutDialog restarts its timer if onSignOut changes mid-animation. */
export function useSignOut() {
  const router = useRouter()
  return React.useCallback(async () => {
    await authClient.signOut()
    trackEvent(AnalyticsEvent.SignedOut)
    resetAnalyticsIdentity()
    await router.invalidate()
  }, [router])
}

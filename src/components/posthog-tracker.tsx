import * as React from 'react'
import { useRouterState } from '@tanstack/react-router'

import { startAnalytics, trackPageview } from '@/lib/posthog'
// AUTH DISABLED: import { identifyUser } from '@/lib/posthog'
// AUTH DISABLED: import { useCurrentUser } from '@/lib/use-current-user'

/** Renders nothing. Starts PostHog, sends a pageview per client-side navigation. */
export function PostHogTracker() {
  // AUTH DISABLED: const user = useCurrentUser()
  const href = useRouterState({ select: (state) => state.location.href })

  React.useEffect(() => {
    startAnalytics()
  }, [])

  React.useEffect(() => {
    trackPageview()
  }, [href])

  // AUTH DISABLED:
  // const userId = user?.id
  // const email = user?.email
  // React.useEffect(() => {
    // if (userId && email) identifyUser({ id: userId, email })
  // }, [userId, email])

  return null
}


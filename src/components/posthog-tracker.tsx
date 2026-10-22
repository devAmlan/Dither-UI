import * as React from 'react'
import { useRouterState } from '@tanstack/react-router'

import { identifyUser, startAnalytics, trackPageview } from '@/lib/posthog'
import { useCurrentUser } from '@/lib/use-current-user'

/** Renders nothing. Starts PostHog, sends a pageview per client-side navigation, and identifies the signed-in user. */
export function PostHogTracker() {
  const user = useCurrentUser()
  const href = useRouterState({ select: (state) => state.location.href })

  React.useEffect(() => {
    startAnalytics()
  }, [])

  React.useEffect(() => {
    trackPageview()
  }, [href])

  const userId = user?.id
  const email = user?.email
  const plan = user?.plan
  React.useEffect(() => {
    if (userId && email) identifyUser({ id: userId, email, plan })
  }, [userId, email, plan])

  return null
}


// AUTH DISABLED: sign-in is switched off. To restore it, search the repo for "AUTH DISABLED" and uncomment each place.
//
// import * as React from 'react'
// import { useRouter } from '@tanstack/react-router'
//
// import { authClient } from '@/lib/auth-client'
// import { AnalyticsEvent, resetAnalyticsIdentity, trackEvent } from '@/lib/posthog'
//
// /** Ends the session and refreshes route data. Stable identity: LogoutDialog restarts its timer if onSignOut changes mid-animation. */
// export function useSignOut() {
//   const router = useRouter()
//   return React.useCallback(async () => {
//     await authClient.signOut()
//     trackEvent(AnalyticsEvent.SignedOut)
//     resetAnalyticsIdentity()
//     await router.invalidate()
//   }, [router])
// }

import { useRouteContext } from '@tanstack/react-router'

/** The signed-in user the root route loaded for this request, or null. */
export function useCurrentUser() {
  return useRouteContext({ from: '__root__', select: (context) => context.user })
}

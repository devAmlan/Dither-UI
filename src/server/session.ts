import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

import { getAuth, getEnabledProviders } from './auth'
import { getPlan } from './plan'

/** The signed-in user for this request, or null. Safe to expose: only id, name, email, image and plan. */
export const getSessionUser = createServerFn({ method: 'GET' }).handler(async () => {
  const session = await getAuth().api.getSession({ headers: getRequestHeaders() })
  if (!session) return null
  const { id, name, email, image } = session.user
  return { id, name, email, image: image ?? null, plan: await getPlan(id) }
})

export const getLoginOptions = createServerFn({ method: 'GET' }).handler(async () => getEnabledProviders())

/** The signed-in user's current plan, or null when signed out. The welcome page polls this while the Dodo webhook lands. */
export const getMyPlan = createServerFn({ method: 'GET' }).handler(async () => {
  const session = await getAuth().api.getSession({ headers: getRequestHeaders() })
  return session ? getPlan(session.user.id) : null
})

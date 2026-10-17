import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

import { getAuth, getEnabledProviders } from './auth'
import { getDb } from './db'
import { getPlan } from './plan'
import { purchase } from './schema'
import { PaidStatus } from '../lib/plan-id'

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

/** Dev only: stands in for the Dodo webhook, which can't reach localhost, by recording a purchase for the signed-in user. Refuses outside `vite dev`. */
export const simulatePayment = createServerFn({ method: 'POST' }).handler(async () => {
  if (!import.meta.env.DEV) throw new Error('Only available in dev')
  const session = await getAuth().api.getSession({ headers: getRequestHeaders() })
  if (!session) throw new Error('Sign in first')
  const productId: string | undefined = import.meta.env.VITE_DODO_PRODUCT_ID
  if (!productId) throw new Error('VITE_DODO_PRODUCT_ID is not set')
  await getDb()
    .insert(purchase)
    .values({ id: crypto.randomUUID(), userId: session.user.id, dodoPaymentId: `pay_dev_${crypto.randomUUID()}`, productId, status: PaidStatus, createdAt: new Date() })
})

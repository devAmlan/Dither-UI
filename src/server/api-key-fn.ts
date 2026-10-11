import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

import { PlanId } from '../lib/plan-id'
import { KEY_BYTES, buildKey, hashKey } from './api-key'
import { getAuth } from './auth'
import { getDb } from './db'
import { getPlan } from './plan'
import { apiKey } from './schema'

/** Creates (or replaces) the signed-in All-Access user's key. The plain key is returned once and never stored. */
export const createApiKey = createServerFn({ method: 'POST' }).handler(async () => {
  const session = await getAuth().api.getSession({ headers: getRequestHeaders() })
  if (!session) throw new Error('Sign in first.')
  if ((await getPlan(session.user.id)) !== PlanId.AllAccess) throw new Error('API keys are part of All-Access.')
  const key = buildKey(crypto.getRandomValues(new Uint8Array(KEY_BYTES)))
  const keyHash = await hashKey(key)
  await getDb()
    .insert(apiKey)
    .values({ id: crypto.randomUUID(), userId: session.user.id, keyHash, createdAt: new Date() })
    .onConflictDoUpdate({ target: apiKey.userId, set: { keyHash, createdAt: new Date() } })
  return key
})

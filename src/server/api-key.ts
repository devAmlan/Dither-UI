import { eq } from 'drizzle-orm'

import { PlanId } from '../lib/plan-id'
import { getDb } from './db'
import { getPlan } from './plan'
import { apiKey } from './schema'

const KEY_PREFIX = 'dui_'
export const KEY_BYTES = 24

const toHex = (bytes: Uint8Array) => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('')

export async function hashKey(key: string) {
  return toHex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key))))
}

/** Pure: a key from the given random bytes, so callers supply the randomness. */
export const buildKey = (bytes: Uint8Array) => `${KEY_PREFIX}${toHex(bytes)}`

export function readBearer(request: Request) {
  const [scheme, token] = (request.headers.get('authorization') ?? '').split(' ')
  return scheme?.toLowerCase() === 'bearer' && token ? token : null
}

/** True when the request carries a valid API key whose owner has paid for All-Access. */
export async function hasAllAccess(request: Request) {
  const token = readBearer(request)
  if (!token) return false
  const [row] = await getDb().select({ userId: apiKey.userId }).from(apiKey).where(eq(apiKey.keyHash, await hashKey(token))).limit(1)
  return row ? (await getPlan(row.userId)) === PlanId.AllAccess : false
}

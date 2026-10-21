import { and, eq, gt } from 'drizzle-orm'

import { PlanId } from '../lib/plan-id'
import { getDb } from './db'
import { getPlan } from './plan'
import { ApiKeyPrefix, isApiKeyToken } from './oauth-metadata'
import { apiKey, session } from './schema'

export const KEY_BYTES = 24

const toHex = (bytes: Uint8Array) => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('')

export async function hashKey(key: string) {
  return toHex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key))))
}

/** Pure: a key from the given random bytes, so callers supply the randomness. */
export const buildKey = (bytes: Uint8Array) => `${ApiKeyPrefix}${toHex(bytes)}`

export function readBearer(request: Request) {
  const [scheme, token] = (request.headers.get('authorization') ?? '').split(' ')
  return scheme?.toLowerCase() === 'bearer' && token ? token : null
}

/** The user a Bearer token belongs to: an API key (`dui_…`) or the session token an agent got from the device flow. Null when unknown or expired. */
async function resolveBearerUser(token: string, now: Date) {
  const db = getDb()
  if (isApiKeyToken(token)) {
    const [row] = await db.select({ userId: apiKey.userId }).from(apiKey).where(eq(apiKey.keyHash, await hashKey(token))).limit(1)
    return row?.userId ?? null
  }
  const [row] = await db.select({ userId: session.userId }).from(session).where(and(eq(session.token, token), gt(session.expiresAt, now))).limit(1)
  return row?.userId ?? null
}

/** True when the request carries a valid API key or agent session token whose owner has paid for All-Access. */
export async function hasAllAccess(request: Request) {
  const token = readBearer(request)
  if (!token) return false
  const userId = await resolveBearerUser(token, new Date())
  return userId ? (await getPlan(userId)) === PlanId.AllAccess : false
}

import { drizzle } from 'drizzle-orm/d1'
import { env } from 'cloudflare:workers'

import * as schema from './schema'

/** Drizzle over the D1 binding; build it per call because bindings only exist inside a request. */
export function getDb() {
  return drizzle(env.DB, { schema })
}

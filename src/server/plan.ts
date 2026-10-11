import { and, eq } from 'drizzle-orm'

import { PaidStatus, PlanId } from '../lib/plan-id'
import { getDb } from './db'
import { purchase } from './schema'

/** All-Access once the user has a paid purchase, Free otherwise. */
export async function getPlan(userId: string): Promise<PlanId> {
  const paid = await getDb().select({ id: purchase.id }).from(purchase).where(and(eq(purchase.userId, userId), eq(purchase.status, PaidStatus))).limit(1)
  return paid.length > 0 ? PlanId.AllAccess : PlanId.Free
}

import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

import { PreLaunch } from '../lib/launch-flags'
import { PlanId } from '../lib/plan-id'
import { getAuth } from './auth'
import { getPlan } from './plan'
import { loadPremiumItem } from './premium-registry'

const NamePattern = /^[a-z0-9][a-z0-9-]*$/

const isSourceFile = (value: unknown): value is { content: string } =>
  typeof value === 'object' && value !== null && 'content' in value && typeof value.content === 'string'

/** The main source file of a premium docs section, for the signed-in All-Access user; null for everyone else. */
export const getPremiumSource = createServerFn({ method: 'GET' })
  .inputValidator((name: string) => name)
  .handler(async ({ data: name }) => {
    // PRE-LAUNCH: no premium source is served. See LAUNCH-LOG.md.
    if (PreLaunch) return null
    const session = await getAuth().api.getSession({ headers: getRequestHeaders() })
    if (!session || (await getPlan(session.user.id)) !== PlanId.AllAccess || !NamePattern.test(name)) return null
    const text = await loadPremiumItem(`${name}.json`)
    if (!text) return null
    const parsed: unknown = JSON.parse(text)
    // The main file is always first in an item's `files`.
    const first: unknown = typeof parsed === 'object' && parsed !== null && 'files' in parsed && Array.isArray(parsed.files) ? parsed.files[0] : undefined
    return isSourceFile(first) ? first.content : null
  })

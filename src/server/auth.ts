import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { deviceAuthorization, magicLink } from 'better-auth/plugins'
import { tanstackStartCookies } from 'better-auth/tanstack-start'
import { env } from 'cloudflare:workers'

import { getDb } from './db'
import { sendMagicLinkEmail } from './email'
import { DeviceCodeLifetimeSeconds, DevicePollSeconds, isValidClientId, OAuthPath } from './oauth-metadata'
import * as schema from './schema'

/** Which social providers have credentials set; the login page only offers these. */
export function getEnabledProviders() {
  return {
    github: Boolean(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET),
    google: Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
    email: Boolean(env.RESEND_API_KEY && env.EMAIL_FROM),
  }
}

/** Every origin the app may be served from: `BETTER_AUTH_URL` plus the comma-separated `AUTH_EXTRA_ORIGINS` (e.g. other dev ports). */
function getOrigins() {
  const extra = (env.AUTH_EXTRA_ORIGINS ?? '').split(',').map((u) => u.trim()).filter(Boolean)
  return [env.BETTER_AUTH_URL, ...extra]
}

/** One origin keeps Better Auth's plain `baseURL`; several switch it to per-request host matching, with `BETTER_AUTH_URL` as the fallback. Better Auth also reads `BETTER_AUTH_URL` itself, so that variable must stay a single URL. */
function getBaseURL(origins: string[]) {
  if (origins.length < 2) return origins[0]
  return { allowedHosts: origins.map((o) => new URL(o).host), fallback: origins[0] }
}

/** Built per request: D1 and the secrets are only reachable from inside one. */
export function getAuth() {
  const origins = getOrigins()
  return betterAuth({
    baseURL: getBaseURL(origins),
    trustedOrigins: origins,
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(getDb(), { provider: 'sqlite', schema }),
    socialProviders: {
      ...(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET
        ? { github: { clientId: env.GITHUB_CLIENT_ID, clientSecret: env.GITHUB_CLIENT_SECRET } }
        : {}),
      ...(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
        ? { google: { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET } }
        : {}),
    },
    plugins: [
      magicLink({ sendMagicLink: async ({ email, url }) => sendMagicLinkEmail(email, url) }),
      // RFC 8628: a coding agent asks for a code, shows the user /device, and polls for a session token once they approve.
      deviceAuthorization({
        verificationUri: OAuthPath.DeviceVerify,
        expiresIn: `${DeviceCodeLifetimeSeconds}s`,
        interval: `${DevicePollSeconds}s`,
        validateClient: isValidClientId,
      }),
      tanstackStartCookies(),
    ],
  })
}

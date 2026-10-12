import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { magicLink } from 'better-auth/plugins'
import { tanstackStartCookies } from 'better-auth/tanstack-start'
import { env } from 'cloudflare:workers'

import { getDb } from './db'
import { sendMagicLinkEmail } from './email'
import * as schema from './schema'

/** Which social providers have credentials set; the login page only offers these. */
export function getEnabledProviders() {
  return {
    github: Boolean(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET),
    google: Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
    email: Boolean(env.RESEND_API_KEY && env.EMAIL_FROM),
  }
}

/** `BETTER_AUTH_URL` may list several origins, comma-separated (e.g. dev ports 5173,5174,5175); the first is the fallback and each host is allowed. */
function getBaseURL(urls: string) {
  const origins = urls.split(',').map((u) => u.trim()).filter(Boolean)
  if (origins.length < 2) return origins[0]
  return { allowedHosts: origins.map((o) => new URL(o).host), fallback: origins[0] }
}

/** Built per request: D1 and the secrets are only reachable from inside one. */
export function getAuth() {
  return betterAuth({
    baseURL: getBaseURL(env.BETTER_AUTH_URL),
    trustedOrigins: env.BETTER_AUTH_URL.split(',').map((u) => u.trim()),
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
      tanstackStartCookies(),
    ],
  })
}

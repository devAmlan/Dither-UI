import posthog from "posthog-js"

/** Every event name sent to PostHog, so call sites never restate a string. */
export const AnalyticsEvent = {
  CheckoutStarted: "checkout_started",
  SignInStarted: "sign_in_started",
  MagicLinkSent: "magic_link_sent",
  CodeCopied: "code_copied",
  SignedOut: "signed_out",
} as const
export type AnalyticsEvent = (typeof AnalyticsEvent)[keyof typeof AnalyticsEvent]

export type AnalyticsProperties = Record<string, string | number | boolean | null>

const DefaultHost = "https://us.i.posthog.com"

const POSTHOG_KEY: string | undefined = import.meta.env.VITE_POSTHOG_KEY
const POSTHOG_HOST: string = import.meta.env.VITE_POSTHOG_HOST || DefaultHost

let started = false

/** Starts PostHog once, in the browser, and only when a project key is set (so local dev stays quiet unless you opt in). Pageviews are sent by PostHogTracker, since the router navigates without reloading. */
export function startAnalytics() {
  if (started || !POSTHOG_KEY || typeof window === "undefined") return
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    capture_pageview: false,
    capture_pageleave: true,
    person_profiles: "identified_only",
  })
  started = true
}

/** Sends a custom event. A no-op until startAnalytics has run, so callers need no guards. */
export function trackEvent(event: AnalyticsEvent, properties?: AnalyticsProperties) {
  if (!started) return
  posthog.capture(event, properties)
}

export function trackPageview() {
  if (!started) return
  posthog.capture("$pageview")
}

/** Ties this browser's events to a signed-in account. */
export function identifyUser(user: { id: string; email: string; plan?: string | null }) {
  if (!started) return
  posthog.identify(user.id, { email: user.email, plan: user.plan ?? null })
}

/** Starts a fresh anonymous identity, so the next visitor on a shared browser isn't merged with the last. */
export function resetAnalyticsIdentity() {
  if (!started) return
  posthog.reset()
}

const BeaconSrc = "https://static.cloudflareinsights.com/beacon.min.js"

/** Pure: the Cloudflare Web Analytics script tag, or none when there is no token (local dev, or not configured yet). */
export function buildAnalyticsScripts(token: string | undefined, isProduction: boolean) {
  if (!token || !isProduction) return []
  return [{ src: BeaconSrc, defer: true, "data-cf-beacon": JSON.stringify({ token }) }]
}

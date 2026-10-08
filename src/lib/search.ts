export type SearchItem = { id: string; title: string; section: string }

// Sample docs are for Relay, a fictional API monitor.
export const DEFAULT_SEARCH_ITEMS: SearchItem[] = [
  { id: "first-monitor", title: "Create your first monitor", section: "Getting started" },
  { id: "slack", title: "Send alerts to Slack", section: "Alerts" },
  { id: "webhooks", title: "Trigger a webhook on failure", section: "Alerts" },
  { id: "frequency", title: "Change the check frequency", section: "Monitors" },
  { id: "regions", title: "Pick which regions to check from", section: "Monitors" },
  { id: "status-page", title: "Publish a public status page", section: "Status" },
  { id: "api-keys", title: "Create and rotate API keys", section: "API" },
  { id: "roles", title: "Invite teammates and set roles", section: "Team" },
  { id: "invoices", title: "Download invoices", section: "Billing" },
]

const SUGGESTED_COUNT = 4

/** Pure: `text` cut into runs, flagging the runs that match `query` (case-insensitive), so the match can be highlighted. */
export function splitMatch(text: string, query: string) {
  const needle = query.trim().toLowerCase()
  if (!needle) return [{ text, hit: false }]
  const runs: { text: string; hit: boolean }[] = []
  let from = 0
  const lower = text.toLowerCase()
  for (let at = lower.indexOf(needle); at !== -1; at = lower.indexOf(needle, from)) {
    if (at > from) runs.push({ text: text.slice(from, at), hit: false })
    runs.push({ text: text.slice(at, at + needle.length), hit: true })
    from = at + needle.length
  }
  if (from < text.length) runs.push({ text: text.slice(from), hit: false })
  return runs
}

/** Pure: items whose title or section contains the query; the first few suggestions when the query is empty. */
export function filterItems(items: SearchItem[], query: string) {
  const needle = query.trim().toLowerCase()
  if (!needle) return items.slice(0, SUGGESTED_COUNT)
  return items.filter((item) => item.title.toLowerCase().includes(needle) || item.section.toLowerCase().includes(needle))
}

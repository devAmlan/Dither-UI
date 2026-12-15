// MCP DISABLED: coming soon. To restore the server, uncomment mcp/src/* and add the package.json scripts back:
//   "mcp:dev": "wrangler dev -c mcp/wrangler.jsonc"
//   "mcp:deploy": "wrangler deploy -c mcp/wrangler.jsonc"
//
// export type Kind = "component" | "agent" | "block"
//
// export type IndexEntry = { name: string; title: string; description: string; kind: Kind; docs: string }
//
// export type RegistryItem = {
//   name: string
//   title: string
//   description: string
//   dependencies: string[]
//   registryDependencies: string[]
//   files: { path: string; content: string }[]
//   meta: { kind: Kind; docs: string; usage: string; props: { name: string; type: string; default: string }[] }
// }
//
// const NamePattern = /^[a-z0-9][a-z0-9-]*$/
// const CACHE_SECONDS = 300
//
// export function isValidName(name: string) {
//   return NamePattern.test(name)
// }
//
// async function fetchJson(url: string): Promise<unknown> {
//   const response = await fetch(url, { cf: { cacheTtl: CACHE_SECONDS, cacheEverything: true } })
//   if (!response.ok) throw new Error(`Registry request failed: ${response.status} ${url}`)
//   return response.json()
// }
//
// function isRecord(value: unknown): value is Record<string, unknown> {
//   return typeof value === "object" && value !== null
// }
//
// export async function fetchIndex(registryUrl: string): Promise<IndexEntry[]> {
//   const body = await fetchJson(`${registryUrl}/r/index.json`)
//   if (!isRecord(body) || !Array.isArray(body.items)) throw new Error("Registry index has an unexpected shape")
//   return body.items as IndexEntry[]
// }
//
// /** Returns null when the registry has no item with this name. */
// export async function fetchItem(registryUrl: string, name: string): Promise<RegistryItem | null> {
//   if (!isValidName(name)) return null
//   const response = await fetch(`${registryUrl}/r/${name}.json`)
//   if (response.status === 404) return null
//   if (!response.ok) throw new Error(`Registry request failed: ${response.status}`)
//   return (await response.json()) as RegistryItem
// }

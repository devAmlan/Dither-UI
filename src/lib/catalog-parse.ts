export type CatalogItem = { name: string; title: string; description: string; docs: string }

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null

/** Pure: the visible items of a parsed `public/r/index.json` (anything malformed is skipped). */
export function parseCatalog(index: unknown): CatalogItem[] {
  if (!isRecord(index) || !Array.isArray(index.items)) return []
  return index.items.flatMap((entry: unknown) => {
    if (!isRecord(entry)) return []
    const { name, title, description, docs } = entry
    if (typeof name !== "string" || typeof title !== "string" || typeof description !== "string" || typeof docs !== "string") return []
    return [{ name, title, description, docs }]
  })
}

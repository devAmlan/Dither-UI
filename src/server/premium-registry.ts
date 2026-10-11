// Premium registry items live outside public/ so only the Worker can serve them; see scripts/build-registry.ts.
const items = import.meta.glob<string>('../../registry-private/*.json', { query: '?raw', import: 'default' })

/** The item's JSON text for a file name like "agent-flow.json", or undefined when there is no such premium item. */
export const loadPremiumItem = (file: string) => items[`../../registry-private/${file}`]?.()

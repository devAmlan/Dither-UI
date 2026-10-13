import { AllComponentsFree } from "./access-tiers.ts"
import { RegistryNamespace, RegistryPath, SiteUrl } from "./site-links"

/** Env var the shadcn CLI reads for the Bearer key; premium items return 401 without it, free ones ignore it. */
export const ApiKeyEnv = "DITHERUI_API_KEY"

/** The `components.json` entry that makes `shadcn add @ditherui/<name>` resolve. The Bearer header is only for premium items: with it, the CLI errors when the env var is unset. */
export const registryConfig = AllComponentsFree
  ? `{
  "registries": {
    "${RegistryNamespace}": "${SiteUrl}${RegistryPath}/{name}.json"
  }
}`
  : `{
  "registries": {
    "${RegistryNamespace}": {
      "url": "${SiteUrl}${RegistryPath}/{name}.json",
      "headers": { "Authorization": "Bearer \${${ApiKeyEnv}}" }
    }
  }
}`

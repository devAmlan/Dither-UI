import { RegistryNamespace, RegistryPath, SiteUrl } from "./site-links"

/** Env var the shadcn CLI reads for the Bearer key; premium items return 401 without it, free ones ignore it. */
export const ApiKeyEnv = "DITHERUI_API_KEY"

/** The `components.json` entry that makes `shadcn add @ditherui/<name>` resolve. */
export const registryConfig = `{
  "registries": {
    "${RegistryNamespace}": {
      "url": "${SiteUrl}${RegistryPath}/{name}.json",
      "headers": { "Authorization": "Bearer \${${ApiKeyEnv}}" }
    }
  }
}`

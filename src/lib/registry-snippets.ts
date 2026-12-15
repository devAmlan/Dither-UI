import { RegistryNamespace, RegistryPath, SiteUrl } from "./site-links"

/** The `components.json` entry that makes `shadcn add @ditherui/<name>` resolve. */
export const registryConfig = `{
  "registries": {
    "${RegistryNamespace}": "${SiteUrl}${RegistryPath}/{name}.json"
  }
}`

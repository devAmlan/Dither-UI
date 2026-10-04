import type { ComponentType } from "react"
import { KeyboardIcon, LockIcon, SearchIcon, type LucideIcon } from "lucide-react"

import { PrivacyPreview, SearchPreview, ShortcutPreview } from "@/components/feature-previews"

export type Feature = {
  id: string
  icon: LucideIcon
  title: string
  description: string
  Preview: ComponentType
}

export const FEATURES: Feature[] = [
  {
    id: "search",
    icon: SearchIcon,
    title: "Find anything instantly",
    description: "Search every text, link and image you've copied. Results narrow as you type.",
    Preview: SearchPreview,
  },
  {
    id: "shortcut",
    icon: KeyboardIcon,
    title: "Paste from history",
    description: "Press one shortcut anywhere on your Mac to pick from your last 90 days of clips.",
    Preview: ShortcutPreview,
  },
  {
    id: "privacy",
    icon: LockIcon,
    title: "Private by default",
    description: "Everything stays on your device. Tell Clipwise which apps to never record.",
    Preview: PrivacyPreview,
  },
]

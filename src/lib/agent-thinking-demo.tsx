import { SiGithub, SiNotion, SiWikipedia, SiX } from "@icons-pack/react-simple-icons"

import type { ThinkingSource, ThinkingStep } from "@/components/ditherui/agent-thinking"

/** Sample run shared by the docs page and the index card. */
export const demoSources: ThinkingSource[] = [
  { id: "notion", label: "Notion – Q3 funnel report", icon: <SiNotion /> },
  { id: "github", label: "GitHub – checkout-service", icon: <SiGithub /> },
  { id: "x", label: "X – @payments_status", icon: <SiX /> },
  { id: "wiki", label: "Wikipedia – Conversion rate", icon: <SiWikipedia /> },
  { id: "logs", label: "Error logs" },
  { id: "releases", label: "Release notes" },
  { id: "analytics", label: "Analytics export" },
]

export const demoSteps: ThinkingStep[] = [
  { id: "read", label: "Reading 7 sources about the drop" },
  { id: "deploys", label: "Matching deploys against traffic" },
  { id: "errors", label: "Checking error rates by region" },
  { id: "draft", label: "Drafting a summary" },
]

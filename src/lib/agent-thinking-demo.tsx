import { SiGithub, SiNotion, SiWikipedia, SiX } from "@icons-pack/react-simple-icons"

import type { ThinkingSource, ThinkingStep } from "@/components/ditherui/agent-thinking"

/** Sample run shared by the docs page and the index card. */
export const demoSources: ThinkingSource[] = [
  { id: "notion", label: "Notion – Offsite plan", icon: <SiNotion /> },
  { id: "x", label: "X – @lisbonguide", icon: <SiX /> },
  { id: "wiki", label: "Wikipedia – Lisbon", icon: <SiWikipedia /> },
  { id: "github", label: "GitHub – offsite-itinerary", icon: <SiGithub /> },
  { id: "s5", label: "Trip notes" },
  { id: "s6", label: "Flight options" },
  { id: "s7", label: "Hotel shortlist" },
]

export const demoSteps: ThinkingStep[] = [
  { id: "read", label: "Reading 7 sources about the trip" },
  { id: "compare", label: "Comparing flights and hotels" },
  { id: "dates", label: "Checking dates against the team calendar" },
  { id: "draft", label: "Drafting the offsite agenda" },
]

// Pages retired from the docs. They live only at /archieve/<slug>, and are left out of docsNav, search and every section index and count.
export const ArchiveKind = { Component: "Component", Agent: "AI Agent", Block: "Block" } as const
export type ArchiveKind = (typeof ArchiveKind)[keyof typeof ArchiveKind]

export type ArchiveItem = { slug: string; title: string; kind: ArchiveKind; description: string }

export const archiveItems: ArchiveItem[] = [
  { slug: "agent-console", title: "Agent Console", kind: ArchiveKind.Agent, description: "A streaming console for an agent's commands, logs and output." },
  { slug: "ask-input", title: "Ask Input", kind: ArchiveKind.Agent, description: "A compact ask bar for quick questions to an assistant." },
  { slug: "popover", title: "Morph Popover", kind: ArchiveKind.Component, description: "A popover whose panel grows out of its trigger." },
  { slug: "breadcrumb", title: "Breadcrumb", kind: ArchiveKind.Component, description: "The shadcn breadcrumb with staggered entrances, hover underlines and a sliding current-page marker." },
  { slug: "sheet", title: "Sheet", kind: ArchiveKind.Component, description: "Slide-in side panels for details and forms." },
  { slug: "sketch-pointer", title: "Sketch Pointer", kind: ArchiveKind.Component, description: "A hand-drawn pointer that follows the cursor." },
  { slug: "hero-section", title: "Hero Section", kind: ArchiveKind.Block, description: "A split landing hero with a smart-alarm card and floating stat chips." },
  { slug: "feature-tabs", title: "Feature Tabs", kind: ArchiveKind.Block, description: "A vertical feature list beside one large live preview that advances on its own." },
  { slug: "list-blocks", title: "List Blocks", kind: ArchiveKind.Block, description: "Lists with animated entrances and quick actions." },
  { slug: "hearth-dashboard", title: "Hearth Life OS Dashboard", kind: ArchiveKind.Block, description: "A minimal Life OS dashboard for goals and daily planning." },
]

export const getArchiveUrl = (slug: string) => `/archieve/${slug}`

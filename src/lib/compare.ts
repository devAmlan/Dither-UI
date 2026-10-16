export const ComparePath = "/compare"

export type CompareRow = { aspect: string; ditherui: string; magicui: string; aceternity: string; reactbits: string }

/** Kept to what each library's own site states; nothing here is a price, a count or a claim about quality. */
export const CompareRows: ReadonlyArray<CompareRow> = [
  { aspect: "How you get the code", ditherui: "Copy-paste, installed with the shadcn CLI", magicui: "Copy-paste, shadcn-style install", aceternity: "Copy-paste, installable with the shadcn CLI", reactbits: "Copy-paste, installable with the shadcn CLI" },
  { aspect: "Built with", ditherui: "React 19, Tailwind v4, Motion, Radix", magicui: "React, Tailwind, Motion", aceternity: "React, Tailwind, Motion", reactbits: "React, with CSS or Tailwind variants; GSAP and three.js for some components" },
  { aspect: "Main focus", ditherui: "Everyday UI (dialogs, tabs, selects, tables) with motion in every state, plus blocks and AI-agent UI", magicui: "Animated components and effects for landing pages", aceternity: "Dramatic visual effects such as aurora backgrounds, sparkles and 3D cards", reactbits: "Creative animated pieces such as text effects and backgrounds" },
  { aspect: "AI chat and agent UI", ditherui: "Prompt input, model selector, reasoning trail, tool-call and agent-run views", magicui: "Not its focus", aceternity: "Not its focus", reactbits: "Not its focus" },
  { aspect: "Ready-made blocks", ditherui: "Dialogs, auth, schedule, dashboards, FAQ and more", magicui: "Templates and sections", aceternity: "Sections and templates", reactbits: "Blocks in its paid tier" },
]

export const CompareChoices = [
  { id: "ditherui", title: "Pick DitherUI if", points: ["You want standard UI (tables, selects, dialogs, tabs) that animates properly out of the box.", "You are building a chat or agent interface and want the pieces ready.", "You already use shadcn/ui and want the same install flow and token-driven theming."] },
  { id: "magicui", title: "Pick Magic UI if", points: ["You mostly need eye-catching effects and sections for a marketing page."] },
  { id: "aceternity", title: "Pick Aceternity UI if", points: ["You want bold, showpiece effects for a hero or landing page."] },
  { id: "reactbits", title: "Pick React Bits if", points: ["You want creative text effects and backgrounds, and need plain CSS variants alongside Tailwind."] },
] as const

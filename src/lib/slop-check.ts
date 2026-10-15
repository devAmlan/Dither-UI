import type { LinkProps } from "@tanstack/react-router"
import { z } from "zod"

/** The recognisable "AI slop" tells the checker looks for. Ids are what the model returns and what maps to a fix. */
export const SlopTell = {
  Gradient: "gradient",
  SameCards: "same-cards",
  StaticStates: "static-states",
  GenericCopy: "generic-copy",
  FakeProof: "fake-proof",
  DefaultLook: "default-look",
} as const
export type SlopTell = (typeof SlopTell)[keyof typeof SlopTell]

export const SlopSeverity = { Low: "low", Medium: "medium", High: "high" } as const
export type SlopSeverity = (typeof SlopSeverity)[keyof typeof SlopSeverity]

const SlopTellIds = Object.values(SlopTell) as [SlopTell, ...SlopTell[]]
const SlopSeverities = Object.values(SlopSeverity) as [SlopSeverity, ...SlopSeverity[]]

/** What the model must return. Bounds are clamped in code, since strict JSON schema mode skips min/max. */
export const SlopVerdictSchema = z.object({
  score: z.number().int(),
  summary: z.string(),
  tells: z.array(
    z.object({
      id: z.enum(SlopTellIds),
      evidence: z.string(),
      severity: z.enum(SlopSeverities),
    }),
  ),
})
export type SlopVerdict = z.infer<typeof SlopVerdictSchema>

export const ScoreRange = { min: 0, max: 100 } as const

export const clampScore = (score: number) => Math.min(ScoreRange.max, Math.max(ScoreRange.min, Math.round(score)))

type SlopFix = { title: string; description: string; label: string; to: LinkProps["to"] }

/** Per tell: the headline shown on the report and the free DitherUI page that fixes it. */
export const SlopFixes: Record<SlopTell, SlopFix> = {
  [SlopTell.Gradient]: {
    title: "Gradient wash",
    description: "An indigo-to-purple gradient doing the work a real visual idea should.",
    label: "Dither Stack",
    to: "/dither-stack",
  },
  [SlopTell.SameCards]: {
    title: "Identical cards",
    description: "The same rounded, shadowed card repeated with no hierarchy.",
    label: "Card Blocks",
    to: "/docs/blocks/card-blocks",
  },
  [SlopTell.StaticStates]: {
    title: "Instant state changes",
    description: "Toggles, tabs and menus that snap instead of moving.",
    label: "Tabs and Switch",
    to: "/docs/components/tabs",
  },
  [SlopTell.GenericCopy]: {
    title: "Generic copy",
    description: "Headlines like \"Supercharge your workflow\" that fit any product.",
    label: "Hero Blocks",
    to: "/docs/blocks/hero-blocks",
  },
  [SlopTell.FakeProof]: {
    title: "Placeholder proof",
    description: "A \"Trusted by\" strip or testimonials that no real customer wrote.",
    label: "Card Blocks",
    to: "/docs/blocks/card-blocks",
  },
  [SlopTell.DefaultLook]: {
    title: "Default look",
    description: "Stock fonts, icons in circles and untouched component defaults.",
    label: "Components",
    to: "/docs/components/button",
  },
}

export const SlopTier = { Clean: "clean", Mixed: "mixed", Sloppy: "sloppy" } as const
export type SlopTier = (typeof SlopTier)[keyof typeof SlopTier]

const TierCutoffs = { mixed: 35, sloppy: 65 } as const

export const getSlopTier = (score: number): SlopTier =>
  score >= TierCutoffs.sloppy ? SlopTier.Sloppy : score >= TierCutoffs.mixed ? SlopTier.Mixed : SlopTier.Clean

export const SlopTierLabels: Record<SlopTier, string> = {
  [SlopTier.Clean]: "Mostly human",
  [SlopTier.Mixed]: "Some slop",
  [SlopTier.Sloppy]: "Peak slop",
}

/** Body of the API response on success. */
export const SlopCheckResponseSchema = SlopVerdictSchema.extend({ host: z.string() })
export type SlopCheckResponse = z.infer<typeof SlopCheckResponseSchema>

export const SlopCheckErrorSchema = z.object({ error: z.string() })

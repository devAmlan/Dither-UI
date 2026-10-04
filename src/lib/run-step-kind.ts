export const RunStepKind = {
  Plan: "plan",
  Search: "search",
  Read: "read",
  Cause: "cause",
} as const
export type RunStepKind = (typeof RunStepKind)[keyof typeof RunStepKind]

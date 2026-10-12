export const PlanId = { Free: "free", AllAccess: "all-access" } as const
export type PlanId = (typeof PlanId)[keyof typeof PlanId]

/** Dodo's payment status for a completed charge; the only `purchase.status` that grants All-Access. */
export const PaidStatus = "succeeded"

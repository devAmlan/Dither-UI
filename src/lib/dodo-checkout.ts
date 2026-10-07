export const DodoMode = { Test: "test", Live: "live" } as const
export type DodoMode = (typeof DodoMode)[keyof typeof DodoMode]

const CHECKOUT_HOSTS: Record<DodoMode, string> = {
  test: "https://test.checkout.dodopayments.com",
  live: "https://checkout.dodopayments.com",
}

export function parseDodoMode(value: string | undefined): DodoMode {
  return value === DodoMode.Live ? DodoMode.Live : DodoMode.Test
}

/** Pure: the hosted Dodo Payments checkout link for a product; the buyer returns to `redirectUrl` afterwards. */
export function buildCheckoutUrl(productId: string, mode: DodoMode, redirectUrl: string) {
  const params = new URLSearchParams({ quantity: "1", redirect_url: redirectUrl })
  return `${CHECKOUT_HOSTS[mode]}/buy/${encodeURIComponent(productId)}?${params.toString()}`
}

const PRODUCT_ID: string | undefined = import.meta.env.VITE_DODO_PRODUCT_ID
const MODE = parseDodoMode(import.meta.env.VITE_DODO_MODE)

/** False until VITE_DODO_PRODUCT_ID is set, so buy buttons can disable themselves. */
export const isCheckoutConfigured = Boolean(PRODUCT_ID)

/** Sends the buyer to the hosted Dodo Payments checkout for the All-Access product, returning them to this site afterwards. */
export function openCheckout() {
  if (!PRODUCT_ID) return
  window.location.assign(buildCheckoutUrl(PRODUCT_ID, MODE, window.location.origin))
}

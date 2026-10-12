export const DodoMode = { Test: "test", Live: "live" } as const
export type DodoMode = (typeof DodoMode)[keyof typeof DodoMode]

const CHECKOUT_HOSTS: Record<DodoMode, string> = {
  test: "https://test.checkout.dodopayments.com",
  live: "https://checkout.dodopayments.com",
}

export function parseDodoMode(value: string | undefined): DodoMode {
  return value === DodoMode.Live ? DodoMode.Live : DodoMode.Test
}

export type CheckoutBuyer = { id: string; email: string }

/** Dodo echoes `metadata_<key>` query params back on the payment, so the webhook can credit the account that paid. */
export const BuyerIdMetadataKey = "userId"

/** Pure: the hosted Dodo Payments checkout link for a product; the buyer returns to `redirectUrl` afterwards. A signed-in buyer's email is pre-filled and their account id tagged on; a guest pays first and gets an account from the webhook. */
export function buildCheckoutUrl(productId: string, mode: DodoMode, redirectUrl: string, buyer?: CheckoutBuyer) {
  const params = new URLSearchParams({ quantity: "1", redirect_url: redirectUrl })
  if (buyer) {
    params.set("email", buyer.email)
    params.set(`metadata_${BuyerIdMetadataKey}`, buyer.id)
  }
  return `${CHECKOUT_HOSTS[mode]}/buy/${encodeURIComponent(productId)}?${params.toString()}`
}

const PRODUCT_ID: string | undefined = import.meta.env.VITE_DODO_PRODUCT_ID
const MODE = parseDodoMode(import.meta.env.VITE_DODO_MODE)

/** False until VITE_DODO_PRODUCT_ID is set, so buy buttons can disable themselves. */
export const isCheckoutConfigured = Boolean(PRODUCT_ID)

export const WelcomePath = "/welcome"

/** Sends the buyer, signed in or not, to the hosted Dodo Payments checkout for the All-Access product, returning them to the welcome page afterwards. */
export function openCheckout(buyer?: CheckoutBuyer) {
  if (!PRODUCT_ID) return
  window.location.assign(buildCheckoutUrl(PRODUCT_ID, MODE, `${window.location.origin}${WelcomePath}`, buyer))
}

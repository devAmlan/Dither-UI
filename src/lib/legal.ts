import { XProfile } from "./site-links"

export const LegalPath = { Terms: "/terms", Privacy: "/privacy", Refunds: "/refunds" } as const

/** Bump when the text of any legal page changes. */
export const LegalUpdated = "October 12, 2026"

/** Days after purchase in which a refund can be requested. Edit here to change the policy and every page that quotes it. */
export const RefundWindowDays = 7

export const LegalContact = { label: `@${XProfile.handle} on X`, url: XProfile.url } as const

export type LegalSection = { heading: string; body: string[] }

export const TermsSections: LegalSection[] = [
  {
    heading: "What DitherUI is",
    body: [
      "DitherUI is a library of React components, blocks and templates. Free items can be copied from the docs. The All-Access plan unlocks the premium items, their source code, and installation through the CLI and MCP server with a personal API key.",
    ],
  },
  {
    heading: "Your license",
    body: [
      "Buying All-Access gives you a non-exclusive, worldwide, perpetual license to use the components, blocks and templates in any number of your own or your clients' projects, commercial or not, and to modify the code.",
      "You may not resell, redistribute or publish the source as a component library, template pack, registry or any product that competes with DitherUI, and you may not share your account or API key.",
    ],
  },
  {
    heading: "Accounts and API keys",
    body: [
      "You sign in with Google, GitHub or an emailed link. You are responsible for activity on your account and for keeping your API key secret. We may revoke keys that are shared or abused.",
    ],
  },
  {
    heading: "Payment",
    body: [
      "All-Access is a one-time payment. Payments are processed by Dodo Payments, which acts as the merchant of record, so Dodo handles card details, taxes and receipts. We never see your card number.",
      "\"Every future component, block and template\" means items we add to the library after your purchase. We aim to ship new items every week but do not promise a specific number or schedule.",
    ],
  },
  {
    heading: "Availability and changes",
    body: [
      "The library is provided as is, without warranty. We may change, rename or remove items and may update these terms. Material changes to the terms are reflected by the date at the top of this page.",
    ],
  },
  {
    heading: "Liability",
    body: [
      "To the extent the law allows, our total liability for any claim relating to DitherUI is limited to the amount you paid for it. We are not liable for indirect or consequential loss.",
    ],
  },
]

export const PrivacySections: LegalSection[] = [
  {
    heading: "What we collect",
    body: [
      "Account data: your name, email address and profile image, from Google or GitHub, or just your email if you use an emailed link or pay without signing in first. In that case we create your account from the email you paid with.",
      "Purchase data: the Dodo payment id, the product and the payment status. We do not receive or store your card details.",
      "API key: only a one-way hash of it is stored, never the key itself.",
      "Technical data: sign-in sessions, the request logs our host (Cloudflare) keeps to run and secure the service, and anonymous page-view statistics (page, referrer, country, device type) from Cloudflare Web Analytics.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "To sign you in, to unlock what you bought, to send your sign-in links, and to keep the service secure. We do not sell your data and do not use advertising trackers. We measure traffic with Cloudflare Web Analytics, which is cookieless and does not track you across sites.",
    ],
  },
  {
    heading: "Who processes it",
    body: [
      "Cloudflare (hosting and database), Dodo Payments (payments), Resend (sign-in emails), and Google or GitHub if you choose them to sign in. Each processes data only to provide its service.",
    ],
  },
  {
    heading: "Cookies and storage",
    body: [
      "One session cookie keeps you signed in. Your light or dark theme choice is saved in your browser's local storage. Neither is used for tracking.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You can ask us to export or delete your account and data at any time, using the contact below. Purchase records may be kept as long as tax and accounting rules require.",
    ],
  },
]

export const RefundSections: LegalSection[] = [
  {
    heading: "Refund window",
    body: [
      `If DitherUI isn't right for you, ask within ${RefundWindowDays} days of your purchase and we will refund the full amount, no questions asked.`,
    ],
  },
  {
    heading: "How to ask",
    body: [
      "Contact us with the email address you bought with. Refunds go back to the original payment method through Dodo Payments and can take a few business days to appear.",
    ],
  },
  {
    heading: "After a refund",
    body: [
      "A refund ends your All-Access license: your premium access and API key are turned off, and you should stop using the premium source you downloaded.",
    ],
  },
  {
    heading: "Problems with a payment",
    body: [
      "If you were charged but your All-Access isn't active, write to us first. We will fix it or refund you, whichever you prefer.",
    ],
  },
]

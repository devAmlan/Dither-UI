import { GithubUrl, OpenSourcePromise, XProfile } from "./site-links"

export const LegalPath = { Terms: "/terms", Privacy: "/privacy" } as const

/** Bump when the text of any legal page changes. */
export const LegalUpdated = "December 15, 2026"

export const LegalContact = { label: `@${XProfile.handle} on X`, url: XProfile.url } as const

export type LegalSection = { heading: string; body: string[] }

export const TermsSections: LegalSection[] = [
  {
    heading: "What DitherUI is",
    body: [
      `DitherUI is a library of React components, blocks and templates. ${OpenSourcePromise} The source is at ${GithubUrl}.`,
    ],
  },
  {
    heading: "Your license",
    body: [
      "The code is released under the MIT license. You may use, copy, modify, publish, distribute and sell it, in personal, client and commercial projects, as long as copies of the source keep the copyright and license notice.",
      "The LICENSE file in the repository is the full text. If anything on this page differs from it, the LICENSE file applies to the code.",
    ],
  },
  {
    heading: "Accounts",
    body: [
      "An account is optional. You can browse, copy and install everything without one. If you create one, you sign in with Google, GitHub or an emailed link, and you are responsible for activity on it.",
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
      "To the extent the law allows, we are not liable for any claim, damages or loss arising from DitherUI or your use of it.",
    ],
  },
]

export const PrivacySections: LegalSection[] = [
  {
    heading: "What we collect",
    body: [
      "Account data: your name, email address and profile image, from Google or GitHub, or just your email if you use an emailed link.",
      "Past purchases: DitherUI used to sell an All-Access plan. If you bought it, we still hold the payment id, the product and the payment status. We never received your card details. We no longer take payments.",
      "Past API keys: if you created one, we hold only a one-way hash of it, never the key itself. Keys are no longer used.",
      "Technical data: sign-in sessions, the request logs our host (Cloudflare) keeps to run and secure the service, and anonymous page-view statistics (page, referrer, country, device type) from Cloudflare Web Analytics.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "To sign you in, to send your sign-in links, and to keep the service secure. We do not sell your data and do not use advertising trackers. We measure traffic with Cloudflare Web Analytics, which is cookieless and does not track you across sites.",
    ],
  },
  {
    heading: "Who processes it",
    body: [
      "Cloudflare (hosting and database), Resend (sign-in emails), and Google or GitHub if you choose them to sign in. Each processes data only to provide its service.",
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

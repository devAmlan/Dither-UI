# TODO

- [ ] **Refunds:** the refund policy exists, but nothing revokes access after a refund. Until a refund webhook is handled, revoke access by hand.
- [ ] **Unused database:** `wrangler.jsonc` has a second D1 binding, `dither_ui`, that nothing uses. Remove it or put it to use.
- [ ] **`/archieve/*`:** these 10 public routes have a misspelled name. Decide whether to keep, hide, delete or rename them.
- [ ] **Analytics (after first deploy):** add `ditherui.dev` in Cloudflare Web Analytics (manual setup), copy the token into the production build as `VITE_CF_ANALYTICS_TOKEN`, redeploy, then check the `beacon.min.js` request in the Network tab.
- [ ] **Claim a purchase from a different email:** guest checkout creates the account from the email typed at checkout. If the buyer signs in with another email, nothing is linked. Add a claim link on `/welcome` that attaches the Dodo payment id to whoever signs in from it, and handle checkout-email typos.
- [ ] **Test guest checkout end to end:** pay in Dodo test mode while signed out, confirm the webhook creates the user and purchase, the "All-Access is ready" email arrives (needs `RESEND_API_KEY` and `EMAIL_FROM`), and signing in with that email unlocks it on `/welcome`.
- [ ] **SEO: verify after deploy:** check the rendered `<head>` (canonical, `og:url`, unique titles) on `/`, `/pricing`, a tool page and a docs page. Submit `sitemap.xml` in Search Console and confirm unknown URLs return a real 404 status. Run PageSpeed on the home page and one docs page (heavy animation, so check LCP and INP).
- [ ] **SEO: structured data:** add JSON-LD: `WebSite` and `Organization` on the home page, `BreadcrumbList` on docs pages, `Product`/`Offer` on `/pricing`. Validate with the Rich Results Test.
- [ ] **SEO: component titles and prose:** add an optional `seoTitle` to `docsNav` entries for the top 10-15 components (e.g. "Animated React Button (shadcn)"), and write 2-3 sentences of prose on each docs page (what it is, when to use it, how it differs from the shadcn version).
- [ ] **SEO: new pages:** comparison pages ("DitherUI vs shadcn/ui", "vs Magic UI"), a changelog, and a landing page per free tool.
- [ ] **SEO: sitemap gaps:** the registry script skips sections with non-literal code/usage/props (e.g. "Schedule Planner", "Room Booking"), so their sub-pages are missing from the sitemap. Also add `<lastmod>` to the sitemap.
- [ ] **SEO: check headings:** confirm each page renders exactly one `<h1>`, especially the `ComponentDocSection` pages.

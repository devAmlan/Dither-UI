# TODO

- [ ] **Refunds:** the refund policy exists, but nothing revokes access after a refund. Until a refund webhook is handled, revoke access by hand.
- [ ] **Unused database:** `wrangler.jsonc` has a second D1 binding, `dither_ui`, that nothing uses. Remove it or put it to use.
- [ ] **`/archieve/*`:** these 10 public routes have a misspelled name. Decide whether to keep, hide, delete or rename them.
- [ ] **Analytics (after first deploy):** add `ditherui.dev` in Cloudflare Web Analytics (manual setup), copy the token into the production build as `VITE_CF_ANALYTICS_TOKEN`, redeploy, then check the `beacon.min.js` request in the Network tab.
- [ ] **Claim a purchase from a different email:** guest checkout creates the account from the email typed at checkout. If the buyer signs in with another email, nothing is linked. Add a claim link on `/welcome` that attaches the Dodo payment id to whoever signs in from it, and handle checkout-email typos.
- [ ] **Test guest checkout end to end:** pay in Dodo test mode while signed out, confirm the webhook creates the user and purchase, the "All-Access is ready" email arrives (needs `RESEND_API_KEY` and `EMAIL_FROM`), and signing in with that email unlocks it on `/welcome`.

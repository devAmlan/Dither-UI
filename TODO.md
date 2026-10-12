# TODO

- [ ] **Refunds:** the refund policy exists, but nothing revokes access after a refund. Until a refund webhook is handled, revoke access by hand.
- [ ] **Unused database:** `wrangler.jsonc` has a second D1 binding, `dither_ui`, that nothing uses. Remove it or put it to use.
- [ ] **`/archieve/*`:** these 10 public routes have a misspelled name. Decide whether to keep, hide, delete or rename them.
- [ ] **Analytics (after first deploy):** add `ditherui.dev` in Cloudflare Web Analytics (manual setup), copy the token into the production build as `VITE_CF_ANALYTICS_TOKEN`, redeploy, then check the `beacon.min.js` request in the Network tab.

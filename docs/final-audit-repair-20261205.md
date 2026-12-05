# 2026-12-05 final audit repair checkpoint

Release status: **HOLD**. This branch must not be promoted or used for automatic payment activation.

- Original candidate `de34f2534660fcfc0be0f233d1e383c30af1d5d0`; production baseline `04ed65413c884d0108d6999cc56dff3350c8373e`; main `2de6c6cd8db48dbc76faff728bfaea00d3ab1ebc`.
- Merged main history in `fa90faf7` after resolving five textual conflicts in favour of newer locale/registration conditions and keeping the candidate tree unchanged. Main is no longer behind. The seven paths with both-side changes were reviewed; no money-related settings were changed.
- Added Chiba pilot development league as a separate team programme: event page, calendar, four-language catalogue, official registration and social directories, sitemap, tests and gated operation protocol. No hosted payment, formal application endpoint, fee recipient or personal roster storage has been activated.
- Restored Nago and BACKBONE lifecycle visibility, canonical directory, CMS failure resilience, sitemap noindex exclusions, social routes, and date rendering. Updated stale source assertions only where canonical redirects, anchored details, and computed SSOT copy provide equivalent or stronger checks.
- Regression suite: 215/217 pass after adding two league tests (previous 201/215). Two tests remain deliberately failing pending reconciliation of RIZEHOPE conditional deposit before screening vs review-before-payment protocol and Shizugawa hosted link reconciliation. Existing main/live payment flow is preserved; do not silently disable existing payments or weaken the tests.
- Required before release: reconcile external form and hosted payment settings and approvals; complete same-SHA CI, preview, all-language rendering, and isolated data-flow checks. No production promotion, actual charge, external message, or database migration was performed.

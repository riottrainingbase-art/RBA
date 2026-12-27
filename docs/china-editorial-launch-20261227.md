# RBA 简体中文 pilot launch (2026-12-27 JST)
This public-content change adds a Simplified Chinese home, public journal index, and three original/free articles. It links to the already implemented /zh-cn/international; keeps paid D-HUB access and existing quote/price/policy pages unchanged. No DB schema, payment, mailing list, new provider, new analytics tag, or production deployment.

## Release checklist
- Run node --test tests/china-editorial.test.mjs and normal PR TypeScript/ESLint checks.
- Use existing DEPLOYMENT.md batch workflow. Do not make an isolated Vercel deployment. Only verified preview may be promoted after approved release.
- Verify actual status 200, server-side html lang=zh-Hans and Content-Language: zh-Hans, self-canonical, one visible H1, responsive display, mobile navigation including existing links, 404 unknown article, three article bodies and source links. Verify sitemap includes all five routes and preserves /zh-cn/international. Inspect actual proxy headers and rendered metadata after release.
- The Japanese numerical-advantage article is the one corresponding translation; test reciprocal ja / zh-Hans. Other original Chinese articles are not tagged as translations of unrelated pages.
- Verify that general/teams forms already used by RBA are reachable from the pilot and that a user can contact RBA; do not submit test/real inquiries without separate approval.
- Mainland actual network tests (HTTP, DNS, image, form and delivery) remain needed, and a non-mainland result is not proof of China reachability.
- Baidu Search Resource Platform requires a valid Baidu account, then website addition, ownership verification, and subsequent sitemap/URL submission; no verification token is invented. Account registration currently blocked in ChatGPT browser. No new charges or fake phone numbers.
- Vercel Web Analytics project reported disabled at audit; assess plan/limits and privacy before enabling; do not assume China access count is zero.
- Existing content, gated D-HUB materials, pricing and contracts unchanged. For outreach, use approved official accounts only and confirm Chinese-platform rules before posting. Track first identifiable source if supported, not personal fingerprinting. No invented platform credentials or use of images of minors without consent.

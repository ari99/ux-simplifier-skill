# Workspace page decisions

One row per workspace route (`web/app/workspaces/[workspaceId]/**/page.tsx`, written with `{param}` for dynamic folders), decided in `LX-022`. `tests/complexity-budget.test.ts` fails when a page folder has no row, when a row has no page, when a decision is not one of the allowed values, when a reason is missing, when a `merge` row does not name an existing page to merge into, when a `keep` row names no template (or an unknown one), or when the launch visibility column disagrees with the launch allowlist.

Decisions:

- `keep`: one of the 5 sidebar items, a page opened from one of them, or part of the Plan → Launch path.
- `merge`: duplicates another page, or already redirects to it. The reason names the page it merges into in backticks.
- `all-tools`: specialist, other-channel or internal tool. Listed in Settings → All tools for viewers it is allowlisted for; internal pages sit in its Admin group for app admins only. Replaces Advanced mode.
- `retire`: remove its menu entry and redirect its URL to the nearest page named in the reason. Feature code and tests stay; it can come back through `LX-071`.

Launch visibility: `Allowlisted (<feature id>)` for pages regular customers can open (`src/shared/launchAllowlist.ts`, `LX-070`), otherwise `Hidden (<feature id>; LX-071: <QA status>)` with the status from `src/shared/hiddenFeatureQa.ts`.

Template (`LX-033`, `web/lib/pageTemplates.ts`): every `keep` page names the one template its job uses, so layout, button placement and empty, loading and error states match. Other rows show `—` until they come back through `LX-071`.

- `overview`: summary cards in priority order, each with one next action; no tab bar (Home, Campaigns, Settings).
- `channel`: one tab bar of at most 5 tabs, or the count recorded in `PAGE_TAB_EXCEPTIONS`, one panel per job; sections inside a panel, never a second tab bar.
- `form`: one column, steps in order, one main button at the end; long dialogs keep the confirm button visible.
- `collection`: a list with filters and sorting, and a detail panel for the selected item.
- `report`: a date range, then the numbers, each with its source and when it was last updated.

Adding a page: add its row here in the same change, with a decision, a reason, its launch visibility and, for a `keep` page, its template.

| Route | Decision | Reason | Launch visibility | Template |
| ----- | -------- | ------ | ----------------- | -------- |
| `/acquire` | keep | Campaigns sidebar item (LX-020). | Allowlisted (google-campaigns) | overview |
| `/acquire/{section}` | keep | Campaigns sections (per-channel tabs) under the Campaigns item. | Allowlisted (google-campaigns) | channel |
| `/acquisition-funnel` | all-tools | Product analysis report; Results group of All tools (Results keeps spend, clicks, signups and experiments). | Hidden (acquisition-funnel; LX-071: hidden) | — |
| `/action-items` | merge | Redirect into `/inbox` (Action items tab); kept as a compatibility URL. | Hidden (action-items; LX-071: hidden) | — |
| `/actions` | merge | Redirect into `/reports`; kept as a compatibility URL. | Hidden (actions; LX-071: hidden) | — |
| `/activation-nudge` | all-tools | Specialist tool; listed in Settings → All tools. | Hidden (activation-nudge; LX-071: hidden) | — |
| `/ad-campaign-kit` | all-tools | Multi-channel ad kit; the launch path builds Google ads in `/launch` instead. | Hidden (ad-campaign-kit; LX-071: hidden) | — |
| `/ad-performance` | keep | Ad results under the Results item (allowlisted with Results). | Allowlisted (results) | report |
| `/ad-recommendations` | all-tools | Specialist tool; listed in Settings → All tools. | Hidden (ad-recommendations; LX-071: hidden) | — |
| `/admin-tools` | keep | Admin hub landing; app admins only, reached from Settings. | Hidden (admin-tools; LX-071: hidden) | overview |
| `/attribution` | all-tools | Tracking specialist tool; Connections group of All tools (the launch path uses one pasted Google tag, LX-078). | Hidden (attribution; LX-071: hidden) | — |
| `/audience-sync` | all-tools | Ads audience tool beyond the launch plan's Google targeting; listed in All tools. | Hidden (audience-sync; LX-071: hidden) | — |
| `/automation-policies` | keep | Automation limits under Settings (rebuilt in LX-032). | Allowlisted (settings) | channel |
| `/beta-candidates` | all-tools | Partners, creators and beta research tool; listed in All tools. | Hidden (beta-candidates; LX-071: hidden) | — |
| `/beta-payouts` | all-tools | Partners, creators and beta research tool; listed in All tools. | Hidden (beta-payouts; LX-071: hidden) | — |
| `/beta-recruitment` | all-tools | Partners, creators and beta research tool; listed in All tools. | Hidden (beta-recruitment; LX-071: hidden) | — |
| `/billing` | keep | Billing under Settings. | Allowlisted (settings) | channel |
| `/broader-ad-channels` | retire | Capability records without a working vendor connection; the More Channels program replaces it. Nearest page `/acquire`. | Hidden (broader-ad-channels; LX-071: hidden) | — |
| `/channel-settings` | all-tools | Lists each channel with a link to its own Settings tab, where it is switched on or off (LX-021); at launch Google is the only channel, so this is an All tools page. | Hidden (channel-settings; LX-071: hidden) | — |
| `/chat` | keep | Ask, opened from the top bar; hidden until it passes LX-071. | Hidden (chat; LX-071: hidden) | collection |
| `/clay-enrichment-mapping` | all-tools | Outbound email tool, not part of the Google launch loop; listed in All tools. | Hidden (clay-enrichment-mapping; LX-071: hidden) | — |
| `/cms-publish` | all-tools | Content and SEO tool, not part of the Google launch loop; listed in All tools. | Hidden (cms-publish; LX-071: hidden) | — |
| `/cold-email-sequence-ab` | all-tools | Outbound email tool, not part of the Google launch loop; listed in All tools. | Hidden (cold-email-sequence-ab; LX-071: hidden) | — |
| `/cold-email-sequences` | all-tools | Outbound email tool, not part of the Google launch loop; listed in All tools. | Hidden (cold-email-sequences; LX-071: hidden) | — |
| `/competitor-comparison` | all-tools | Built from the founder's website for planning; Strategy group of All tools. | Hidden (competitor-comparison; LX-071: hidden) | — |
| `/configure` | merge | Redirect into `/onboarding`; replaced by `/settings` in LX-020, kept as a compatibility URL. | Hidden (configure; LX-071: hidden) | — |
| `/content-drafts` | all-tools | Content and SEO tool, not part of the Google launch loop; listed in All tools. | Hidden (content-drafts; LX-071: hidden) | — |
| `/content-feedback-loop` | all-tools | Content and SEO tool, not part of the Google launch loop; listed in All tools. | Hidden (content-feedback-loop; LX-071: hidden) | — |
| `/content-plan` | all-tools | Content and SEO tool, not part of the Google launch loop; listed in All tools. | Hidden (content-plan; LX-071: hidden) | — |
| `/controlled-launch` | all-tools | Staged multi-channel launch checklist; the launch path is `/launch`. | Hidden (controlled-launch; LX-071: hidden) | — |
| `/creator-community` | all-tools | Partners, creators and beta research tool; listed in All tools. | Hidden (creator-community; LX-071: hidden) | — |
| `/customer-beta` | all-tools | Internal operator or diagnostic page; Admin group of All tools, app admins only (moves under /admin). | Hidden (customer-beta; LX-071: hidden) | — |
| `/customer-code-actions` | all-tools | Specialist tool; listed in Settings → All tools. | Hidden (customer-code-actions; LX-071: hidden) | — |
| `/customer-pricing-experiments` | all-tools | Recorded deferred feature (price tests need integration work); All tools for full-access users. | Hidden (customer-pricing-experiments; LX-071: hidden) | — |
| `/customer-zero` | all-tools | Internal operator or diagnostic page; Admin group of All tools, app admins only (moves under /admin). | Hidden (customer-zero; LX-071: hidden) | — |
| `/daily-reanalysis` | all-tools | Internal operator or diagnostic page; Admin group of All tools, app admins only (moves under /admin). | Hidden (daily-reanalysis; LX-071: hidden) | — |
| `/dashboard` | keep | Home sidebar item (LX-020). | Allowlisted (home) | overview |
| `/data-quality` | all-tools | Tracking specialist tool; Connections group of All tools (the launch path uses one pasted Google tag, LX-078). | Hidden (data-quality; LX-071: hidden) | — |
| `/data-sources` | merge | Duplicates the connection list; merges into `/integrations` (Connections). | Hidden (data-sources; LX-071: hidden) | — |
| `/directories-partners` | all-tools | Partners, creators and beta research tool; listed in All tools. | Hidden (directories-partners; LX-071: hidden) | — |
| `/done-for-you-hand-off` | all-tools | Specialist tool; listed in Settings → All tools. | Hidden (done-for-you-hand-off; LX-071: hidden) | — |
| `/dry-run` | all-tools | Internal operator or diagnostic page; Admin group of All tools, app admins only (moves under /admin). | Hidden (dry-run; LX-071: hidden) | — |
| `/engagement` | all-tools | Tracking specialist tool; Connections group of All tools (the launch path uses one pasted Google tag, LX-078). | Hidden (engagement; LX-071: hidden) | — |
| `/enter` | keep | Workspace entry router (sends a user to the right first page); not a menu page. | Allowlisted (workspace-shell) | overview |
| `/exclusion-lists` | all-tools | Ads audience tool beyond the launch plan's Google targeting; listed in All tools. | Hidden (exclusion-lists; LX-071: hidden) | — |
| `/feature-adoption` | all-tools | Product analysis report; Results group of All tools (Results keeps spend, clicks, signups and experiments). | Hidden (feature-adoption; LX-071: hidden) | — |
| `/feedback` | all-tools | Product analysis report; Results group of All tools (Results keeps spend, clicks, signups and experiments). | Hidden (feedback; LX-071: hidden) | — |
| `/form-status` | retire | Recorded deferred feature (a separate form inventory adds administration). Nearest page `/settings`. | Hidden (form-status; LX-071: hidden) | — |
| `/funnel` | all-tools | Tracking specialist tool; Connections group of All tools (the launch path uses one pasted Google tag, LX-078). | Hidden (funnel; LX-071: hidden) | — |
| `/game-motion-dry-run` | all-tools | Internal operator or diagnostic page; Admin group of All tools, app admins only (moves under /admin). | Hidden (game-motion-dry-run; LX-071: hidden) | — |
| `/google-ads` | keep | Google campaigns under the Campaigns item. | Allowlisted (google-campaigns) | channel |
| `/google-ads-actions` | keep | Google ad approvals and changes, opened from Google campaigns. | Allowlisted (google-campaigns) | channel |
| `/google-ads-conversions` | keep | Google conversion setup, opened from Google campaigns (signups measured via Google, LX-078). | Allowlisted (google-campaigns) | form |
| `/growth-channel-dry-run` | all-tools | Internal operator or diagnostic page; Admin group of All tools, app admins only (moves under /admin). | Hidden (growth-channel-dry-run; LX-071: hidden) | — |
| `/growth-checks` | merge | Redirect into `/onboarding`; kept as a compatibility URL. | Hidden (growth-checks; LX-071: hidden) | — |
| `/growth-hypothesis-agents` | merge | Redirect into `/inbox` (Experiments tab); kept as a compatibility URL. | Hidden (growth-hypothesis-agents; LX-071: hidden) | — |
| `/gtm-completeness` | merge | Redirect into `/onboarding`; kept as a compatibility URL. | Hidden (gtm-completeness; LX-071: hidden) | — |
| `/gtm-plan` | merge | Redirect into `/journey` (go-to-market steps); kept as a compatibility URL. | Hidden (gtm-plan; LX-071: hidden) | — |
| `/hosted-launch-page` | all-tools | Specialist tool; listed in Settings → All tools. | Hidden (hosted-launch-page; LX-071: hidden) | — |
| `/icps` | all-tools | Built from the founder's website for planning; Strategy group of All tools. | Hidden (icps; LX-071: hidden) | — |
| `/identity` | all-tools | Tracking specialist tool; Connections group of All tools (the launch path uses one pasted Google tag, LX-078). | Hidden (identity; LX-071: hidden) | — |
| `/inbox` | keep | What needs you; part of Home (LX-020 `includes`). | Hidden (inbox; LX-071: hidden) | collection |
| `/insights` | merge | Redirect into `/reports` (summary view); kept as a compatibility URL. | Hidden (insights; LX-071: hidden) | — |
| `/instrumentation` | all-tools | Tracking specialist tool; Connections group of All tools (the launch path uses one pasted Google tag, LX-078). | Hidden (instrumentation; LX-071: hidden) | — |
| `/integration-diagnostics` | all-tools | Internal operator or diagnostic page; Admin group of All tools, app admins only (moves under /admin). | Hidden (integration-diagnostics; LX-071: hidden) | — |
| `/integrations` | keep | Connections sidebar item (LX-020). | Hidden (integrations; LX-071: hidden) | channel |
| `/journey` | merge | Redirect into `/onboarding`; part of Home's highlight only. LX-023 removes the chain. | Hidden (journey; LX-071: hidden) | — |
| `/landing-page-ab` | all-tools | Recorded deferred feature (customers must build the tested versions); All tools for full-access users. | Hidden (landing-page-ab; LX-071: hidden) | — |
| `/landing-page-brief` | all-tools | Landing-page copy workflow, not part of the Google launch loop; listed in All tools. | Hidden (landing-page-brief; LX-071: hidden) | — |
| `/landing-page-generated-variants` | merge | Step of the landing-page workflow; merges into `/landing-page-brief`. | Hidden (landing-page-generated-variants; LX-071: hidden) | — |
| `/landing-page-personalization` | all-tools | Recorded deferred feature (customers must implement page blocks); All tools for full-access users. | Hidden (landing-page-personalization; LX-071: hidden) | — |
| `/landing-page-publish` | merge | Step of the landing-page workflow; merges into `/landing-page-brief`. | Hidden (landing-page-publish; LX-071: hidden) | — |
| `/landing-page-variants` | merge | Step of the landing-page workflow; merges into `/landing-page-brief`. | Hidden (landing-page-variants; LX-071: hidden) | — |
| `/launch` | keep | Plan → Launch page for the claimed plan (LX-013); funding comes with LX-015. | Allowlisted (plan-and-launch) | form |
| `/leads` | all-tools | Outbound email tool, not part of the Google launch loop; listed in All tools. | Hidden (leads; LX-071: hidden) | — |
| `/lifecycle-email` | all-tools | Lifecycle email tool, not part of the Google launch loop; listed in All tools. | Hidden (lifecycle-email; LX-071: hidden) | — |
| `/lifecycle-email-experiments` | all-tools | Lifecycle email tool, not part of the Google launch loop; listed in All tools. | Hidden (lifecycle-email-experiments; LX-071: hidden) | — |
| `/lifecycle-email-recommendations` | all-tools | Lifecycle email tool, not part of the Google launch loop; listed in All tools. | Hidden (lifecycle-email-recommendations; LX-071: hidden) | — |
| `/lifecycle-email-senders` | all-tools | Lifecycle email tool, not part of the Google launch loop; listed in All tools. | Hidden (lifecycle-email-senders; LX-071: hidden) | — |
| `/lifecycle-email-triggers` | all-tools | Lifecycle email tool, not part of the Google launch loop; listed in All tools. | Hidden (lifecycle-email-triggers; LX-071: hidden) | — |
| `/linkedin-ads` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (linkedin-ads; LX-071: hidden) | — |
| `/linkedin-ads-actions` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (linkedin-ads-actions; LX-071: hidden) | — |
| `/linkedin-ads-conversions` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (linkedin-ads-conversions; LX-071: hidden) | — |
| `/linkedin-ads-kit` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (linkedin-ads-kit; LX-071: hidden) | — |
| `/linkedin-ads-lead-gen` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (linkedin-ads-lead-gen; LX-071: hidden) | — |
| `/lookalike-audiences` | all-tools | Ads audience tool beyond the launch plan's Google targeting; listed in All tools. | Hidden (lookalike-audiences; LX-071: hidden) | — |
| `/lost-revenue` | all-tools | Product analysis report; Results group of All tools (Results keeps spend, clicks, signups and experiments). | Hidden (lost-revenue; LX-071: hidden) | — |
| `/manual-outreach` | all-tools | Outbound email tool, not part of the Google launch loop; listed in All tools. | Hidden (manual-outreach; LX-071: hidden) | — |
| `/members` | keep | Members under Settings. | Allowlisted (settings) | collection |
| `/meta-ads` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (meta-ads; LX-071: hidden) | — |
| `/meta-ads-actions` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (meta-ads-actions; LX-071: hidden) | — |
| `/meta-ads-conversions` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (meta-ads-conversions; LX-071: hidden) | — |
| `/meta-ads-kit` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (meta-ads-kit; LX-071: hidden) | — |
| `/microsoft-ads` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (microsoft-ads; LX-071: hidden) | — |
| `/microsoft-ads-actions` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (microsoft-ads-actions; LX-071: hidden) | — |
| `/microsoft-ads-conversions` | all-tools | Not a Google launch channel; listed in All tools until the More Channels program brings it back. | Hidden (microsoft-ads-conversions; LX-071: hidden) | — |
| `/mobile-platform` | all-tools | Recorded deferred feature (no push adapter shipped); All tools for full-access users. | Hidden (mobile-platform; LX-071: hidden) | — |
| `/native-crm-sync` | all-tools | Tracking specialist tool; Connections group of All tools (the launch path uses one pasted Google tag, LX-078). | Hidden (native-crm-sync; LX-071: hidden) | — |
| `/observability` | all-tools | Internal operator or diagnostic page; Admin group of All tools, app admins only (moves under /admin). | Hidden (observability; LX-071: hidden) | — |
| `/offline-crm-conversions` | all-tools | Tracking specialist tool; Connections group of All tools (the launch path uses one pasted Google tag, LX-078). | Hidden (offline-crm-conversions; LX-071: hidden) | — |
| `/onboarding` | merge | Old setup flow (mode chooser removed in LX-016); full product access only. Regular customers are forwarded to `/launch?from=onboarding`, which says why. | Hidden (onboarding; LX-071: hidden) | — |
| `/onboarding-recommendations` | all-tools | Product analysis report; Results group of All tools (Results keeps spend, clicks, signups and experiments). | Hidden (onboarding-recommendations; LX-071: hidden) | — |
| `/one-step-start` | merge | Redirect into `/launch` (LX-016); kept as a compatibility URL. | Allowlisted (plan-and-launch) | — |
| `/onsite-widgets` | all-tools | Recorded deferred feature (custom rendering without conversion measurement); All tools for full-access users. | Hidden (onsite-widgets; LX-071: hidden) | — |
| `/operating-costs` | all-tools | Product analysis report; Results group of All tools (Results keeps spend, clicks, signups and experiments). | Hidden (operating-costs; LX-071: hidden) | — |
| `/operator-access` | merge | Redirect into `/members` (hired operator approval); kept as a compatibility URL. | Hidden (operator-access; LX-071: hidden) | — |
| `/operator-workflow-dry-run` | all-tools | Internal operator or diagnostic page; Admin group of All tools, app admins only (moves under /admin). | Hidden (operator-workflow-dry-run; LX-071: hidden) | — |
| `/outbound` | all-tools | Outbound email tool, not part of the Google launch loop; listed in All tools. | Hidden (outbound; LX-071: hidden) | — |
| `/outbound-approval` | all-tools | Outbound email tool, not part of the Google launch loop; listed in All tools. | Hidden (outbound-approval; LX-071: hidden) | — |
| `/outbound-optimizer` | all-tools | Outbound email tool, not part of the Google launch loop; listed in All tools. | Hidden (outbound-optimizer; LX-071: hidden) | — |
| `/partner-reports` | merge | Redirect into `/partners-affiliates` (Reports tab); kept as a compatibility URL. | Hidden (partner-reports; LX-071: hidden) | — |
| `/partners-affiliates` | all-tools | Partners, creators and beta research tool; listed in All tools. | Hidden (partners-affiliates; LX-071: hidden) | — |
| `/performance-snapshot` | merge | Redirect into `/reports` (performance view); kept as a compatibility URL. | Hidden (performance-snapshot; LX-071: hidden) | — |
| `/positioning` | all-tools | Built from the founder's website for planning; Strategy group of All tools. | Hidden (positioning; LX-071: hidden) | — |
| `/prepaid-media` | keep | Ad budget and top-ups under Settings (LX-079). | Allowlisted (settings) | form |
| `/pricing-plans` | all-tools | Product analysis report; Results group of All tools (Results keeps spend, clicks, signups and experiments). | Hidden (pricing-plans; LX-071: hidden) | — |
| `/prioritized-action-report` | merge | Redirect into `/inbox`; kept as a compatibility URL. | Hidden (prioritized-action-report; LX-071: hidden) | — |
| `/privacy` | keep | Privacy and data controls under Settings. | Hidden (privacy; LX-071: hidden) | form |
| `/product` | all-tools | Product analysis hub; Results group of All tools. | Hidden (product; LX-071: hidden) | — |
| `/product-brief` | all-tools | Built from the founder's website for planning; Strategy group of All tools. | Hidden (product-brief; LX-071: hidden) | — |
| `/product-event-sources` | merge | Redirect into `/integrations` (GA4 events option); kept as a compatibility URL. | Hidden (product-event-sources; LX-071: hidden) | — |
| `/product-settings` | keep | Website, product and budget details under Settings. | Hidden (product-settings; LX-071: hidden) | form |
| `/product-types` | retire | Recorded deferred feature (product-type comparison belongs in onboarding help). Nearest page `/product-settings`. | Hidden (product-types; LX-071: hidden) | — |
| `/production-deployment` | all-tools | Internal operator or diagnostic page; Admin group of All tools, app admins only (moves under /admin). | Hidden (production-deployment; LX-071: hidden) | — |
| `/published-content` | all-tools | Content and SEO tool, not part of the Google launch loop; listed in All tools. | Hidden (published-content; LX-071: hidden) | — |
| `/qualified-leads` | all-tools | Outbound email tool, not part of the Google launch loop; listed in All tools. | Hidden (qualified-leads; LX-071: hidden) | — |
| `/recommendation-follow-up` | merge | Redirect into `/inbox` (Follow-up tab); kept as a compatibility URL. | Hidden (recommendation-follow-up; LX-071: hidden) | — |
| `/recommendation-quality` | all-tools | Internal operator or diagnostic page; Admin group of All tools, app admins only (moves under /admin). | Hidden (recommendation-quality; LX-071: hidden) | — |
| `/reports` | keep | Results sidebar item (LX-020). | Allowlisted (results) | report |
| `/respondent-project` | all-tools | Partners, creators and beta research tool; listed in All tools. | Hidden (respondent-project; LX-071: hidden) | — |
| `/respondent-refresh` | all-tools | Partners, creators and beta research tool; listed in All tools. | Hidden (respondent-refresh; LX-071: hidden) | — |
| `/retargeting-segments` | all-tools | Ads audience tool beyond the launch plan's Google targeting; listed in All tools. | Hidden (retargeting-segments; LX-071: hidden) | — |
| `/retention-churn` | all-tools | Product analysis report; Results group of All tools (Results keeps spend, clicks, signups and experiments). | Hidden (retention-churn; LX-071: hidden) | — |
| `/revenue-store-sources` | merge | Redirect into `/integrations` (Chargebee option); kept as a compatibility URL. | Hidden (revenue-store-sources; LX-071: hidden) | — |
| `/search-console-content-topics` | all-tools | Content and SEO tool, not part of the Google launch loop; listed in All tools. | Hidden (search-console-content-topics; LX-071: hidden) | — |
| `/search-console-negatives` | all-tools | Search Console negative keywords for Google Search; specialist tool in All tools. | Hidden (search-console-negatives; LX-071: hidden) | — |
| `/segment-retargeting-creative` | all-tools | Ads audience tool beyond the launch plan's Google targeting; listed in All tools. | Hidden (segment-retargeting-creative; LX-071: hidden) | — |
| `/server-side-tracking` | all-tools | Tracking specialist tool; Connections group of All tools (the launch path uses one pasted Google tag, LX-078). | Hidden (server-side-tracking; LX-071: hidden) | — |
| `/server-side-tracking/inspector` | all-tools | Tracking specialist tool; Connections group of All tools (the launch path uses one pasted Google tag, LX-078). | Hidden (server-side-tracking; LX-071: hidden) | — |
| `/settings` | keep | Settings sidebar item with All tools (LX-020). | Allowlisted (settings) | overview |
| `/setup` | merge | Redirect into `/onboarding`; kept as a compatibility URL. | Hidden (setup; LX-071: hidden) | — |
| `/setup-wizard` | merge | Redirect into `/onboarding`; kept as a compatibility URL. | Hidden (setup-wizard; LX-071: hidden) | — |
| `/strategy` | merge | Redirect into `/channel-settings`; kept as a compatibility URL. | Hidden (strategy; LX-071: hidden) | — |
| `/summary` | merge | Redirect into `/reports` (summary view); kept as a compatibility URL. | Hidden (summary; LX-071: hidden) | — |
| `/support-connectors` | merge | Redirect into `/integrations` (Intercom option); kept as a compatibility URL. | Hidden (support-connectors; LX-071: hidden) | — |
| `/tag-manager` | all-tools | Tracking specialist tool; Connections group of All tools (the launch path uses one pasted Google tag, LX-078). | Hidden (tag-manager; LX-071: hidden) | — |
| `/target-audience` | all-tools | Ads audience tool beyond the launch plan's Google targeting; listed in All tools. | Hidden (target-audience; LX-071: hidden) | — |
| `/usage-metering` | merge | Usage is shown on the billing Usage tab; merges into `/billing`. | Hidden (usage-metering; LX-071: hidden) | — |
| `/visitor-identification` | all-tools | Ads audience tool beyond the launch plan's Google targeting; listed in All tools. | Hidden (visitor-identification; LX-071: hidden) | — |
| `/website-pages` | all-tools | Built from the founder's website for planning; Strategy group of All tools. | Hidden (website-pages; LX-071: hidden) | — |
| `/website-update` | all-tools | Built from the founder's website for planning; Strategy group of All tools. | Hidden (website-update; LX-071: hidden) | — |
| `/weekly-digest` | merge | Redirect into `/reports`; kept as a compatibility URL. | Hidden (weekly-digest; LX-071: hidden) | — |
| `/workspace` | merge | Redirect into `/configure`, then `/onboarding`; kept as a compatibility URL. | Hidden (workspace; LX-071: hidden) | — |

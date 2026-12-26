# Vocabulary: one name per thing

Customer pages use one word for each idea. When two words mean the same thing, people assume they are two different things (Hamna ID-025). This file is the list; `tests/vocabulary.test.ts` checks it on every customer-visible string in `web/app` and `web/lib`.

The banned terms live in code in `src/shared/vocabulary.ts` (`BANNED_TERMS`). Change that file and the table below together; the test fails if a banned term is missing here.

## Words we use

| Idea | Say | Do not say |
| ---- | --- | ---------- |
| The kinds of customers you want to reach | Customer profiles (one: customer profile) | ICP, ICPs, ideal customer profiles, buyer profiles |
| A link to another company's tool (Google Ads, Stripe, PostHog…) | Connection; the page is **Connections** | Integration, integrations |
| Saying yes to something the product prepared (an ad, a channel, a recommendation, an email) | Approve | Authorize, accept, sign off |
| A connection nobody has added yet | Not set up (once) | "Not set up · Not set up" |

Search keeps the old names as synonyms (for example typing "ICP" still finds Customer profiles), so people who know the old words can still get there. Those synonyms are never shown as labels.

Server-side code, AI prompts, database fields, URLs (`/icps`, `/integrations`) and API names keep their existing names. Only words shown to customers follow this list.

### Allowed uses that look similar

- **Authorize** is fine for a sign-in permission another company asks for: "Authorize Stripe to provide revenue data", "Authorize read-only access to HubSpot deals".
- **Accept** is fine for legal consent: "Accept the Terms of Service", "Accept privacy terms".
- **Integrations** is fine when quoting another company's menu, written with arrows: "Apollo Settings → Integrations → API".

## Brand names

Write other companies' names the way they do: **PostHog**, **HubSpot**, **GitHub**, **LinkedIn**, **ChatGPT**, **TikTok**, **YouTube**, **WhatsApp**, **WordPress**, **WooCommerce**, **MillionVerifier**, **BounceBan**, **Customer.io**. Labels built from provider keys go through `brandCasedLabel()` so a key like `posthog` never shows as "Posthog" (BUG-024).

## Sentence case

All labels (buttons, headings, tabs, menu items, field labels, table headers, menu options) use sentence case: capitalize the first word and proper nouns only (Hamna ID-023).

- Yes: "Connect Google Ads", "Get started", "Report branding", "Open Connections".
- No: "Get Started", "Report Branding Form", "all categories", "save changes".

Proper nouns are other companies' products and screens (Google Ads, Ads Manager, Search Console), legal document names (Terms of Service, Privacy Policy), and this product's page names (Home, Results, Connections, Approvals). The test's list is `PROPER_NOUN_WORDS` in `src/shared/vocabulary.ts`.

## Banned terms (checked)

| Term | Use instead |
| ---- | ----------- |
| ICP, ICPs | Customer profile, customer profiles |
| Ideal customer profile | Customer profile |
| Buyer profile | Customer profile |
| Integration, integrations | Connection, connections (except quoting another company's menu with →) |
| Authorize (for an approval) | Approve |
| Accept (for an approval) | Approve |
| Sign off | Approve |
| Not set up · Not set up | Not set up (once) |
| ChatGPT with other casing | ChatGPT |
| GitHub with other casing | GitHub |
| HubSpot with other casing | HubSpot |
| LinkedIn with other casing | LinkedIn |
| PostHog with other casing | PostHog |
| TikTok with other casing | TikTok |
| WhatsApp with other casing | WhatsApp |
| WooCommerce with other casing | WooCommerce |
| WordPress with other casing | WordPress |
| YouTube with other casing | YouTube |
| MillionVerifier with other casing | MillionVerifier |
| BounceBan with other casing | BounceBan |

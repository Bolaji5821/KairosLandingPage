# Partner landing pages

NextGen Venture Partners: `/nextgenvp`.

The page uses Kairos’s shared design tokens, header, footer, hiring form, and existing client reviews. The partner-specific navigation includes Pricing. The audience selection modal is omitted because this page is for companies.

## Another partnership

1. Add the partner’s slug, name, short name, discount percentage, and hero image (public asset path and alt text) to `src/lib/partners.ts`.
2. Create `src/app/<slug>/page.tsx`, following `src/app/nextgenvp/page.tsx`, with partner-specific metadata and `<PartnerLanding partner={partners.<slug>} />`.
3. Shared page structure, navigation, and referral handling apply automatically.

## Pricing

The site currently has no published service price list. This page shows a quote-based offer rather than invented amounts. It makes no subscription, discount duration, or automatic billing promises. Replace the quote treatment with approved rates when available; confirm eligibility and final prices in each quote.

## Lead attribution

Visiting a partner route records the partner slug in session storage for the current browser tab. It survives same-tab navigation and reloads. Visiting another configured partner route replaces the source. An in-memory fallback supports storage-restricted browsers during client navigation.

Hiring submissions include the partner name, source slug, and page path in the submitted message. Call bookings include them in the project summary. This uses existing backend fields so the customer success team receives the source without a backend schema change. It is not a structured CRM integration or payment discount implementation. Referral metadata never authorizes a discount.

For local preview, run `npm run dev` in `landingPage` and open `/nextgenvp`.

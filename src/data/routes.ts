import { footerColumns, headerCtas, legalLinks, megaMenus } from "./navigation";

/**
 * Internal paths linked from the header and footer, e.g. "/platform/readiness-checks".
 * `app/[...slug]` builds a placeholder page for each one until it gets its own route.
 */
export const navPaths = new Set(
  [
    ...megaMenus.flatMap((m) => [...m.columns.flatMap((c) => c.links), m.feature.cta]).map((l) => l.href),
    ...footerColumns.flatMap((c) => c.links).map((l) => l.href),
    ...legalLinks.map((l) => l.href),
    headerCtas.signIn.href,
    headerCtas.primary.href,
  ]
    .filter((h) => h.startsWith("/"))
    .map((h) => h.split(/[?#]/)[0])
    .filter((h) => h !== "/"),
);

/**
 * Nav paths that have their own route under src/app (e.g. app/about/page.tsx).
 * The `[...slug]` placeholder skips these so it never pre-renders over them.
 */
export const builtPaths = new Set([
  "/about",
  "/company",
  "/company/careers",
  "/company/global-presence",
  "/company/leadership-governance",
  "/company/newsroom",
  "/company/press-media",
  "/integrations",
  "/integrations/data-imports",
  "/integrations/request",
  "/integrations/scheduling-calendars",
  "/legal/acceptable-use",
  "/legal/accessibility",
  "/legal/cookie-policy",
  "/legal/dpa",
  "/legal/privacy-policy",
  "/legal/terms",
  "/platform",
  "/platform/approvals-decisions",
  "/platform/competition-operations",
  "/platform/decisions-records",
  "/platform/event-operations",
  "/platform/event-planning",
  "/platform/operational-records",
  "/platform/organizations-access",
  "/platform/post-event-review",
  "/platform/readiness",
  "/platform/readiness-checks",
  "/platform/venue-operations",
  "/resources",
  "/resources/contact-support",
  "/resources/customer-stories",
  "/resources/events-webinars",
  "/resources/insights-research",
  "/resources/pilot-learnings",
  "/resources/product-guides",
  "/resources/release-notes",
  "/solutions",
  "/solutions/competition-to-venue",
  "/solutions/cross-organization-coordination",
  "/solutions/decision-approval-records",
  "/solutions/event-readiness",
  "/solutions/post-event-review",
  "/solutions/update-acknowledgments",
  "/status",
  "/support/service-updates",
  "/trust",
  "/trust/accessibility",
  "/trust/business-continuity",
  "/trust/compliance",
  "/trust/data-governance",
  "/trust/privacy",
  "/trust/reliability",
  "/trust/responsible-technology",
  "/trust/security",
  "/who-we-serve",
  "/who-we-serve/clubs-teams",
  "/who-we-serve/contractors-partners",
  "/who-we-serve/leagues-organizers",
  "/who-we-serve/multi-organization",
  "/who-we-serve/officials-event-staff",
  "/who-we-serve/venue-operators",
]);


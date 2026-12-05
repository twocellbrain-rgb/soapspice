---
name: SoapSpice hosting and routing
description: Public static-hosting constraints and the distinction between static pages and backend preview routing.
---

The user chose a public site with browser-only saves and no Clerk, hosted on Hostinger. Core public calculator and catalog functionality must not require a separately deployed API.

**Why:** The Hostinger static deployment served the homepage but returned 404 for ingredient API calls, breaking the calculator. The user chose browser-only saves rather than external authentication.

**How to apply:** Keep public features usable on a static host. Cloud saves, admin tools, or live API-backed libraries require a separate hosting decision rather than silently restoring an API dependency.

For public-page SEO, prefer build-time HTML generation over a required server-rendering runtime.

**Why:** The user wants search-readable pages while retaining the existing static Hostinger hosting arrangement.

**How to apply:** Keep generated public HTML and search metadata consistent with the interactive app; do not introduce a runtime Node server or serialize browser-private formulas into public pages.

Preserve direct-link and refresh support for public routes.

**Why:** Hostinger returned 404 for direct calculator, catalog, and guide URLs even while the homepage loaded. Vite's development SPA fallback hid this production problem.

**How to apply:** Verify generated route entry pages or working production rewrites when adding routes; a passing client-side navigation test alone is insufficient.

For any remaining backend-specific preview tests, use Replit's artifact proxy rather than the frontend's direct Vite port.

**Why:** The proxy routes API requests to the backend; the direct frontend port can return HTML instead of API JSON.

**How to apply:** Keep API-specific checks separate from the public static-site checks.

The calculator usage counter was removed from the preview UI and API. Its manually set database value is retained; it is no longer displayed or incremented.

**Why:** The user asked to remove the counter while leaving the calculator as it was; they did not authorize erasing its stored baseline.

**How to apply:** Do not restore the counter or delete its retained database value unless the user asks.

A push to GitHub `main` does not by itself confirm that Hostinger has rebuilt the public site.

**Why:** After a successful source push, the new recipe route still returned 404 and Hostinger served an older build.

**How to apply:** After source changes, check Hostinger's deployment status and verify the public route and sitemap before saying a page is live.
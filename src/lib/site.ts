/**
 * Single source of truth for the deployed origin and site-level copy.
 * Imported by layout metadata, sitemap.ts and the RSS route so they cannot drift.
 *
 * On Vercel, VERCEL_PROJECT_PRODUCTION_URL is injected automatically — no config
 * needed for the free *.vercel.app deploy. Set NEXT_PUBLIC_SITE_URL to override
 * once a real domain exists.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "V//NET";

export const SITE_TITLE = "V//NET — netrunner dispatches from the Net";

export const SITE_DESCRIPTION =
  "Personal blog of V — netrunner, builder, occasional arsonist of bad abstractions. Long-form essays on systems, software, and the quiet violence of deadlines.";

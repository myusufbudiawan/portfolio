/**
 * One canonical origin for everything absolute: canonical links, Open Graph,
 * sitemap and robots. Override with NEXT_PUBLIC_SITE_URL when the domain moves.
 *
 * The default is the GitHub Pages project URL, which includes the base path,
 * because that is where the site is deployed by default.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://myusufbudiawan.github.io/portfolio"
).replace(/\/+$/, "");

/** Scheme + host only, base path removed. */
export const siteOrigin = new URL(siteUrl).origin;

/**
 * Prefix for assets and links; empty on a root deploy or a custom domain.
 * NEXT_PUBLIC_BASE_PATH first because only NEXT_PUBLIC_* vars are inlined into
 * the client bundle — PAGES_BASE_PATH is set at build time but would be
 * undefined after hydration, silently dropping the prefix on client nav.
 */
export const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ?? process.env.PAGES_BASE_PATH ?? "";

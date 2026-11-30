// If the repository name or the site address changes, this is the only file to edit.
// Both values can also be overridden at build time (SITE_URL, BASE_PATH).

/** The wiki's own GitHub repository (owner/name), used for the "Edit page" links. */
export const GITHUB_REPO = 'SameDesu123/risuai-wiki';

/**
 * The origin the site is served from, on Cloudflare Workers: https://<worker name>.<account subdomain>.workers.dev,
 * where the worker name is `name` in wrangler.jsonc.
 */
export const SITE = process.env.SITE_URL ?? 'https://risuai-wiki.plumcrane.workers.dev';

/**
 * The sub-path the site lives under. On Workers (and on a custom domain) the site sits at the root, so use '/'.
 * Use '/<path>' only if the site is ever served under a sub-path again.
 */
export const BASE = process.env.BASE_PATH ?? '/';

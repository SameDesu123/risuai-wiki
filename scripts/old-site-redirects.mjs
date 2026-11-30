// Builds the "this wiki has moved" site for the old GitHub Pages address (https://samedesu123.github.io/risuai-wiki/).
// Every page in dist gets a stub at its old path that sends the reader to the same page on the new address,
// and 404.html catches any other old path. The output goes to dist-old-site/.
// Usage: pnpm build && node scripts/old-site-redirects.mjs
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../site.config.mjs';

/** The sub-path the wiki lived under on GitHub Pages. */
const OLD_BASE = '/risuai-wiki';
const NEW_ORIGIN = SITE.replace(/\/+$/, '');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const out = path.join(root, 'dist-old-site');

async function* walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) yield* walk(full);
        else yield full;
    }
}

const escapeHtml = (value) =>
    value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * @param {string | null} target The new URL, or null to work it out in the browser from the old path (for 404.html).
 */
function page(target) {
    const script = target
        ? `location.replace(${JSON.stringify(target)} + location.search + location.hash);`
        : `var p = location.pathname.replace(/^${OLD_BASE.replace(/\//g, '\\/')}(?=\\/|$)/, '') || '/';
location.replace(${JSON.stringify(NEW_ORIGIN)} + p + location.search + location.hash);`;
    const href = escapeHtml(target ?? `${NEW_ORIGIN}/`);
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Risu Wiki has moved</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
${target ? `<link rel="canonical" href="${href}">\n<meta http-equiv="refresh" content="0; url=${href}">\n` : ''}<script>${script}</script>
<style>body{font:16px/1.6 system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1rem;color:#222}a{color:#0b5fff}</style>
</head>
<body>
<h1>Risu Wiki has moved</h1>
<p>This wiki now lives at <a href="${escapeHtml(NEW_ORIGIN)}/">${escapeHtml(NEW_ORIGIN.replace(/^https?:\/\//, ''))}</a>.</p>
<p>If you are not taken there automatically, <a href="${href}">open this page on the new address</a>, and please update your bookmarks.</p>
</body>
</html>
`;
}

await rm(out, { recursive: true, force: true });
let count = 0;
for await (const file of walk(dist)) {
    const rel = path.relative(dist, file).split(path.sep).join('/');
    if (!rel.endsWith('index.html') || rel.startsWith('_astro/') || rel.startsWith('pagefind/')) continue;
    const pagePath = `/${rel.slice(0, -'index.html'.length)}`;
    await mkdir(path.dirname(path.join(out, rel)), { recursive: true });
    await writeFile(path.join(out, rel), page(`${NEW_ORIGIN}${pagePath}`));
    count++;
}
await writeFile(path.join(out, '404.html'), page(null));
console.log(`Wrote ${count} redirect pages and 404.html to dist-old-site/ (pointing to ${NEW_ORIGIN}).`);

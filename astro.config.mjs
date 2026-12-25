// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import starlight from '@astrojs/starlight';
import { BASE, GITHUB_REPO, SITE } from './site.config.mjs';
import { baseLinks } from './src/plugins/base-links.mjs';

// Crawlers need an absolute URL for og:image.
const OG_IMAGE = new URL(`${BASE.replace(/\/?$/, '/')}og-image.png`, SITE).href;

export default defineConfig({
    site: SITE,
    base: BASE,
    trailingSlash: 'always',
    markdown: {
        processor: satteri({ hastPlugins: [baseLinks(BASE)] }),
    },
    integrations: [
        starlight({
            title: 'Risu Wiki',
            description: 'Unofficial, community-written documentation for Risuai.',
            // Risuai's app icon, from public/logo_192.png and public/logo_256.png in the Risuai repository.
            favicon: '/favicon.png',
            logo: { src: './src/assets/risu-logo.png' },
            social: [{ icon: 'github', label: 'GitHub', href: `https://github.com/${GITHUB_REPO}` }],
            editLink: { baseUrl: `https://github.com/${GITHUB_REPO}/edit/main/` },
            lastUpdated: true,
            customCss: ['./src/styles/custom.css'],
            head: [
                // Google Search Console ownership check for https://samedesu123.github.io/risuai-wiki/
                {
                    tag: 'meta',
                    attrs: { name: 'google-site-verification', content: 'A8oMYD5whd59c1H96rmAAWRs-_LCMZ3f1cf4s7USa6M' },
                },
                // Preview image for shared links. Its source is scripts/og-image/og-image.html.
                { tag: 'meta', attrs: { property: 'og:image', content: OG_IMAGE } },
                { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
                { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
                { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Risu Wiki: unofficial, community-written documentation for Risuai' } },
                { tag: 'meta', attrs: { name: 'twitter:image', content: OG_IMAGE } },
            ],
            components: {
                MobileTableOfContents: './src/components/MobileTableOfContents.astro',
                PageTitle: './src/components/PageTitle.astro',
                SiteTitle: './src/components/SiteTitle.astro',
                Footer: './src/components/Footer.astro',
            },
            sidebar: [
                {
                    label: 'Getting started',
                    items: [{ slug: 'getting-started/install' }],
                },
                {
                    label: 'CBS',
                    items: [{ slug: 'cbs/basics' }, { slug: 'cbs/reference' }],
                },
                {
                    label: 'Features',
                    items: [
                        { slug: 'features/models' },
                        { slug: 'features/prompt-template' },
                        { slug: 'features/chat-tools' },
                        { slug: 'features/character-cards' },
                        { slug: 'features/personas' },
                        { slug: 'features/group-chats' },
                        { slug: 'features/lorebook' },
                        { slug: 'features/memory' },
                        { slug: 'features/assets' },
                        { slug: 'features/image-generation' },
                        { slug: 'features/tts' },
                        { slug: 'features/translation' },
                        { slug: 'features/regex-scripts' },
                        { slug: 'features/modules' },
                        { slug: 'features/triggers' },
                        { slug: 'features/lua' },
                        { slug: 'features/mcp' },
                        { slug: 'features/plugins' },
                        { slug: 'features/display-and-themes' },
                        { slug: 'features/backup-and-sync' },
                        { slug: 'features/playground' },
                    ],
                },
                {
                    label: 'Contributing',
                    items: [{ slug: 'contributing' }],
                },
            ],
        }),
    ],
});

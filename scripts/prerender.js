// Writes the rendered page into dist/index.html so text is readable before (and without) JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';

const { render } = await import('../dist-ssr/entry-server.js');
const page = 'dist/index.html';
let html = readFileSync(page, 'utf8').replace('<!--app-->', () => render());

// SITE_URL is set by the deploy workflow and fills in the SEO and social preview URLs.
const site = (process.env.SITE_URL || '').replace(/\/$/, '');
if (site) html = html.replaceAll('https://YOUR_GITHUB_USERNAME.github.io', site);
writeFileSync(page, html);

const notFound = 'dist/404.html';
const base = `${(process.env.BASE_PATH || '').replace(/\/$/, '')}/`;
writeFileSync(notFound, readFileSync(notFound, 'utf8').replace('href="/"', `href="${base}"`));

rmSync('dist-ssr', { recursive: true, force: true });
console.log('Pre-rendered dist/index.html');

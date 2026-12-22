// Writes every route as finished HTML, plus sitemap.xml, robots.txt and the route list the server reads.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve(import.meta.dirname, 'dist');
const { render, headTags, allPaths, siteUrl } = await import('./dist-ssr/entry-server.js');
const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(path.join(dist, '.vite/manifest.json'), 'utf8'));

const css = [...new Set(Object.values(manifest).flatMap((e) => e.css ?? []))];
const fonts = Object.values(manifest).filter((e) => /(cormorant-garamond-latin-500-normal|poppins-latin-400-normal)\.woff2$/.test(e.src ?? '')).map((e) => e.file);
const pageFile = (p) => {
  const name = p === '/' ? 'Home' : p.startsWith('/services/') ? 'ServiceDetail' : p.startsWith('/projects/') ? 'ProjectDetail'
    : { '/about': 'About', '/services': 'Services', '/process': 'Process', '/projects': 'Projects', '/contact': 'Contact', '/privacy-policy': 'Privacy' }[p] ?? 'NotFound';
  return `src/pages/${name}.tsx`;
};
const chunks = (key, seen = new Set()) => { if (seen.has(key) || !manifest[key]) return []; seen.add(key); return [manifest[key].file, ...(manifest[key].imports ?? []).flatMap((k) => chunks(k, seen))]; };

const write = async (file, content) => { await mkdir(path.dirname(path.join(dist, file)), { recursive: true }); await writeFile(path.join(dist, file), content); };
const styles = (await Promise.all(css.map((f) => readFile(path.join(dist, f), 'utf8')))).join('').replace(/url\((?!["']?(?:data:|\/|https?:))["']?([^"')]+)["']?\)/g, 'url(/assets/$1)');

async function build(route, file) {
  const entry = chunks('index.html');
  const preload = [
    ...fonts.map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin>`),
    ...chunks(pageFile(route)).filter((f) => !entry.includes(f)).map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`),
  ].join('\n    ');
  const html = await render(route);
  await write(file, template
    // The stylesheet is small, so it travels with the page instead of blocking on a second request.
    .replace(/\s*<link rel="stylesheet"[^>]*>/g, '')
    .replace('<!--head-->', () => `${headTags(route)}\n    ${preload}\n    <style>${styles}</style>`)
    .replace('<!--app-->', () => html));
}

const routes = Object.fromEntries(allPaths.map((p) => [p, p === '/' ? 'index.html' : `${p.slice(1)}.html`]));
await Promise.all([...Object.entries(routes).map(([p, f]) => build(p, f)), build('/404', '404.html')]);
const today = new Date().toISOString().slice(0, 10);
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allPaths.map((p) => `  <url><loc>${siteUrl}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
await write('routes.json', JSON.stringify(routes));
await rm(path.join(dist, '.vite'), { recursive: true });
console.log(`Prerendered ${allPaths.length} pages for ${siteUrl}`);
process.exit(0);

// Prerenders every route (and the 404 page) to static HTML after `vite build`
// and `vite build --ssr src/entry-server.tsx --outDir .ssr`.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, process.argv[2] ?? 'dist');
const serverEntry = path.join(root, '.ssr', 'entry-server.js');
const routes = ['/', '/about', '/founder', '/services'];

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const { render, renderMetaHtml } = await import(pathToFileURL(serverEntry).href);

const META_PATTERN = /<!-- route-meta:start -->[\s\S]*?<!-- route-meta:end -->/;
const APP_PATTERN = '<!--app-html-->';

if (!META_PATTERN.test(template) || !template.includes(APP_PATTERN)) {
  throw new Error('index.html is missing the route-meta markers or the <!--app-html--> placeholder');
}

function buildPage(route) {
  const metaHtml = `<!-- route-meta:start -->\n    ${renderMetaHtml(route)}\n    <!-- route-meta:end -->`;
  return template
    .replace(META_PATTERN, () => metaHtml)
    .replace(APP_PATTERN, () => render(route));
}

for (const route of routes) {
  const html = buildPage(route);
  // Write both host styles: `/about` -> about/index.html and, with cleanUrls,
  // `/about` -> about.html.
  const slug = route.replace(/^\//, '');
  const targets =
    route === '/'
      ? [path.join(distDir, 'index.html')]
      : [path.join(distDir, slug, 'index.html'), path.join(distDir, `${slug}.html`)];

  for (const target of targets) {
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html, 'utf8');
    console.log(`prerendered ${route} -> ${path.relative(root, target)}`);
  }
}

// Hosts serve 404.html automatically for unknown paths (with a real 404 status).
const notFoundTarget = path.join(distDir, '404.html');
await writeFile(notFoundTarget, buildPage('/404'), 'utf8');
console.log(`prerendered 404 -> ${path.relative(root, notFoundTarget)}`);

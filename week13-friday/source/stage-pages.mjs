import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { projects } from './src/data.js';
import { sampleProducts, reviewPath } from './src/practiceData.js';

const out = 'dist';
const html = await readFile(join(out, 'index.html'), 'utf8');
const paths = ['about', 'projects', 'contact', 'practice', 'practice/history', 'practice/layout', 'practice/layout/activities', 'practice/layout/settings', 'success',
  ...sampleProducts.flatMap(product => product.reviews.map(review => reviewPath(product.id, review.id).slice(1))),
  ...projects.map(({id}) => 'projects/' + id)];
for (const path of paths) {
  const dir = join(out, path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), html);
}

const main = html.match(/<script type="module"[^>]+src="([^"]+)"/)?.[1];
const css = html.match(/<link rel="stylesheet"[^>]+href="([^"]+)"/)?.[1];
if (!main || !css) throw new Error('Built assets not found');

const notFound = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found · Sudip Sah</title></head>
<body><div id="root"><main><h1>Page not found</h1><a href="/Portfolio/">Back to the portfolio</a></main></div>
<script type="module">
if (location.pathname.startsWith('/Portfolio/week13-friday/')) {
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = ${JSON.stringify(css)};
  document.head.append(style);
  import(${JSON.stringify(main)});
}
</script></body></html>
`;
await writeFile('pages-404.html', notFound);


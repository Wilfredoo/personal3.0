// Runs after the build. Writes a copy of build/index.html per route with that
// route's own <title>, description, canonical, Open Graph and Twitter tags, so
// link previews (WhatsApp, LinkedIn, iMessage, Slack) work without JavaScript.
// public/_redirects points each route at its file.
const fs = require('fs');
const path = require('path');

const SITE = 'https://wilfredocasas.com';
const BUILD = path.join(__dirname, '..', 'build');

const routes = [
  require('../src/components/HealingIsForgetting/pageMeta.json'),
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`route-meta: tag not found: ${pattern}`);
  return html.replace(pattern, replacement);
}

for (const r of routes) {
  const url = SITE + r.path;
  const image = SITE + r.image;
  const name = r.path.replace(/^\//, '');
  // Start from the empty app shell. If react-snap ran, index.html may hold the
  // prerendered homepage and the untouched shell is in 200.html.
  const shell = fs.existsSync(path.join(BUILD, '200.html')) ? '200.html' : 'index.html';
  const snapped = path.join(BUILD, name, 'index.html');
  let html = fs.readFileSync(path.join(BUILD, shell), 'utf8');

  const t = esc(r.title);
  const d = esc(r.logline);
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${d}"/>`);
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}"/>`);
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}"/>`);
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${t}"/>`);
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${d}"/>`);
  html = setTag(html, /<meta property="og:image" content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${image}"/><meta property="og:image:alt" content="${esc(r.imageAlt)}"/>`);
  html = setTag(html, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${t}"/>`);
  html = setTag(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${d}"/>`);
  html = setTag(html, /<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${image}"/>`);

  fs.writeFileSync(path.join(BUILD, `${name}.html`), html);
  // A prerendered copy of this route would shadow the file above, so drop it.
  if (fs.existsSync(snapped)) fs.rmSync(path.dirname(snapped), { recursive: true });
  console.log(`route-meta: wrote ${name}.html`);
}

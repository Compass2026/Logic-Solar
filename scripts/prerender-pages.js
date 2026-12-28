/**
 * Renders React pages to plain, crawlable HTML for scripts/prerender.js.
 * Each page is rendered on the server through the app's own routes, then
 * reduced to headings, paragraphs, lists and links — the same kind of simple
 * markup the city pages carry. React replaces it when the page loads.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { build } from 'vite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SSR_OUT = path.join(ROOT, 'node_modules/.prerender');

const KEEP = new Set(['h1', 'h2', 'h3', 'h4', 'p', 'ul', 'ol', 'li', 'a', 'strong', 'em']);
const INLINE = new Set(['a', 'strong', 'em', 'span', 'br', 'b', 'i']);
const TEXT_BLOCK = new Set(['h1', 'h2', 'h3', 'h4', 'p', 'li']);

export const simplifyHtml = (html) => {
  const source = html
    // The shared quote form is an embedded iframe with a sales blurb; pages
    // link to /contact instead.
    .replace(/<section id="quote-form"[\s\S]*?<\/section>/g, '')
    .replace(/<(svg|script|style|iframe|noscript|form)\b[\s\S]*?<\/\1>/g, '')
    // FAQ questions are buttons on the page and headings here.
    .replace(/<button\b[^>]*>/g, '<h3>')
    .replace(/<\/button>/g, '</h3>');

  const out = [];
  let loose = ''; // text sitting directly in a div
  let open = null; // the heading, paragraph or list item being read
  const flush = () => {
    const text = loose.replace(/\s+/g, ' ').trim();
    if (text) out.push(`<p>${text}</p>`);
    loose = '';
  };
  const add = (s) => {
    if (open) open.html += s;
    else loose += s;
  };

  for (const token of source.match(/<[^>]+>|[^<]+/g) || []) {
    if (token[0] !== '<') { add(token); continue; }
    const [, slash, name] = token.match(/^<(\/?)([a-z0-9]+)/i) || [];
    if (!name) continue;
    if (INLINE.has(name)) {
      if (name === 'a') {
        const href = token.match(/href="([^"]*)"/);
        add(slash ? '</a> ' : `<a href="${href ? href[1] : '/'}">`);
      } else if (KEEP.has(name)) add(`<${slash}${name}>`);
      else if (name === 'br') add(' ');
      // Neighbouring spans are separate labels: keep their words apart.
      else if (slash) add('\u0000');
      else add('\u0001');
      continue;
    }
    if (TEXT_BLOCK.has(name)) {
      if (!slash) { flush(); open = { name, html: '' }; } else if (open?.name === name) {
        const text = open.html.replace(/\s+/g, ' ').trim();
        if (text) out.push(`<${name}>${text}</${name}>`);
        open = null;
      }
      continue;
    }
    if (open) { open.html += ' '; continue; }
    flush();
    if (name === 'ul' || name === 'ol') out.push(`<${slash}${name}>`);
  }
  flush();
  return out.join('\n')
    .replace(/\u0000\u0001/g, ' ')
    .replace(/[\u0000\u0001]/g, '')
    .replace(/ +([.,!?])/g, '$1')
    .replace(/ +(<\/(?:p|li|h\d)>)/g, '$1');
};

export const renderPageBodies = async (pageRoutes) => {
  await build({
    root: ROOT,
    logLevel: 'error',
    ssr: { noExternal: true },
    build: {
      ssr: 'src/prerender-entry.tsx',
      outDir: SSR_OUT,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'entry.mjs' } },
    },
  });
  try {
    const { renderRoute } = await import(pathToFileURL(path.join(SSR_OUT, 'entry.mjs')).href);
    const bodies = new Map();
    for (const route of pageRoutes) {
      const body = simplifyHtml(renderRoute(route))
        // Decorative step numbers.
        .replace(/<p>0\d<\/p>\n/g, '')
        // The hero's breadcrumb trail; BreadcrumbList schema already covers it.
        .replace(/^<p><a href="\/">Home<\/a>[\s\S]*?<\/p>\n/, '');
      if (!/<h1>/.test(body) || body.length < 800) {
        throw new Error(`[prerender] ${route} rendered no real text`);
      }
      bodies.set(route, body);
    }
    return bodies;
  } finally {
    fs.rmSync(SSR_OUT, { recursive: true, force: true });
  }
};

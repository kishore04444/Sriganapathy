import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { en } from '../src/content/en.js';
import { ta } from '../src/content/ta.js';

const site = 'https://sriganapathy-lilac.vercel.app';
const pages = [
  { lang: 'en', path: '/', file: 'dist/index.html', content: en },
  { lang: 'ta', path: '/ta/', file: 'dist/ta/index.html', content: ta },
];
const alternates = [['en', '/'], ['ta', '/ta/'], ['x-default', '/']]
  .map(([lang, path]) => `<link rel="alternate" hreflang="${lang}" href="${site}${path}" />`).join('');

const replaceOnce = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`Prerender could not find ${pattern} in index.html`);
  return html.replace(pattern, () => value);
};

const vite = await createServer({ server: { middlewareMode: true }, appType: 'spa' });
try {
  const { App } = await vite.ssrLoadModule('/src/app.jsx');
  const template = await readFile('dist/index.html', 'utf8');
  await mkdir('dist/ta', { recursive: true });
  for (const { lang, path, file, content } of pages) {
    const { title, description } = content.meta;
    const faq = content.faq.filter(([, answer]) => answer.trim());
    const faqSchema = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang, mainEntity: faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) })}</script>`;
    const tamilFont = lang === 'ta' ? '<link rel="preload" href="/fonts/anek-tamil-narrow.woff2" as="font" type="font/woff2" crossorigin />' : '';
    let html = template;
    html = replaceOnce(html, /<html lang="en">/, `<html lang="${lang}">`);
    html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
    html = replaceOnce(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${site}${path}" />${alternates}${tamilFont}`);
    html = replaceOnce(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${site}${path}" />`);
    for (const [attribute, name, value] of [['name', 'description', description], ['property', 'og:title', title], ['property', 'og:description', description], ['name', 'twitter:title', title], ['name', 'twitter:description', description]]) {
      html = replaceOnce(html, new RegExp(`<meta ${attribute}="${name}"[^>]*>`), `<meta ${attribute}="${name}" content="${value}" />`);
    }
    html = replaceOnce(html, /<\/head>/, `${faqSchema}</head>`);
    html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${renderToString(React.createElement(App, { initialLang: lang }))}</div>`);
    await writeFile(file, html);
  }
} finally {
  await vite.close();
}

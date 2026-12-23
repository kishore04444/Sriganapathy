import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { en } from '../src/content/en.js';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'spa' });
try {
  const { App } = await vite.ssrLoadModule('/src/app.jsx');
  const template = await readFile('dist/index.html', 'utf8');
  const markup = renderToString(React.createElement(App));
  const faq = en.faq.filter(([, answer]) => answer.trim());
  const faqSchema = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) })}</script>`;
  await writeFile('dist/index.html', template.replace('</head>', `${faqSchema}</head>`).replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`));
} finally {
  await vite.close();
}

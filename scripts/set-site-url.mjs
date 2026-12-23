import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const placeholder = 'https://sriganapathy-lilac.vercel.app';
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = (process.env.SITE_URL || (host ? `https://${host}` : placeholder)).replace(/\/$/, '');

if (site === placeholder) {
  console.log('Site URL: no SITE_URL or VERCEL_PROJECT_PRODUCTION_URL set, keeping the default address.');
} else {
  const files = (await readdir('dist', { recursive: true })).filter((file) => /\.(html|xml|txt)$/.test(file));
  for (const file of files) {
    const target = path.join('dist', file);
    const text = await readFile(target, 'utf8');
    if (text.includes(placeholder)) await writeFile(target, text.replaceAll(placeholder, site));
  }
  console.log(`Site URL: ${site}`);
}

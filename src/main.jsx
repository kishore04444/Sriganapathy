import { createRoot, hydrateRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';
import { App } from './app';
import './styles.css';

inject();
injectSpeedInsights();

const root = document.getElementById('root');
const tamilPage = /^\/ta(\/|$)/.test(window.location.pathname);
const lang = tamilPage || localStorage.getItem('sg-lang') === 'ta' ? 'ta' : 'en';
// A returning Tamil visitor on the English address gets a fresh render instead of a mismatched hydration.
if (root.hasChildNodes() && (lang === 'ta') === tamilPage) hydrateRoot(root, <App initialLang={lang} />);
else createRoot(root).render(<App initialLang={lang} />);

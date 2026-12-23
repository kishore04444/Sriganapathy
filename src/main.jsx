import { createRoot, hydrateRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';
import { App } from './app';
import './styles.css';

inject();
injectSpeedInsights();

const root = document.getElementById('root');
const lang = localStorage.getItem('sg-lang') === 'ta' ? 'ta' : 'en';
// The prerendered page is English, so Tamil visitors get a fresh render instead of a mismatched hydration.
if (root.hasChildNodes() && lang === 'en') hydrateRoot(root, <App />);
else createRoot(root).render(<App initialLang={lang} />);

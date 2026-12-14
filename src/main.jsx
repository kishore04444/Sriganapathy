import { createRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';
import { App } from './app';
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/noto-sans-tamil/wght.css';
import '@fontsource-variable/playfair-display/wght.css';
import './styles.css';

inject();
injectSpeedInsights();

createRoot(document.getElementById('root')).render(<App />);

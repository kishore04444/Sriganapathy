import { useEffect, useRef, useState } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { en } from './content/en';
import { ta } from './content/ta';
import ratesData from '../data/rates.json';
import { maps, phone, whatsapp } from './lib/contact';
import { usePageMotion } from './hooks/usePageMotion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Journey } from './components/Journey';
import { Trade } from './components/Trade';
import { Varieties } from './components/Varieties';
import { Rates } from './components/Rates';
import { Ripening } from './components/Ripening';
import { Institutions } from './components/Institutions';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App({ initialLang = 'en' }) {
  const [lang, setLang] = useState(initialLang);
  const [enquiry, setEnquiry] = useState('buyer');
  const mainRef = useRef(null);
  const t = lang === 'en' ? en : ta;

  useEffect(() => { document.documentElement.lang = lang; document.title = t.meta.title; }, [lang, t]);
  usePageMotion(mainRef, lang);

  const changeLang = (next) => { localStorage.setItem('sg-lang', next); window.history.replaceState(null, '', next === 'ta' ? '/ta/' : '/'); setLang(next); };
  const jump = (type) => { setEnquiry(type); document.querySelector('#contact').scrollIntoView(); };

  return (
    <>
      <a className="skip-link" href="#main-content">{t.labels.skip}</a>
      <Header t={t} lang={lang} setLang={changeLang} />
      <main id="main-content" ref={mainRef}>
        <Hero t={t} jump={jump} />
        <Story t={t} />
        <Journey t={t} />
        <Trade t={t} jump={jump} />
        <Varieties t={t} />
        <Rates t={t} ratesData={ratesData} />
        <Ripening t={t} />
        <Institutions t={t} jump={jump} />
        <FAQ t={t} />
        <Contact t={t} enquiry={enquiry} setEnquiry={setEnquiry} />
      </main>
      <Footer t={t} />
      <div className="mobile-bar">
        <a href={`tel:${phone}`}><Phone size={20} aria-hidden="true" />{t.labels.call}</a>
        <a href={whatsapp()} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden="true" />{t.labels.whatsapp}</a>
        <a href={maps} target="_blank" rel="noreferrer"><MapPin size={20} aria-hidden="true" />{t.labels.directions}</a>
      </div>
    </>
  );
}

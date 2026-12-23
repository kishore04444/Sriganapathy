import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { phone, phoneLabel } from '../lib/contact';
import { GanapathyMark } from './GanapathyMark';

export function Header({ t, lang, setLang }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return undefined;
    document.body.style.overflow = 'hidden';
    headerRef.current.querySelector('.nav a').focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { setMenu(false); toggleRef.current.focus(); return; }
      if (event.key !== 'Tab') return;
      const items = [...headerRef.current.querySelectorAll('a,button')].filter((item) => item.offsetParent);
      const edge = event.shiftKey ? items[0] : items.at(-1);
      if (document.activeElement === edge) { event.preventDefault(); (event.shiftKey ? items.at(-1) : items[0]).focus(); }
    };
    const desktop = window.matchMedia('(min-width: 1181px)');
    const close = () => setMenu(false);
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', close);
    };
  }, [menu]);

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}${menu ? ' menu-open' : ''}`} ref={headerRef}>
      <a className="brand" href="#top" onClick={() => setMenu(false)}>
        <GanapathyMark size={48} />
        <span><b>{t.brand}</b><small>{t.tagline}</small></span>
      </a>
      <nav className="nav" id="site-nav" aria-label={t.labels.primaryNavigation}>
        {t.nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
      </nav>
      <button className="lang" lang={lang === 'en' ? 'ta' : 'en'} onClick={() => setLang(lang === 'en' ? 'ta' : 'en')} aria-label={t.labels.switchLanguage}>{lang === 'en' ? 'தமிழ்' : 'English'}</button>
      <a className="header-call" href={`tel:${phone}`}><Phone size={16} aria-hidden="true" />{phoneLabel}</a>
      <button className="menu-toggle" ref={toggleRef} onClick={() => setMenu(!menu)} aria-label={t.labels.toggleNavigation} aria-expanded={menu} aria-controls="site-nav">{menu ? <X /> : <Menu />}</button>
    </header>
  );
}

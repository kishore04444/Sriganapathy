import { ChevronDown, Clock3, Phone, Sprout, Users } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

const phone = '+919842466544';

function Button({ children, className = '', ...props }) {
  return <button className={`button ${className}`} {...props}>{children}</button>;
}

export function Hero({ t, jump }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const targets = root.querySelectorAll('[data-reveal]');
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(root, { '--hero-zoom': 1.12 }, { '--hero-zoom': 1, duration: 1.6, ease: 'power2.out' }, 0);
    tl.from(targets, { opacity: 0, y: 34, duration: 1, stagger: 0.12 }, 0.2);
    return () => tl.kill();
  }, []);

  return (
    <section className="hero" ref={rootRef}>
      <div className="hero-media" aria-hidden="true">
        <img
          src="/images/hero-banana-1200.webp"
          srcSet="/images/hero-banana-480.webp 480w, /images/hero-banana-800.webp 800w, /images/hero-banana-1200.webp 1200w"
          sizes="100vw"
          fetchPriority="high"
          width="1200"
          height="840"
          alt=""
        />
        <div className="hero-scrim" />
      </div>
      <div className="hero-frame">
        <div className="eyebrow light" data-reveal><span className="eyebrow-line" />{t.heroKicker}</div>
        <h1 className="poster-title" data-reveal>{t.heroPoster.map((line) => <span key={line}>{line}</span>)}</h1>
        <p data-reveal>{t.heroText}</p>
        <div className="hero-actions" data-reveal>
          <Button className="gold" onClick={() => jump('farmer')}><Sprout size={17} />{t.farmer}</Button>
          <Button className="outline-light" onClick={() => jump('buyer')}><Users size={17} />{t.buyer}</Button>
          <a className="button text-light" href={`tel:${phone}`}><Phone size={17} />{t.callMundy}</a>
        </div>
        {t.auctionTime && <div className="auction-pill" data-reveal><span className="live-dot" /><Clock3 size={15} /> {t.auctionTime}</div>}
      </div>
      <a className="hero-scroll-cue" href="#about" data-reveal aria-label={t.labels.talkToTeam}><ChevronDown size={18} /></a>
    </section>
  );
}

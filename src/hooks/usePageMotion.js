import { useEffect } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';

const REVEAL = '.story-copy > *, .trade-copy > *, .split-head > *, .rates-copy > *, .rooms > *, .places li, .institution-foot > *, .faq details, .contact-copy > *';

export function usePageMotion(rootRef, lang) {
  useEffect(() => {
    const media = gsap.matchMedia(rootRef);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const below = gsap.utils.toArray(REVEAL).filter((element) => element.getBoundingClientRect().top > window.innerHeight);
      gsap.set(below, { opacity: 0, y: 36 });
      ScrollTrigger.batch(below, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out', clearProps: 'opacity,transform' }),
      });
      gsap.utils.toArray('[data-parallax]').forEach((image) => {
        gsap.fromTo(image, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => media.revert();
  }, [rootRef, lang]);
}

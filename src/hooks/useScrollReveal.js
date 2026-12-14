import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';

const GROUPS = [
  { selector: '.section-heading', y: 26 },
  { selector: '.story-copy > *, .audience-copy > *, .contact-copy > *', y: 18, stagger: 0.08 },
  { selector: '.story-photo, .audience-photo', scale: 0.94, y: 0 },
  { selector: '.variety-row', y: 20, stagger: 0.05 },
  { selector: '.journey-grid article', y: 34, stagger: 0.08 },
  { selector: '.facility-card', y: 34, stagger: 0.12 },
  { selector: '.use-case-item', y: 20, stagger: 0.05 },
  { selector: '.gallery-grid > *', y: 26, stagger: 0.06 },
  { selector: '.faq-item', y: 18, stagger: 0.05 },
  { selector: '.trust-strip > div', y: 14, stagger: 0.1 },
  { selector: '.rates-board', scale: 0.96, y: 0 },
  { selector: '.contact-form', y: 30 },
  { selector: '.contact-links a, .map-card', y: 14, stagger: 0.08 },
];

export function useScrollReveal(containerRef, deps = []) {
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion()) return undefined;

    const triggers = [];
    GROUPS.forEach(({ selector, y = 24, scale, stagger = 0 }) => {
      const elements = gsap.utils.toArray(selector, container);
      elements.forEach((element, i) => {
        const tween = gsap.from(element, {
          opacity: 0,
          y,
          scale: scale ?? 1,
          duration: 0.85,
          delay: i * stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        });
        triggers.push(tween.scrollTrigger);
      });
    });

    return () => triggers.forEach((trigger) => trigger && trigger.kill());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

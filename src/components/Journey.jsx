import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

const RIPENING = ['#8fbf45', '#c6cf43', '#ffd92e'];

export function Journey({ t }) {
  const rootRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const media = gsap.matchMedia();
    media.add('(min-width: 901px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)', () => {
      root.classList.add('is-pinned');
      const distance = () => track.scrollWidth - root.clientWidth;
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: true, invalidateOnRefresh: true },
      });
      timeline.to(track, { x: () => -distance(), duration: 2 }, 0);
      timeline.fromTo(root, { backgroundColor: RIPENING[0] }, { backgroundColor: RIPENING[1], duration: 1 }, 0);
      timeline.to(root, { backgroundColor: RIPENING[2], duration: 1 }, 1);
      return () => root.classList.remove('is-pinned');
    });
    media.add('(max-width: 900px), (max-height: 599px)', () => {
      gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger: root, start: 'top 40%', end: 'bottom 80%', scrub: true } })
        .fromTo(root, { backgroundColor: RIPENING[0] }, { backgroundColor: RIPENING[1] })
        .to(root, { backgroundColor: RIPENING[2] });
    });
    return () => media.revert();
  }, [t]);

  return (
    <section className="journey" ref={rootRef} aria-labelledby="journey-title">
      <h2 id="journey-title">{t.journeyTitle}</h2>
      <ol className="journey-track" ref={trackRef}>
        {t.journey.map(([title, text], i) => (
          <li key={title}><span className="step" aria-hidden="true">{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
    </section>
  );
}

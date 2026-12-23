import { ArrowRight } from 'lucide-react';
import { Photo } from './Photo';

export function Trade({ t, jump }) {
  const sides = [
    { type: 'farmer', id: 'farmers', photo: 'plantation-banana', height: 1800, alt: t.labels.farmAlt, title: t.farmerTitle, text: t.farmerText, cta: t.farmerCta },
    { type: 'buyer', id: 'buyers', photo: 'cold-storage', height: 1600, alt: t.labels.hangingAlt, title: t.buyerTitle, text: t.buyerText, cta: t.buyerCta },
  ];
  return (
    <div className="trade">
      {sides.map((side) => (
        <section className={`trade-side ${side.type}`} id={side.id} key={side.type}>
          <Photo name={side.photo} sizes="(max-width: 900px) 100vw, 60vw" width="1200" height={side.height} loading="lazy" alt={side.alt} />
          <div className="trade-copy">
            <h2>{side.title}</h2>
            <p>{side.text}</p>
            <button className="button ripe" onClick={() => jump(side.type)}>{side.cta}<ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </section>
      ))}
    </div>
  );
}

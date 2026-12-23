import { ArrowRight } from 'lucide-react';

export function Institutions({ t, jump }) {
  return (
    <section className="institutions" id="institutions">
      <div className="wrap">
        <ul className="places">{t.useCases.map((place) => <li key={place}>{place}</li>)}</ul>
        <div className="institution-foot">
          <div><h2>{t.institutionTitle}</h2><p>{t.institutionText}</p></div>
          <button className="button ripe" onClick={() => jump('institution')}>{t.institutionCta}<ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}

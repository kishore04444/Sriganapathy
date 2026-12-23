import { Phone } from 'lucide-react';
import { phone } from '../lib/contact';
import { GanapathyMark } from './GanapathyMark';
import { Photo } from './Photo';

export function Hero({ t, jump }) {
  return (
    <section className="hero" id="top">
      <Photo name="hero-banana" large className="hero-photo" sizes="(max-width: 900px) 130vw, 75vw" width="2000" height="2000" fetchPriority="high" alt="" />
      <div className="hero-body">
        <p className="hero-name"><GanapathyMark size={112} alt={t.labels.vinayagarAlt} /><span>{t.brand}<br />{t.tagline}</span></p>
        <h1>{t.heroPoster.map((line) => <span className="line" key={line}><span>{line} </span></span>)}</h1>
        <div className="hero-foot">
          <p>{t.heroText}</p>
          <div className="actions">
            <button className="button dark" onClick={() => jump('farmer')}>{t.farmer}</button>
            <button className="button dark" onClick={() => jump('buyer')}>{t.buyer}</button>
            <a className="button line-button" href={`tel:${phone}`}><Phone size={18} aria-hidden="true" />{t.callMundy}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

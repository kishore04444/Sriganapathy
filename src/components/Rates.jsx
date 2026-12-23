import { MessageCircle, Phone } from 'lucide-react';
import { phone, phoneLabel, whatsapp } from '../lib/contact';
import { Photo } from './Photo';

export function Rates({ t, ratesData }) {
  return (
    <section className="rates">
      <div className="rates-photo"><Photo name="farmer-market" large data-parallax sizes="(max-width: 900px) 100vw, 50vw" width="2000" height="3556" loading="lazy" alt={t.labels.ripeAlt} /></div>
      <div className="rates-copy">
        <h2>{t.ratesTitle}</h2>
        <p>{t.ratesText}</p>
        {ratesData.rates.length > 0 && (
          <table>
            <tbody>{ratesData.rates.map((rate) => <tr key={rate.variety}><th scope="row">{rate.variety}</th><td>{rate.grade}</td><td>{rate.priceRange}</td></tr>)}</tbody>
            {ratesData.lastUpdated && <caption>{t.lastUpdated}: {ratesData.lastUpdated}</caption>}
          </table>
        )}
        <div className="actions">
          <a className="button ripe" href={`tel:${phone}`}><Phone size={18} aria-hidden="true" />{phoneLabel}</a>
          <a className="button line-button" href={whatsapp(t.ratesMessage)} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" />{t.labels.whatsapp}</a>
        </div>
      </div>
    </section>
  );
}

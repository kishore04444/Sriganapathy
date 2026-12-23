import { MessageCircle } from 'lucide-react';
import { whatsapp } from '../lib/contact';

export function Varieties({ t }) {
  return (
    <section className="varieties wrap" id="products">
      <div className="split-head"><h2>{t.varietiesTitle}</h2><p>{t.varietiesText}</p></div>
      <ul className="variety-list">
        {t.varieties.map(([name, use]) => (
          <li key={name}>
            <a href={whatsapp(t.askMessage.replace('{variety}', name))} target="_blank" rel="noreferrer">
              <span className="variety-name">{name}</span>
              <span className="variety-use">{use}</span>
              <span className="variety-ask"><MessageCircle size={18} aria-hidden="true" />{t.ask}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { ArrowUpRight } from 'lucide-react';
export function Varieties({ t, jump }) {
  return <section className="section varieties" id="products"><div className="section-heading"><div><div className="eyebrow">{t.varietiesKicker}</div><h2>{t.varietiesTitle}</h2></div><p>{t.varietiesText}</p></div><div className="variety-list">{t.varieties.map(([name, use], i) => <article className="variety-row" key={name} tabIndex="0"><span className="variety-number">{String(i + 1).padStart(2, '0')}</span><h3>{name}</h3><p>{use}</p><button className="arrow-link button-reset" onClick={() => jump('buyer')}>{t.ask} <ArrowUpRight size={15} /></button></article>)}</div></section>;
}

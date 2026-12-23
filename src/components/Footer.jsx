import { address, maps, phone, phoneLabel } from '../lib/contact';
import { GanapathyMark } from './GanapathyMark';

export function Footer({ t }) {
  const services = [['/banana-procurement/', t.labels.serviceProcurement], ['/banana-storage/', t.labels.serviceStorage], ['/banana-wholesale-coimbatore/', t.labels.serviceWholesale], ['/institutional-banana-supply/', t.labels.serviceInstitutional]];
  return (
    <footer className="footer">
      <div className="footer-name"><GanapathyMark size={200} /><p>{t.brand}</p></div>
      <div className="footer-row">
        <p>{t.footer}</p>
        <nav aria-label={t.labels.services}>{services.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
        <p><a href={maps} target="_blank" rel="noreferrer">{address}</a><br /><a href={`tel:${phone}`}>{phoneLabel}</a></p>
      </div>
      <small>© {new Date().getFullYear()} Sri Ganapathy Banana Commission Mundy</small>
    </footer>
  );
}

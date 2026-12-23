import { address, maps, phone, phoneLabel } from '../lib/contact';

export function Footer({ t }) {
  const services = [['/banana-procurement/', t.labels.serviceProcurement], ['/banana-storage/', t.labels.serviceStorage], ['/banana-wholesale-coimbatore/', t.labels.serviceWholesale], ['/institutional-banana-supply/', t.labels.serviceInstitutional]];
  return (
    <footer className="footer">
      <div className="footer-name"><img className="ganapathy-mark" src="/images/vinayagar-seated.webp" width="800" height="800" loading="lazy" alt={t.labels.vinayagarAlt} /><p>{t.brand}</p></div>
      <div className="footer-row">
        <p>{t.footer}</p>
        <nav aria-label={t.labels.services}>{services.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
        <p><a href={maps} target="_blank" rel="noreferrer">{address}</a><br /><a href={`tel:${phone}`}>{phoneLabel}</a></p>
      </div>
      <small>© {new Date().getFullYear()} Sri Ganapathy Banana Commission Mundy (Sri Ganapathy Vazhakkai Commission Mundy)</small>
    </footer>
  );
}

import { MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { address, maps, phone, phoneLabel, whatsapp } from '../lib/contact';

const localNumber = (value) => {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
};

export function Contact({ t, enquiry, setEnquiry }) {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const types = [['farmer', t.farmerType], ['buyer', t.buyerType], ['institution', t.institutionType]];

  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get('name').trim();
    const number = localNumber(data.get('phone'));
    const next = {};
    if (!name) next.name = t.required;
    if (!/^[6-9]\d{9}$/.test(number)) next.phone = t.invalidPhone;
    setErrors(next);
    const [firstInvalid] = Object.keys(next);
    if (firstInvalid) { form.elements[firstInvalid].focus(); return; }
    const type = types.find(([value]) => value === enquiry)[1];
    const lines = [`${t.name}: ${name}`, `${t.phone}: +91 ${number}`, `${t.type}: ${type}`, data.get('message').trim()];
    window.open(whatsapp(lines.filter(Boolean).join('\n')), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-copy">
        <h2>{t.contactTitle}</h2>
        <a className="big-phone" href={`tel:${phone}`}>{phoneLabel}</a>
        <ul>
          <li><a href={whatsapp()} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden="true" />{t.labels.whatsapp}</a></li>
          <li><a href={maps} target="_blank" rel="noreferrer"><MapPin size={20} aria-hidden="true" />{t.labels.directions}</a></li>
        </ul>
        <address>{address}</address>
      </div>
      <form className="contact-form" onSubmit={submit} onChange={() => setSent(false)} noValidate>
        <fieldset>
          <legend>{t.type}</legend>
          {types.map(([value, label]) => <label key={value}><input type="radio" name="type" value={value} checked={enquiry === value} onChange={() => setEnquiry(value)} /><span>{label}</span></label>)}
        </fieldset>
        <label className="field">{t.name}<input name="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <small id="name-error" role="alert">{errors.name}</small>}</label>
        <label className="field">{t.phone}<input name="phone" type="tel" autoComplete="tel" required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />{errors.phone && <small id="phone-error" role="alert">{errors.phone}</small>}</label>
        <label className="field">{t.message}<textarea name="message" rows="3" /></label>
        <button className="button dark" type="submit">{t.submit}<Send size={18} aria-hidden="true" /></button>
        <p className="form-note" role="status">{sent ? t.success : t.contactText}</p>
      </form>
    </section>
  );
}

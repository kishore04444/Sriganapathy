import { Plus } from 'lucide-react';

export function FAQ({ t }) {
  const items = t.faq.filter(([, answer]) => answer.trim());
  if (!items.length) return null;
  return (
    <section className="faq wrap">
      <h2>{t.faqTitle}</h2>
      <div>{items.map(([question, answer]) => <details key={question}><summary>{question}<Plus aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
    </section>
  );
}

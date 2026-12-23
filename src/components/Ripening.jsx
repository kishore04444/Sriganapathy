import { useState } from 'react';

export function Ripening({ t }) {
  const [active, setActive] = useState(2);
  return (
    <section className="ripening" id="facilities">
      <div className="split-head wrap"><h2>{t.ripeningTitle}</h2><p>{t.ripeningText}</p></div>
      <div className="stages">
        {t.ripeningStages.map(([name, use], i) => (
          <button key={name} className={`stage stage-${i}${active === i ? ' active' : ''}`} aria-pressed={active === i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
            <span className="stage-name">{name}</span>
            <span className="stage-use">{use}</span>
          </button>
        ))}
      </div>
      <div className="rooms wrap">
        <div><h3>{t.hot}</h3><p>{t.hotText}</p></div>
        <div><h3>{t.cold}</h3><p>{t.coldText}</p></div>
      </div>
    </section>
  );
}

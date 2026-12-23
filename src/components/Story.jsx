import { Photo } from './Photo';

export function Story({ t }) {
  return (
    <section className="story" id="about">
      <div className="story-photo"><Photo name="hot-ripening" large data-parallax width="2000" height="1500" loading="lazy" alt={t.labels.greenAlt} /></div>
      <div className="story-copy">
        <h2>{t.storyTitle}</h2>
        <p>{t.storyText}</p>
      </div>
    </section>
  );
}

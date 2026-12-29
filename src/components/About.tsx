import { useI18n } from '../i18n/useI18n';
import { about, facts } from '../content/profile';

export function About() {
  const { t, pick } = useI18n();
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker"><span className="kicker-n">01</span>{t('kickerAbout')}</span>
          <h2 id="about-title">{t('aboutTitle')}</h2>
        </div>
        <div className="about">
          <p className="about-text">{pick(about)}</p>
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.label.en}>
                <dt>{pick(f.label)}</dt>
                <dd>{pick(f.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { experience } from '../content/experience';
import { tech } from '../content/tech';
import { TechLogo } from './TechLogo';
import { OrgMark } from './OrgMark';

/** Career path drawn as a pipeline: each internship is a stage linked to the next. */
export function Experience({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const { t, pick } = useI18n();
  return (
    <section id="experience" className="section section--soft" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker"><span className="kicker-n">04</span>{t('kickerExperience')}</span>
          <h2 id="exp-title">{t('experienceTitle')}</h2>
        </div>
        <ol className="pipeline">
          {experience.map((e) => (
            <li key={e.id} id={`exp-${e.id}`} className="xp-step">
              <article className="xp-card">
                <header className="xp-head">
                  <OrgMark mark={e.mark} logo={e.logo} name={e.company} />
                  <div className="xp-title">
                    <h3>{pick(e.role)}</h3>
                    <p className="xp-org"><strong>{e.company}</strong> · {pick(e.place)}</p>
                  </div>
                  <span className="when">{pick(e.period)}</span>
                </header>
                {e.context && <p className="xp-context">{pick(e.context)}</p>}
                <ul className="ticks">{pick(e.missions).map((m) => <li key={m}>{m}</li>)}</ul>
                <footer className="xp-foot">
                  <ul className="tech-chips" aria-label={t('caseStack')}>
                    {e.stack.map((id) => (
                      <li key={id} className="tech-chip"><TechLogo id={id} size={15} />{tech[id].label}</li>
                    ))}
                  </ul>
                  {e.projectId && (
                    <button type="button" className="card-cta" style={{ position: 'static' }} onClick={() => onOpenProject(e.projectId!)} aria-haspopup="dialog">
                      {t('viewCase')} <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  )}
                </footer>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

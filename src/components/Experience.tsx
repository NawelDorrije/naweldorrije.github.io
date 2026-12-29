import { ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { experience } from '../content/experience';
import { tech } from '../content/tech';
import { uniqueLogos } from '../lib/logos';
import { TechLogo } from './TechLogo';

export function Experience({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const { t, pick } = useI18n();
  return (
    <section id="experience" className="section section--soft" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker"><span className="kicker-n">04</span>{t('kickerExperience')}</span>
          <h2 id="exp-title">{t('experienceTitle')}</h2>
        </div>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.id} id={`exp-${e.id}`} className="t-item">
              <article className="t-card">
                <div className="t-head">
                  <h3>{pick(e.role)}</h3>
                  <span className="when">{pick(e.period)}</span>
                </div>
                <p className="t-org">{e.company} · {pick(e.place)}</p>
                {e.context && <p className="t-context">{pick(e.context)}</p>}
                <ul className="ticks">{pick(e.missions).map((m) => <li key={m}>{m}</li>)}</ul>
                <div className="t-foot">
                  <div className="logos" style={{ marginTop: 0 }}>
                    <span className="sr-only">{e.stack.map((id) => tech[id].label).join(', ')}</span>
                    {uniqueLogos(e.stack).map((id) => (
                      <span key={id} className="tile" title={tech[id].label} aria-hidden="true"><TechLogo id={id} /></span>
                    ))}
                  </div>
                  {e.projectId && (
                    <button type="button" className="card-cta" style={{ position: 'static' }} onClick={() => onOpenProject(e.projectId!)} aria-haspopup="dialog">
                      {t('viewCase')} <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

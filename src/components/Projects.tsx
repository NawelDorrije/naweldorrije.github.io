import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { categories, projects, type Category } from '../content/projects';
import { tech } from '../content/tech';
import { uniqueLogos } from '../lib/logos';
import { TechLogo } from './TechLogo';

type Filter = 'all' | Category;

export function Projects({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const { t, pick } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');
  const list = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: t('filterAll') },
    ...categories.map((c) => ({ id: c.id as Filter, label: pick(c.label) })),
  ];

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker"><span className="kicker-n">03</span>{t('kickerProjects')}</span>
          <h2 id="projects-title">{t('projectsTitle')}</h2>
          <p>{t('projectsIntro')}</p>
        </div>

        <div className="filters" role="group" aria-label={t('filterLabel')}>
          {filters.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <p className="empty">{t('noProjects')}</p>
        ) : (
          <ul className="grid" style={{ listStyle: 'none' }}>
            {list.map((p) => {
              const logos = uniqueLogos(p.stack).slice(0, 6);
              return (
              // A click on a technology icon (above the card's click layer) still opens the case study.
              <li key={p.id} className={`card${p.featured ? ' card--featured' : ''}`} onClick={(e) => { if ((e.target as Element).closest('.logos')) onOpenProject(p.id); }}>
                <div className="card-top">
                  <span>{pick(p.period)}</span>
                  {p.featured && <span className="badge">{t('featured')}</span>}
                </div>
                <h3>{pick(p.title)}</h3>
                <p className="card-sub">{pick(p.subtitle)}</p>
                <p className="sum">{pick(p.summary)}</p>
                <div className="logos">
                  <span className="sr-only">{logos.map((id) => tech[id].label).join(', ')}</span>
                  {logos.map((id) => (
                    <span key={id} className="tile" data-tip={tech[id].label} aria-hidden="true"><TechLogo id={id} /></span>
                  ))}
                </div>
                <button type="button" className="card-cta" onClick={() => onOpenProject(p.id)} aria-haspopup="dialog">
                  {t('viewCase')}<span className="sr-only"> — {pick(p.title)}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </li>
            );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

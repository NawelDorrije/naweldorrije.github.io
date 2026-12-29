import { ExternalLink, Github, Lock } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { projects, type Project } from '../content/projects';
import { tech, type TechId } from '../content/tech';
import { TechLogo } from './TechLogo';
import { Sheet } from './Sheet';
import { diagrams } from './diagrams';
import { track } from '../lib/analytics';
import githubMeta from '../content/github.generated.json';

const meta = githubMeta as Record<string, { pushedAt?: string } | undefined>;

function Stack({ ids }: { ids: TechId[] }) {
  return (
    <div className="stack-list">
      {ids.map((id) => (
        <span key={id} className="stack-item"><TechLogo id={id} size={18} />{tech[id].label}</span>
      ))}
    </div>
  );
}

function Ticks({ items }: { items: string[] }) {
  return <ul className="ticks">{items.map((s) => <li key={s}>{s}</li>)}</ul>;
}

export function ProjectDialog({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { t, pick, lang } = useI18n();
  const p: Project | undefined = projects.find((x) => x.id === id);
  const Diagram = p?.diagram ? diagrams[p.diagram] : null;
  const pushed = p?.repo.status === 'public' ? meta[p.repo.slug]?.pushedAt : undefined;

  return (
    <Sheet
      open={!!p}
      onClose={onClose}
      labelledBy="case-title"
      closeLabel={t('caseClose')}
      header={p && (
        <>
          <h2 id="case-title">{pick(p.title)}</h2>
          <p>{pick(p.subtitle)}</p>
          <small>{pick(p.period)}</small>
        </>
      )}
    >
      {p && (
        <>
          <section>
            <h3>{t('caseContext')}</h3>
            <p>{pick(p.context)}</p>
          </section>

          {p.goals && (
            <section>
              <h3>{t('caseGoals')}</h3>
              <Ticks items={pick(p.goals)} />
            </section>
          )}

          <section>
            <h3>{t('caseSolution')}</h3>
            <Ticks items={pick(p.solution)} />
          </section>

          {Diagram && (
            <section>
              <h3>{t('caseArchitecture')}</h3>
              <div className="diagram"><Diagram lang={lang} /></div>
              <p className="note diagram-hint" style={{ marginTop: 6 }}>{t('caseDiagramSwipe')}</p>
              <p className="note" style={{ marginTop: 6 }}>{t('caseDiagramNote')}</p>
            </section>
          )}

          <section>
            <h3>{t('caseStack')}</h3>
            {p.evidence ? (
              <div className="evidence">
                <div><h4>{t('evidenceArch')}</h4><Stack ids={p.evidence.arch} /></div>
                <div><h4>{t('evidenceCv')}</h4><Stack ids={p.evidence.cv} /></div>
                <div><h4>{t('evidenceRepo')}</h4><Stack ids={p.evidence.repo} /></div>
              </div>
            ) : (
              <Stack ids={p.stack} />
            )}
          </section>

          <div className="two">
            <section>
              <h3>{t('caseContributions')}</h3>
              {p.teamNote && <p className="callout" style={{ marginBottom: 12 }}>{pick(p.teamNote)}</p>}
              {pick(p.contributions).length > 0 && <Ticks items={pick(p.contributions)} />}
              {p.teamWork && (
                <>
                  <h3 style={{ marginTop: 18 }}>{t('caseTeam')}</h3>
                  <Ticks items={pick(p.teamWork)} />
                </>
              )}
            </section>
            <section>
              {p.outcomes && (
                <>
                  <h3>{t('caseOutcomes')}</h3>
                  <Ticks items={pick(p.outcomes)} />
                </>
              )}
              <h3 style={{ marginTop: p.outcomes ? 18 : 0 }}>{t('caseSkills')}</h3>
              <Ticks items={pick(p.skills)} />
            </section>
          </div>

          <section>
            {p.repo.status === 'public' ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                <a className="btn btn--primary" href={p.repo.url} target="_blank" rel="noopener noreferrer" onClick={() => track(`repo-${p.id}`)}>
                  <Github size={18} aria-hidden="true" /> {t('caseRepo')} <ExternalLink size={15} aria-hidden="true" />
                </a>
                {pushed && (
                  <span className="note">
                    {t('caseUpdated')} : {new Date(pushed).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { year: 'numeric', month: 'short' })}
                  </span>
                )}
              </div>
            ) : (
              <p className="note" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Lock size={15} aria-hidden="true" />
                {p.repo.status === 'private' ? t('caseRepoPrivate') : t('caseRepoPending')}
              </p>
            )}
          </section>
        </>
      )}
    </Sheet>
  );
}

import { useRef, useState, type KeyboardEvent } from 'react';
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

const TABS = ['overview', 'architecture', 'contributions'] as const;
type Tab = (typeof TABS)[number];
const TAB_LABEL = { overview: 'tabOverview', architecture: 'tabArchitecture', contributions: 'tabContributions' } as const;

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

/** Repository link (or why there is none) — kept in the pinned header so it is always reachable. */
function RepoAction({ p }: { p: Project }) {
  const { t, lang } = useI18n();
  if (p.repo.status !== 'public') {
    return (
      <span className="repo-state">
        <Lock size={14} aria-hidden="true" />
        {p.repo.status === 'private' ? t('caseRepoPrivate') : t('caseRepoPending')}
      </span>
    );
  }
  const pushed = meta[p.repo.slug]?.pushedAt;
  return (
    <span className="repo-state">
      <a className="btn btn--primary btn--sm" href={p.repo.url} target="_blank" rel="noopener noreferrer" onClick={() => track(`repo-${p.id}`)}>
        <Github size={16} aria-hidden="true" /> {t('caseRepo')} <ExternalLink size={14} aria-hidden="true" />
      </a>
      {pushed && (
        <span>
          {t('caseUpdated')} : {new Date(pushed).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { year: 'numeric', month: 'short' })}
        </span>
      )}
    </span>
  );
}

function CaseBody({ p, tab }: { p: Project; tab: Tab }) {
  const { t, pick, lang } = useI18n();
  const Diagram = p.diagram ? diagrams[p.diagram] : null;

  if (tab === 'overview') {
    return (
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
      </>
    );
  }

  if (tab === 'architecture') {
    return (
      <>
        {Diagram && (
          <section>
            <h3>{t('caseArchitecture')}</h3>
            <div className="diagram"><Diagram lang={lang} /></div>
            <p className="note diagram-hint">{t('caseDiagramSwipe')}</p>
            <p className="note diagram-note">{t('caseDiagramNote')}</p>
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
      </>
    );
  }

  return (
    <div className="two">
      <section>
        <h3>{t('caseContributions')}</h3>
        {p.teamNote && <p className="callout">{pick(p.teamNote)}</p>}
        {pick(p.contributions).length > 0 && <Ticks items={pick(p.contributions)} />}
        {p.teamWork && (
          <>
            <h3 className="sub">{t('caseTeam')}</h3>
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
        <h3 className={p.outcomes ? 'sub' : undefined}>{t('caseSkills')}</h3>
        <Ticks items={pick(p.skills)} />
      </section>
    </div>
  );
}

export function ProjectDialog({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { t, pick } = useI18n();
  const p: Project | undefined = projects.find((x) => x.id === id);
  const [tab, setTab] = useState<Tab>('overview');
  const [shownId, setShownId] = useState(id);
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ overview: null, architecture: null, contributions: null });
  const bodyRef = useRef<HTMLDivElement>(null);

  // A different project always opens on its overview.
  if (shownId !== id) {
    setShownId(id);
    setTab('overview');
  }

  const select = (next: Tab, focus = false) => {
    setTab(next);
    bodyRef.current?.closest('.sheet-body')?.scrollTo({ top: 0 });
    const el = tabRefs.current[next];
    el?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    if (focus) el?.focus();
  };

  // WAI-ARIA tabs pattern: arrows move between tabs, Home/End jump to the ends.
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = TABS.indexOf(tab);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    select(TABS[(to + TABS.length) % TABS.length]!, true);
  };

  return (
    <Sheet
      open={!!p}
      onClose={onClose}
      labelledBy="case-title"
      closeLabel={t('caseClose')}
      className="sheet--case"
      header={p && (
        <>
          <h2 id="case-title">{pick(p.title)}</h2>
          <p>{pick(p.subtitle)}</p>
          <div className="case-meta">
            <small>{pick(p.period)}</small>
            <RepoAction p={p} />
          </div>
        </>
      )}
      toolbar={p && (
        <div className="case-tabs" role="tablist" aria-label={t('caseTabs')} onKeyDown={onKey}>
          {TABS.map((k) => (
            <button
              key={k}
              ref={(el) => { tabRefs.current[k] = el; }}
              type="button"
              role="tab"
              id={`case-tab-${k}`}
              aria-selected={tab === k}
              aria-controls="case-panel"
              tabIndex={tab === k ? 0 : -1}
              onClick={() => select(k)}
            >
              {t(TAB_LABEL[k])}
            </button>
          ))}
        </div>
      )}
    >
      {p && (
        <div ref={bodyRef} id="case-panel" role="tabpanel" aria-labelledby={`case-tab-${tab}`} className="case-panel" key={tab}>
          <CaseBody p={p} tab={tab} />
        </div>
      )}
    </Sheet>
  );
}

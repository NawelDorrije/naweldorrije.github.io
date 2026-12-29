import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { education } from '../content/education';
import { certifications, hedera, training, type Credential } from '../content/credentials';
import { track } from '../lib/analytics';
import { OrgMark } from './OrgMark';

const all = [...certifications, ...hedera, ...training];
const groups = {
  training: { kind: 'training', label: 'credTraining' },
  completion: { kind: 'completion', label: 'credCompletion', note: 'credCompletionNote' },
  course: { kind: 'course', label: 'credCourse' },
  participation: { kind: 'participation', label: 'credParticipation' },
} as const;
type GroupDef = (typeof groups)[keyof typeof groups];

function CredentialCard({ c }: { c: Credential }) {
  const { t, pick } = useI18n();
  const name = c.short ? pick(c.short) : c.title;
  return (
    <li className={`badge-card${c.featured ? ' badge-card--featured' : ''}`}>
      {c.image ? (
        <img src={c.image} alt="" width={96} height={96} loading="lazy" decoding="async" />
      ) : c.mark ? (
        <span className="ph ph--mark" aria-hidden="true">{c.mark}</span>
      ) : (
        <span className="ph" aria-hidden="true"><Award size={30} /></span>
      )}
      <div className="badge-text">
        <h4 title={c.title}>{name}</h4>
        {/* In a group whose note already names the issuer, compact cards show only the date. */}
        {c.kind === 'completion' && !c.featured ? (
          <p className="meta">{pick(c.date)}{c.note ? ` · ${pick(c.note)}` : ''}</p>
        ) : (
          <>
            <p className="meta">{c.issuer} · {pick(c.date)}</p>
            {c.note && <p className="meta">{pick(c.note)}</p>}
          </>
        )}
        {c.featured && c.tags && (
          <ul className="badge-tags" aria-label={t('caseSkills')}>{c.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        )}
        <a className="verify" href={c.verifyUrl} target="_blank" rel="noopener noreferrer" onClick={() => track(`verify-${c.id}`)}>
          {c.kind === 'completion' ? t('verifyCertificate') : t('verify')} <ExternalLink size={14} aria-hidden="true" />
          <span className="sr-only">: {c.title}</span>
        </a>
      </div>
    </li>
  );
}

function Group({ g }: { g: GroupDef }) {
  const { t } = useI18n();
  const items = all.filter((c) => c.kind === g.kind);
  if (!items.length) return null;
  return (
    <div className={`cred-group cred-group--${g.kind}`}>
      <h3 className="col-sub">{t(g.label)}</h3>
      {'note' in g && <p className="cred-note">{t(g.note)}</p>}
      <ul className="badges">{items.map((c) => <CredentialCard key={c.id} c={c} />)}</ul>
    </div>
  );
}

export function Education() {
  const { t, pick } = useI18n();
  return (
    <section id="education" className="section" aria-labelledby="edu-title">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker"><span className="kicker-n">05</span>{t('kickerEducation')}</span>
          <h2 id="edu-title">{t('educationTitle')} &amp; {t('certificationsTitle').toLowerCase()}</h2>
        </div>
        <div className="edu">
          <div className="edu-col">
            <div className="cred-group cred-group--schools">
              <h3 className="col-sub"><GraduationCap size={18} aria-hidden="true" /> {t('educationTitle')}</h3>
              <ol className="schools">
                {education.map((e) => (
                  <li key={e.id}>
                    <OrgMark mark={e.mark} logo={e.logo} name={e.school} size="sm" />
                    <div>
                      <span className="when">{pick(e.period)}</span>
                      <b>{e.school}</b>
                      <p>{pick(e.degree)} · {e.place}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <Group g={groups.course} />
            <Group g={groups.participation} />
          </div>
          <div className="edu-col">
            <Group g={groups.training} />
            <Group g={groups.completion} />
          </div>
        </div>
      </div>
    </section>
  );
}

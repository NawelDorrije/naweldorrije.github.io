import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { education } from '../content/education';
import { certifications, training, type Credential } from '../content/credentials';
import { track } from '../lib/analytics';
import { OrgMark } from './OrgMark';

const all = [...certifications, ...training];
const groups = [
  { kind: 'training', label: 'credTraining' },
  { kind: 'course', label: 'credCourse' },
  { kind: 'participation', label: 'credParticipation' },
] as const;

function CredentialCard({ c }: { c: Credential }) {
  const { t, pick } = useI18n();
  const name = c.short ? pick(c.short) : c.title;
  return (
    <li className="badge-card">
      {c.image ? (
        <img src={c.image} alt="" width={96} height={96} loading="lazy" decoding="async" />
      ) : (
        <span className="ph" aria-hidden="true"><Award size={30} /></span>
      )}
      <div className="badge-text">
        <h4 title={c.title}>{name}</h4>
        <p className="meta">{c.issuer} · {pick(c.date)}</p>
        {c.note && <p className="meta">{pick(c.note)}</p>}
        <a className="verify" href={c.verifyUrl} target="_blank" rel="noopener noreferrer" onClick={() => track(`verify-${c.id}`)}>
          {t('verify')} <ExternalLink size={14} aria-hidden="true" />
          <span className="sr-only">: {c.title}</span>
        </a>
      </div>
    </li>
  );
}

function Group({ kind, label }: (typeof groups)[number]) {
  const { t } = useI18n();
  const items = all.filter((c) => c.kind === kind);
  if (!items.length) return null;
  return (
    <div className={`cred-group cred-group--${kind}`}>
      <h3 className="col-sub">{t(label)}</h3>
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
            <Group {...groups[2]} />
          </div>
          <div className="edu-col">
            <Group {...groups[0]} />
            <Group {...groups[1]} />
          </div>
        </div>
      </div>
    </section>
  );
}

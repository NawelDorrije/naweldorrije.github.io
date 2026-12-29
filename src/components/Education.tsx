import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { education } from '../content/education';
import { certifications, training, type Credential } from '../content/credentials';
import { track } from '../lib/analytics';

function CredentialCard({ c }: { c: Credential }) {
  const { t, pick } = useI18n();
  return (
    <li className="cred">
      {c.image ? (
        <img src={c.image} alt="" width={84} height={84} loading="lazy" decoding="async" />
      ) : (
        <span className="ph" aria-hidden="true"><Award size={28} /></span>
      )}
      <div>
        <h4>{c.title}</h4>
        <p className="meta">{c.issuer} · {pick(c.date)}{c.note ? ` · ${pick(c.note)}` : ''}</p>
        {c.tags && <div className="tags">{c.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}
        <a className="verify" href={c.verifyUrl} target="_blank" rel="noopener noreferrer" onClick={() => track(`verify-${c.id}`)}>
          {t('verify')} <ExternalLink size={14} aria-hidden="true" />
          <span className="sr-only">: {c.title}</span>
        </a>
      </div>
    </li>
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
          <div>
            <h3 className="col" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <GraduationCap size={22} aria-hidden="true" /> {t('educationTitle')}
            </h3>
            <ul className="schools">
              {education.map((e) => (
                <li key={e.id}>
                  <span className="when">{pick(e.period)}</span>
                  <b>{e.school}</b>
                  <p>{pick(e.degree)} · {e.place}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="col">{t('certificationsTitle')}</h3>
            <ul className="creds" style={{ listStyle: 'none' }}>
              {certifications.map((c) => <CredentialCard key={c.id} c={c} />)}
            </ul>
          </div>
        </div>
        <div className="training">
          <h3 className="col" style={{ fontSize: 20, marginBottom: 16 }}>{t('trainingTitle')}</h3>
          <ul className="creds" style={{ listStyle: 'none' }}>
            {training.map((c) => <CredentialCard key={c.id} c={c} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}

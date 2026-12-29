import { useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { site } from '../config/site';
import { sections } from '../content/nav';
import { LogoMark } from './Logo';
import { Sheet } from './Sheet';
import { track } from '../lib/analytics';

export function Footer() {
  const { t } = useI18n();
  const [privacy, setPrivacy] = useState(false);
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-grid">
          <div className="f-id">
            <a className="brand" href="#home" aria-label={t('logoHome')}>
              <LogoMark />
              <span>Nawel Dorrije</span>
            </a>
            <p className="f-role">{t('footerRole')}</p>
            <p className="f-sign">{t('heroTagline')}</p>
          </div>

          <nav className="f-col" aria-label={t('footerNav')}>
            <h2>{t('footerNav')}</h2>
            <ul>
              {sections.filter((s) => s.id !== 'home').map((s) => (
                <li key={s.id}><a href={`#${s.id}`}>{t(s.key)}</a></li>
              ))}
            </ul>
          </nav>

          <div className="f-col">
            <h2>{t('footerConnect')}</h2>
            <div className="f-links">
              <a className="icon-btn" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" onClick={() => track('click-github')}><Github size={19} aria-hidden="true" /></a>
              <a className="icon-btn" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" onClick={() => track('click-linkedin')}><Linkedin size={19} aria-hidden="true" /></a>
              <a className="icon-btn" href={`mailto:${site.email}`} aria-label={`Email — ${site.email}`} onClick={() => track('click-email')}><Mail size={19} aria-hidden="true" /></a>
            </div>
            <a className="f-mail" href={`mailto:${site.email}`} onClick={() => track('click-email')}>{site.email}</a>
          </div>
        </div>

        <div className="f-bottom">
          <span>© {year} Nawel Dorrije. {t('footerRights')}</span>
          <span className="f-actions">
            <button type="button" onClick={() => setPrivacy(true)} aria-haspopup="dialog">{t('footerPrivacy')}</button>
            <a href="#home" className="f-top"><ArrowUp size={15} aria-hidden="true" />{t('footerTop')}</a>
          </span>
        </div>
      </div>
      <Sheet open={privacy} onClose={() => setPrivacy(false)} labelledBy="privacy-title" closeLabel={t('caseClose')} header={<h2 id="privacy-title">{t('privacyTitle')}</h2>}>
        <p>{t('privacyBody')}</p>
      </Sheet>
    </footer>
  );
}

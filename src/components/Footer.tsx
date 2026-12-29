import { useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { site } from '../config/site';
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
        <div className="f-top">
          <a className="brand" href="#home" aria-label={t('logoHome')} style={{ color: 'var(--footer-ink)' }}>
            <LogoMark />
            <span>Nawel Dorrije</span>
          </a>
          <div className="f-links">
            <a className="icon-btn" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" onClick={() => track('click-github')}><Github size={19} aria-hidden="true" /></a>
            <a className="icon-btn" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" onClick={() => track('click-linkedin')}><Linkedin size={19} aria-hidden="true" /></a>
            <a className="icon-btn" href={`mailto:${site.email}`} aria-label={`Email — ${site.email}`} onClick={() => track('click-email')}><Mail size={19} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="f-bottom">
          <span>© {year} Nawel Dorrije. {t('footerRights')}</span>
          <span>{t('builtWith')}</span>
          <button type="button" onClick={() => setPrivacy(true)} aria-haspopup="dialog">{t('footerPrivacy')}</button>
        </div>
      </div>
      <Sheet open={privacy} onClose={() => setPrivacy(false)} labelledBy="privacy-title" closeLabel={t('caseClose')} header={<h2 id="privacy-title">{t('privacyTitle')}</h2>}>
        <p>{t('privacyBody')}</p>
      </Sheet>
    </footer>
  );
}

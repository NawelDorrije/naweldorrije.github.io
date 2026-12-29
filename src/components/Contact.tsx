import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { site } from '../config/site';
import { ContactForm } from './ContactForm';
import { track } from '../lib/analytics';

export function Contact() {
  const { t } = useI18n();
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <span className="kicker"><span className="kicker-n">06</span>{t('kickerContact')}</span>
          <h2 id="contact-title" className="contact-title">{t('contactTitle')}</h2>
          <p className="contact-lead">{t('contactLead')}</p>
          <div className="direct">
            <h3>{t('contactDirect')}</h3>
            <a href={`mailto:${site.email}`} onClick={() => track('click-email')}><Mail size={19} aria-hidden="true" />{site.email}</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => track('click-linkedin')}><Linkedin size={19} aria-hidden="true" />LinkedIn — dorrije-nawel</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" onClick={() => track('click-github')}><Github size={19} aria-hidden="true" />GitHub — NawelDorrije</a>
            <a href={site.cv} download onClick={() => track('cv-download')}><Download size={19} aria-hidden="true" />{t('ctaCv')} (PDF)</a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

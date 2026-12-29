import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Info, Send } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { site } from '../config/site';
import type { UIKey } from '../content/ui';
import { track } from '../lib/analytics';
import { EMPTY, LIMITS, validate, type Errors, type Values } from '../lib/contact';

type Status = 'idle' | 'sending' | 'sent' | 'error';


export function ContactForm({ formspreeId = site.formspreeId, minFillMs = 2500 }: { formspreeId?: string; minFillMs?: number }) {
  const { t } = useI18n();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const honeypot = useRef<HTMLInputElement>(null);
  const startedAt = useRef(Date.now());
  const configured = formspreeId.trim().length > 0;

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === 'sending') return;
    const errs = validate(values);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    // Anti-spam: bots fill the hidden field or submit instantly.
    if (honeypot.current?.value || Date.now() - startedAt.current < minFillMs) {
      setStatus('sent');
      return;
    }
    if (!configured) return;

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${encodeURIComponent(formspreeId)}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          company: values.company.trim(),
          email: values.email.trim(),
          opportunity: values.type,
          subject: values.subject.trim(),
          message: values.message.trim(),
          _subject: `[Portfolio] ${values.subject.trim()}`,
          _replyto: values.email.trim(),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('sent');
      setValues(EMPTY);
      track('contact-submit-success');
    } catch {
      setStatus('error');
      track('contact-submit-error');
    }
  }

  const field = (k: keyof Values, label: UIKey, input: React.ReactNode, optional = false) => (
    <div className="field">
      <label htmlFor={`f-${k}`}>
        {t(label)} {optional && <small>({t('formOptional')})</small>}
      </label>
      {input}
      {errors[k] && <span className="err" id={`e-${k}`}>{t(errors[k]!)}</span>}
    </div>
  );

  const a11y = (k: keyof Values) => ({
    id: `f-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `e-${k}` : undefined,
    maxLength: LIMITS[k],
  });

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-describedby="form-privacy">
      {!configured && (
        <p className="alert alert--info" role="note">
          <Info size={18} aria-hidden="true" />
          <span>{t('formNotConfigured')} <a href={`mailto:${site.email}`}>{site.email}</a></span>
        </p>
      )}
      <div className="row2">
        {field('name', 'formName', <input {...a11y('name')} type="text" autoComplete="name" required />)}
        {field('company', 'formCompany', <input {...a11y('company')} type="text" autoComplete="organization" />, true)}
      </div>
      <div className="row2">
        {field('email', 'formEmail', <input {...a11y('email')} type="email" autoComplete="email" inputMode="email" required />)}
        {field(
          'type',
          'formType',
          <select {...a11y('type')}>
            <option value="pfe">{t('typePfe')}</option>
            <option value="job">{t('typeJob')}</option>
            <option value="collaboration">{t('typeCollab')}</option>
            <option value="other">{t('typeOther')}</option>
          </select>,
        )}
      </div>
      {field('subject', 'formSubject', <input {...a11y('subject')} type="text" required />)}
      {field('message', 'formMessage', <textarea {...a11y('message')} rows={6} required />)}

      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" ref={honeypot} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div aria-live="polite">
        {status === 'sent' && (
          <p className="alert alert--ok" role="status"><CheckCircle2 size={18} aria-hidden="true" />{t('formSuccess')}</p>
        )}
        {status === 'error' && (
          <p className="alert alert--err" role="alert">
            <AlertCircle size={18} aria-hidden="true" />
            <span>{t('formError')} <a href={`mailto:${site.email}`}>{site.email}</a></span>
          </p>
        )}
      </div>

      <button type="submit" className="btn btn--primary" disabled={status === 'sending' || !configured} style={{ justifySelf: 'start' }}>
        <Send size={18} aria-hidden="true" /> {status === 'sending' ? t('formSending') : t('formSend')}
      </button>
      <p id="form-privacy" className="note">{t('formPrivacy')}</p>
    </form>
  );
}

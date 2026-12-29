import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { site } from '../config/site';
import type { UIKey } from '../content/ui';
import { track } from '../lib/analytics';
import { EMPTY, LIMITS, TYPES, buildSubject, validate, type Errors, type OpportunityType, type Values } from '../lib/contact';

const TYPE_LABEL: Record<OpportunityType, UIKey> = { pfe: 'typePfe', job: 'typeJob', collaboration: 'typeCollab', other: 'typeOther' };

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Abort a request that hangs (bad network) so the visitor is never stuck on "Sending…". */
const TIMEOUT_MS = 15000;

type FormspreeError = { field?: string; code?: string };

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
    // A new message starts: the previous confirmation no longer applies.
    if (status === 'sent') setStatus('idle');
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
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(`https://formspree.io/f/${encodeURIComponent(formspreeId)}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          opportunity: values.type,
          message: values.message.trim(),
          // Subject generated from the form, and the address "Reply" answers to.
          _subject: buildSubject(values),
          _replyto: values.email.trim(),
          // Formspree's own honeypot check (always empty for humans).
          _gotcha: '',
        }),
      });
      if (!res.ok) {
        // Formspree explains rejections as { errors: [{ field, code }] }.
        const data = (await res.json().catch(() => ({}))) as { errors?: FormspreeError[] };
        if (data.errors?.some((x) => x.field === 'email' || x.code === 'TYPE_EMAIL')) {
          setErrors({ email: 'errEmail' });
          document.getElementById('f-email')?.focus();
        }
        throw new Error(`HTTP ${res.status}`);
      }
      setStatus('sent');
      setValues(EMPTY);
      startedAt.current = Date.now();
      track('contact-submit-success');
    } catch {
      setStatus('error');
      track('contact-submit-error');
    } finally {
      clearTimeout(timer);
    }
  }

  const sending = status === 'sending';

  const field = (k: keyof Values, label: UIKey, input: React.ReactNode) => (
    <div className={`field field--${k}`}>
      <label htmlFor={`f-${k}`}>{t(label)}</label>
      {input}
      {errors[k] && <span className="err" id={`e-${k}`}>{t(errors[k]!)}</span>}
    </div>
  );

  const a11y = (k: keyof Values) => ({
    id: `f-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    readOnly: sending || undefined,
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `e-${k}` : undefined,
    maxLength: LIMITS[k],
  });

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-describedby="form-privacy" aria-busy={sending}>
      {!configured && (
        <p className="alert alert--info" role="note">
          <Info size={18} aria-hidden="true" />
          <span>{t('formNotConfigured')} <a href={`mailto:${site.email}`}>{site.email}</a></span>
        </p>
      )}
      <div className="row2">
        {field('name', 'formName', <input {...a11y('name')} type="text" autoComplete="name" required />)}
        {field('email', 'formEmail', <input {...a11y('email')} type="email" autoComplete="email" inputMode="email" required />)}
      </div>
      <fieldset className="field field--type" disabled={sending}>
        <legend>{t('formType')}</legend>
        <div className="seg">
          {TYPES.map((k) => (
            <label key={k} className="seg-opt">
              <input type="radio" name="type" value={k} checked={values.type === k} onChange={set('type')} />
              <span>{t(TYPE_LABEL[k])}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {field('message', 'formMessage', <textarea {...a11y('message')} rows={4} required />)}

      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" ref={honeypot} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-live" aria-live="polite">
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

      <div className="form-foot">
        <button type="submit" className="btn btn--primary" disabled={sending || !configured}>
          {sending ? <Loader2 size={18} className="spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
          {sending ? t('formSending') : t('formSend')}
        </button>
        <p id="form-privacy" className="note">{t('formPrivacy')}</p>
      </div>
    </form>
  );
}

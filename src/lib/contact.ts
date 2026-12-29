import type { UIKey } from '../content/ui';

export type Values = { name: string; company: string; email: string; type: string; subject: string; message: string };
export type Errors = Partial<Record<keyof Values, UIKey>>;

export const EMPTY: Values = { name: '', company: '', email: '', type: 'pfe', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const LIMITS: Record<keyof Values, number> = { name: 100, company: 120, email: 160, type: 20, subject: 150, message: 5000 };

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'errRequired';
  if (!v.email.trim()) e.email = 'errRequired';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'errEmail';
  if (!v.subject.trim()) e.subject = 'errRequired';
  if (!v.message.trim()) e.message = 'errRequired';
  else if (v.message.trim().length < 20) e.message = 'errShort';
  (Object.keys(LIMITS) as (keyof Values)[]).forEach((k) => {
    if (v[k].length > LIMITS[k]) e[k] = 'errLong';
  });
  return e;
}


import type { UIKey } from '../content/ui';

export type Values = { name: string; email: string; type: string; message: string };
export type Errors = Partial<Record<keyof Values, UIKey>>;

export const TYPES = ['pfe', 'job', 'collaboration', 'other'] as const;
export type OpportunityType = (typeof TYPES)[number];

export const EMPTY: Values = { name: '', email: '', type: 'pfe', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const LIMITS: Record<keyof Values, number> = { name: 100, email: 160, type: 20, message: 5000 };

/** Fixed English labels so every message lands in the inbox with the same, filterable subject. */
const SUBJECT_LABEL: Record<OpportunityType, string> = {
  pfe: 'PFE Internship',
  job: 'Job Opportunity',
  collaboration: 'Collaboration',
  other: 'Message',
};

/** Subject generated from the form: "[Portfolio] PFE Internship — Ada Recruiter". */
export function buildSubject(v: Values): string {
  const label = SUBJECT_LABEL[v.type as OpportunityType] ?? SUBJECT_LABEL.other;
  return `[Portfolio] ${label} — ${v.name.trim()}`;
}

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'errRequired';
  if (!v.email.trim()) e.email = 'errRequired';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'errEmail';
  if (!(TYPES as readonly string[]).includes(v.type)) e.type = 'errRequired';
  if (!v.message.trim()) e.message = 'errRequired';
  else if (v.message.trim().length < 20) e.message = 'errShort';
  (Object.keys(LIMITS) as (keyof Values)[]).forEach((k) => {
    if (v[k].length > LIMITS[k]) e[k] = 'errLong';
  });
  return e;
}

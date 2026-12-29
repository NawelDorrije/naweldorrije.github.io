import { describe, expect, it } from 'vitest';
import { projects, categories } from '../content/projects';
import { experience } from '../content/experience';
import { education } from '../content/education';
import { certifications, hedera, training } from '../content/credentials';
import { skillDomains, techNotes } from '../content/skills';
import { about, facts, heroTech } from '../content/profile';
import { tech, type TechId } from '../content/tech';
import { ui } from '../content/ui';
import { usageOf } from '../lib/usage';
import { site } from '../config/site';

const allContent = { projects, experience, education, certifications, hedera, training, skillDomains, techNotes, about, facts, ui };

/** Collect every string inside a value, recursively. */
function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out));
  return out;
}

/** Every {en, fr} pair must be filled in both languages. */
function checkLocalized(v: unknown, path: string, issues: string[]) {
  if (!v || typeof v !== 'object') return;
  if (Array.isArray(v)) return v.forEach((x, i) => checkLocalized(x, `${path}[${i}]`, issues));
  const o = v as Record<string, unknown>;
  if ('en' in o && 'fr' in o) {
    const en = o.en, fr = o.fr;
    if (Array.isArray(en) || Array.isArray(fr)) {
      if (!Array.isArray(en) || !Array.isArray(fr) || en.length !== fr.length) issues.push(`${path}: lists differ in length`);
    } else if (typeof en !== 'string' || typeof fr !== 'string' || !en.trim() || !fr.trim()) {
      issues.push(`${path}: missing translation`);
    }
    return;
  }
  Object.entries(o).forEach(([k, x]) => checkLocalized(x, `${path}.${k}`, issues));
}

describe('content integrity', () => {
  it('has every text in English and French', () => {
    const issues: string[] = [];
    checkLocalized(allContent, 'content', issues);
    expect(issues).toEqual([]);
  });

  it('uses typographic apostrophes in French', () => {
    const fr: string[] = [];
    const collect = (v: unknown): void => {
      if (!v || typeof v !== 'object') return;
      if (Array.isArray(v)) return v.forEach(collect);
      const o = v as Record<string, unknown>;
      if ('fr' in o) strings(o.fr, fr);
      Object.entries(o).forEach(([k, x]) => { if (k !== 'fr') collect(x); });
    };
    collect(allContent);
    expect(fr.length).toBeGreaterThan(50);
    expect(fr.filter((s) => /\p{L}'\p{L}/u.test(s))).toEqual([]);
  });

  it('never contains IP addresses or CIDR ranges (confidentiality)', () => {
    const ipv4 = /\b(?:\d{1,3}\.){3}\d{1,3}(?:\/\d{1,2})?\b/;
    const leaks = strings(allContent).filter((s) => ipv4.test(s));
    expect(leaks).toEqual([]);
  });

  it('keeps the RIF case study qualitative — no figures or metrics', () => {
    const rif = projects.find((p) => p.id === 'private-cloud-ha')!;
    const { period, start, end, ...rest } = rif;
    void period; void start; void end;
    const withDigits = strings(rest).filter((s) => /\d/.test(s));
    expect(withDigits).toEqual([]);
  });

  it('keeps the Komutel experience and project free of company figures', () => {
    const k = experience.find((e) => e.id === 'komutel')!;
    const proj = projects.find((p) => p.id === 'komutel-attendance')!;
    expect(k.projectId).toBe(proj.id);
    const { period, start, end, ...rest } = proj;
    void period; void start; void end;
    const withDigits = strings({ context: k.context, missions: k.missions, rest }).filter((s) => /\d/.test(s));
    expect(withDigits).toEqual([]);
    expect(k.missions.en).toHaveLength(k.missions.fr.length);
    expect(proj.repo.status).toBe('private');
  });

  it('references only known technologies', () => {
    const known = new Set(Object.keys(tech));
    const used: string[] = [
      ...projects.flatMap((p) => [...p.stack, ...(p.evidence ? [...p.evidence.arch, ...p.evidence.cv, ...p.evidence.repo] : [])]),
      ...experience.flatMap((e) => e.stack),
      ...skillDomains.flatMap((d) => d.tech),
      ...heroTech,
    ];
    expect(used.filter((id) => !known.has(id))).toEqual([]);
  });

  it('lists every evidence technology in the project stack', () => {
    for (const p of projects.filter((x) => x.evidence)) {
      const all = [...p.evidence!.arch, ...p.evidence!.cv, ...p.evidence!.repo];
      expect(all.filter((id) => !p.stack.includes(id))).toEqual([]);
    }
  });

  it('derives skill usages only from written projects and experiences', () => {
    for (const id of Object.keys(tech) as TechId[]) {
      for (const u of usageOf(id)) {
        if (u.kind === 'project') expect(projects.find((p) => p.id === u.id)?.stack).toContain(id);
        else expect(experience.find((e) => e.id === u.id)?.stack).toContain(id);
      }
    }
  });

  it('orders projects from most recent to oldest', () => {
    expect(projects.map((p) => p.id)).toEqual(['jenkins-cicd', 'private-cloud-ha', 'tunisiahub-cloud', 'komutel-attendance', 'studar', 'createch-microservices']);
    for (const p of projects) {
      expect(p.start).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
      expect(p.end >= p.start).toBe(true);
      // the machine-readable end year must match the displayed period
      expect(p.period.en).toContain(p.end.slice(0, 4));
    }
  });

  it('uses unique ids and valid categories', () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    const cats = new Set(categories.map((c) => c.id));
    projects.forEach((p) => p.categories.forEach((c) => expect(cats.has(c)).toBe(true)));
    experience.filter((e) => e.projectId).forEach((e) => expect(ids).toContain(e.projectId));
  });

  it('links only to HTTPS verification pages', () => {
    for (const c of [...certifications, ...hedera, ...training]) expect(c.verifyUrl).toMatch(/^https:\/\//);
    // Hedera certificates link to the issuer's certificate server, newest first.
    expect(hedera.map((c) => c.id)).toEqual(['hedera-hcda', 'hedera-hcf', 'hedera-hbf']);
    for (const c of hedera) expect(c.verifyUrl).toMatch(/^https:\/\/certs\.hashgraphdev\.com\//);
    for (const p of projects) if (p.repo.status === 'public') expect(p.repo.url).toMatch(/^https:\/\/github\.com\/NawelDorrije\//);
  });

  it('does not link repositories that are not safe to share', () => {
    const hidden = ['tunisiahub-cloud', 'studar', 'private-cloud-ha'];
    for (const id of hidden) expect(projects.find((p) => p.id === id)?.repo.status).not.toBe('public');
  });

  it('privacy notice matches the analytics actually configured', () => {
    const { en, fr } = ui.privacyBody;
    if (site.goatcounterCode) {
      expect(en).toContain('GoatCounter');
      expect(fr).toContain('GoatCounter');
    } else {
      expect(en).not.toContain('GoatCounter');
      expect(fr).not.toContain('GoatCounter');
    }
    for (const text of [en, fr]) expect(text).toMatch(/cookie/i);
  });
});

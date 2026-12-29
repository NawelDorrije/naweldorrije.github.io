import { projects } from '../content/projects';
import { experience } from '../content/experience';
import type { TechId } from '../content/tech';
import type { L } from '../i18n/types';

export type Usage = { kind: 'project' | 'experience'; id: string; label: L; projectId?: string };

/**
 * Where each technology was used — derived only from the written content
 * of projects and experiences, so the Skills section can never claim
 * an association that the case studies do not support.
 */
export function usageOf(id: TechId): Usage[] {
  const fromProjects: Usage[] = projects
    .filter((p) => p.stack.includes(id))
    .map((p) => ({ kind: 'project', id: p.id, label: shortTitle(p.title), projectId: p.id }));

  const linked = new Set(fromProjects.map((u) => u.projectId));
  const fromExperience: Usage[] = experience
    .filter((e) => e.stack.includes(id) && !(e.projectId && linked.has(e.projectId)))
    .map((e) => ({ kind: 'experience', id: e.id, label: { en: e.company, fr: e.company }, projectId: e.projectId }));

  return [...fromProjects, ...fromExperience];
}

/** "TunisiaHub — Cloud-Native …" → "TunisiaHub" for compact chips. */
function shortTitle(title: L): L {
  const cut = (s: string) => s.split(' — ')[0] ?? s;
  return { en: cut(title.en), fr: cut(title.fr) };
}

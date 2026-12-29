import type { L } from '../i18n/types';
import type { TechId } from './tech';

// Skills are grouped by domain — no levels, no percentages.
// The projects/experiences where each technology was used are derived
// automatically from projects.ts and experience.ts (see lib/usage.ts),
// so an association can only exist if it is written in that content.

export type SkillDomain = { id: string; label: L; tech: TechId[] };

export const skillDomains: SkillDomain[] = [
  {
    id: 'cloud',
    label: { en: 'Cloud & Infrastructure', fr: 'Cloud & Infrastructure' },
    tech: ['openstack', 'aws'],
  },
  {
    id: 'iac',
    label: { en: 'Infrastructure as Code', fr: 'Infrastructure as Code' },
    tech: ['terraform', 'ansible'],
  },
  {
    id: 'containers',
    label: { en: 'Containers & Orchestration', fr: 'Conteneurs & Orchestration' },
    tech: ['docker', 'compose', 'kubernetes', 'helm'],
  },
  {
    id: 'cicd',
    label: { en: 'CI/CD & Version Control', fr: 'CI/CD & Gestion de versions' },
    tech: ['git', 'github', 'githubactions', 'jenkins', 'gitea'],
  },
  {
    id: 'observability',
    label: { en: 'Monitoring & Observability', fr: 'Monitoring & Observabilité' },
    tech: ['prometheus', 'grafana'],
  },
  {
    id: 'systems',
    label: { en: 'Systems, Networking & Security', fr: 'Systèmes, Réseau & Sécurité' },
    tech: ['linux', 'ubuntu', 'ssh', 'bastion', 'keepalived', 'nginx', 'keycloak', 'powershell'],
  },
  {
    id: 'dev',
    label: { en: 'Development & Data', fr: 'Développement & Données' },
    tech: ['java', 'springboot', 'angular', 'typescript', 'react', 'node', 'express', 'restapi', 'postman', 'calendarific', 'symfony', 'python', 'mysql', 'sql', 'firebase', 'powerbi'],
  },
];

/** Short notes shown next to a technology when they add necessary context. */
export const techNotes: Partial<Record<TechId, L>> = {
  aws: { en: 'AWS Academy — fundamentals', fr: 'AWS Academy — connaissances fondamentales' },
  githubactions: { en: "This portfolio's CI/CD pipeline", fr: 'Pipeline CI/CD de ce portfolio' },
};

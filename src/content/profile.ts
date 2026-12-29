import type { L } from '../i18n/types';
import type { TechId } from './tech';

export const about: L = {
  en: "I'm a final-year Computer Engineering student at ESPRIT, specialising in Cloud Computing (ARCTIC). Passionate about Cloud infrastructure, DevOps and automation, I enjoy building reliable, scalable and secure environments using modern technologies. My background in software development helps me understand the complete application lifecycle, from development to deployment and monitoring. I'm currently looking for a six-month PFE internship starting in January 2027.",
  fr: 'Élève ingénieure en dernière année d’informatique à ESPRIT, spécialisée en Cloud Computing (ARCTIC). Passionnée par l’infrastructure Cloud, le DevOps et l’automatisation, j’aime concevoir des environnements fiables, évolutifs et sécurisés avec des technologies modernes. Mon expérience en développement logiciel m’aide à comprendre tout le cycle de vie d’une application, du développement au déploiement et au monitoring. Je recherche actuellement un stage PFE de six mois à partir de janvier 2027.',
};

/** Quick facts shown beside the About text. */
export const facts: { label: L; value: L }[] = [
  { label: { en: 'School', fr: 'École' }, value: { en: 'ESPRIT · Cloud Computing (ARCTIC)', fr: 'ESPRIT · Cloud Computing (ARCTIC)' } },
  { label: { en: 'Experience', fr: 'Expérience' }, value: { en: '3 internships · Cloud, DevOps & Full Stack', fr: '3 stages · Cloud, DevOps & Full Stack' } },
  { label: { en: 'Availability', fr: 'Disponibilité' }, value: { en: '6-month PFE · from January 2027', fr: 'PFE de 6 mois · dès janvier 2027' } },
  { label: { en: 'Based in', fr: 'Basée à' }, value: { en: 'Tunis, Tunisia', fr: 'Tunis, Tunisie' } },
  { label: { en: 'Languages', fr: 'Langues' }, value: { en: 'Arabic (native) · French & English (intermediate)', fr: 'Arabe (maternelle) · Français & anglais (intermédiaire)' } },
];

/** Technologies orbiting the portrait in the hero (order = placement around the photo). */
export const heroTech: TechId[] = ['terraform', 'openstack', 'ansible', 'kubernetes', 'docker', 'jenkins', 'linux', 'grafana'];

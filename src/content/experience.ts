import type { L, LList } from '../i18n/types';
import type { TechId } from './tech';

export type Experience = {
  id: string;
  company: string;
  /** Initials shown in the organisation badge (no official logo with clear reuse terms was found). */
  mark: string;
  /** Optional official logo (in /public/logos) — only if its use is authorised. */
  logo?: string;
  role: L;
  place: L;
  period: L;
  /** One-line context: the organisation and the problem addressed. */
  context?: L;
  missions: LList;
  stack: TechId[];
  /** Related case study, if any. */
  projectId?: string;
};

// Content taken from the CV, and for Komutel from the internship report —
// no added missions or results, nothing confidential (no device names,
// people, figures or screenshots from the companies).
export const experience: Experience[] = [
  {
    id: 'rif',
    company: 'RIF Tunisie',
    mark: 'RIF',
    role: { en: 'DevOps / Cloud Engineer Intern', fr: 'Stagiaire DevOps / Cloud Engineer' },
    place: { en: 'Remote', fr: 'À distance' },
    period: { en: 'Jul – Aug 2026', fr: 'Juil. – août 2026' },
    missions: {
      en: [
        'Automated OpenStack provisioning with Terraform and VM / service configuration with Ansible — versioned and reproducible.',
        'Secured and centralised SSH access through a bastion (ProxyJump), limiting Floating IP usage.',
        'Designed a primary / backup high-availability architecture with automated failover and failback.',
        'Contributed, as part of the team, to an Nginx reverse proxy exposing applications hosted on private VMs.',
      ],
      fr: [
        'Automatisé le provisionnement OpenStack avec Terraform et la configuration des VM et des services avec Ansible, de façon versionnée et reproductible.',
        'Sécurisé et centralisé les accès SSH via un bastion (ProxyJump), en limitant l’usage des Floating IP.',
        'Conçu une architecture haute disponibilité Primary / Backup avec failover et failback automatisés.',
        'Contribué, en équipe, à un reverse proxy Nginx exposant des applications hébergées sur des VM privées.',
      ],
    },
    stack: ['openstack', 'terraform', 'ansible', 'bastion', 'keepalived', 'nginx'],
    projectId: 'private-cloud-ha',
  },
  {
    id: 'komutel',
    company: 'Komutel Tunisie',
    mark: 'KT',
    role: { en: 'Full-Stack Developer Intern', fr: 'Stagiaire développeuse full stack' },
    place: { en: 'Tunis', fr: 'Tunis' },
    period: { en: 'Jul – Aug 2025', fr: 'Juil. – août 2025' },
    context: {
      en: 'Tunisian development office of Komutel, a Versaterm Public Safety company specialised in telecommunications and interoperability.',
      fr: 'Bureau de développement tunisien de Komutel, société du groupe Versaterm Public Safety spécialisée dans les télécommunications et l’interopérabilité.',
    },
    missions: {
      en: [
        'Digitalised HR attendance follow-up: designed and built a full-stack web application that replaces manual processing of time-clock exports.',
        'Gathered and prioritised requirements with the HR team and modelled the system in UML before implementation.',
        'Delivered the React interface, the Node.js / Express REST API and the MySQL database in short Agile iterations, with progress notes and prototype demos.',
      ],
      fr: [
        'Digitalisé le suivi des présences RH : conçu et développé une application web full stack qui remplace le traitement manuel des exports de pointage.',
        'Recueilli et priorisé les besoins avec le service RH et modélisé le système en UML avant l’implémentation.',
        'Livré l’interface React, l’API REST Node.js / Express et la base MySQL par courtes itérations Agile, avec notes d’avancement et démonstrations du prototype.',
      ],
    },
    stack: ['react', 'node', 'express', 'mysql', 'git', 'github', 'scrum'],
    projectId: 'komutel-attendance',
  },
  {
    id: 'createch',
    company: 'Createch',
    mark: 'CR',
    role: { en: 'Final-Year Intern (Bachelor’s degree)', fr: 'Stage de fin d’études (Licence)' },
    place: { en: 'Bardo, Tunis', fr: 'Bardo, Tunis' },
    period: { en: 'Feb – May 2024', fr: 'Févr. – mai 2024' },
    missions: {
      en: [
        'Built, as a pair, a project-management platform with a Spring Boot microservices architecture and Angular.',
        'Secured authentication and access with Keycloak, and produced Power BI dashboards.',
      ],
      fr: [
        'Réalisé en binôme une plateforme de gestion de projets en architecture microservices avec Spring Boot et Angular.',
        'Sécurisé l’authentification et les accès avec Keycloak et réalisé des tableaux de bord Power BI.',
      ],
    },
    stack: ['springboot', 'angular', 'keycloak', 'powerbi'],
    projectId: 'createch-microservices',
  },
];

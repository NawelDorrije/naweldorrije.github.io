import type { L, LList } from '../i18n/types';
import type { TechId } from './tech';

export type Experience = {
  id: string;
  company: string;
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
    role: { en: 'DevOps / Cloud Engineer Intern', fr: 'Stagiaire DevOps / Cloud Engineer' },
    place: { en: 'Remote', fr: 'À distance' },
    period: { en: 'Jul – Aug 2026', fr: 'Juil. – août 2026' },
    missions: {
      en: [
        'Automated the provisioning of an OpenStack cloud infrastructure with Terraform — versioned and reproducible.',
        'Automated VM and service configuration with Ansible.',
        'Secured and centralised SSH access through a bastion (ProxyJump), limiting Floating IP usage.',
        'Designed a primary / backup high-availability architecture with automated failover and failback.',
        'Contributed, as part of the team, to an Nginx reverse proxy exposing applications hosted on private VMs.',
      ],
      fr: [
        'Automatisé le provisionnement d’une infrastructure cloud OpenStack avec Terraform, versionnée et reproductible.',
        'Automatisé la configuration des VM et des services avec Ansible.',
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
    role: { en: 'Full-Stack Developer Intern', fr: 'Stagiaire développeuse full stack' },
    place: { en: 'Tunis', fr: 'Tunis' },
    period: { en: 'Jul – Aug 2025', fr: 'Juil. – août 2025' },
    context: {
      en: 'Tunisian development office of Komutel, a Versaterm Public Safety company specialised in telecommunications and interoperability. The HR team only had raw exports from a biometric time clock, so attendance statistics were compiled by hand.',
      fr: 'Bureau de développement tunisien de Komutel, société du groupe Versaterm Public Safety spécialisée dans les télécommunications et l’interopérabilité. Le service RH ne disposait que d’exports bruts d’une pointeuse biométrique : les statistiques de présence étaient calculées à la main.',
    },
    missions: {
      en: [
        'Gathered and prioritised requirements with the HR team, modelled the system in UML (use-case and class diagrams) and delivered in short Agile iterations, with progress notes and prototype demos.',
        'Built a Node.js / Express REST API on MySQL that imports staff and entry / exit event files and keeps employee records in sync; tested the endpoints with Postman.',
        'Developed a React dashboard with global and per-employee indicators — attendance rate, hours worked, absences and late arrivals — with interactive charts and employee search.',
        'Made the calculations reliable with configurable work schedules (standard, summer, Ramadan) and the Calendarific API, which excludes Tunisian public holidays automatically.',
        'Secured administrator access (sign-in, password change and reset) and versioned the code with Git on GitHub.',
      ],
      fr: [
        'Recueilli et priorisé les besoins avec le service RH, modélisé le système en UML (cas d’utilisation, classes) et livré par courtes itérations Agile, avec notes d’avancement et démonstrations du prototype.',
        'Développé une API REST Node.js / Express sur MySQL qui importe les fichiers du personnel et des événements d’entrée / sortie et synchronise les données des employés ; endpoints testés avec Postman.',
        'Réalisé un tableau de bord React avec des indicateurs globaux et par employé — taux de présence, heures travaillées, absences et retards — avec graphiques interactifs et recherche d’employé.',
        'Fiabilisé les calculs grâce au paramétrage des horaires (standard, été, ramadan) et à l’API Calendarific, qui exclut automatiquement les jours fériés tunisiens.',
        'Sécurisé l’accès administrateur (connexion, changement et réinitialisation du mot de passe) et versionné le code avec Git sur GitHub.',
      ],
    },
    stack: ['react', 'node', 'mysql', 'git', 'github', 'scrum'],
  },
  {
    id: 'createch',
    company: 'Createch',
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

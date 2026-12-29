import type { L, LList } from '../i18n/types';
import type { TechId } from './tech';

export type Category = 'cloud' | 'devops' | 'iac' | 'automation' | 'fullstack';

export const categories: { id: Category; label: L }[] = [
  { id: 'cloud', label: { en: 'Cloud', fr: 'Cloud' } },
  { id: 'devops', label: { en: 'DevOps', fr: 'DevOps' } },
  { id: 'iac', label: { en: 'Infrastructure as Code', fr: 'Infrastructure as Code' } },
  { id: 'automation', label: { en: 'Automation', fr: 'Automatisation' } },
  { id: 'fullstack', label: { en: 'Full Stack', fr: 'Full Stack' } },
];

export type Repo =
  | { status: 'public'; url: string; slug: string }
  /** Never published (company / pair project). */
  | { status: 'private' }
  /** Exists but kept off the site until it is safe to share. */
  | { status: 'pending' };

export type Project = {
  id: string;
  featured: boolean;
  categories: Category[];
  title: L;
  subtitle: L;
  period: L;
  /** Real dates (YYYY-MM) used to sort projects from most recent to oldest. */
  start: string;
  end: string;
  summary: L;
  context: L;
  solution: LList;
  /** Diagram component key in components/diagrams. */
  diagram?: 'rif' | 'tunisiahub' | 'jenkins' | 'createch';
  stack: TechId[];
  /** Optional split of the stack by source of evidence. */
  evidence?: { arch: TechId[]; cv: TechId[]; repo: TechId[] };
  contributions: LList;
  /** Shown instead of / in addition to contributions when the work was collective. */
  teamNote?: L;
  teamWork?: LList;
  outcomes?: LList;
  skills: LList;
  repo: Repo;
};

// ─────────────────────────────────────────────────────────────
// To add a project: copy one entry, give it a unique id, and fill
// both languages. Technologies must exist in tech.ts. Only state
// facts you can back up — the content tests reject IP addresses.
// ─────────────────────────────────────────────────────────────

const projectList: Project[] = [
  {
    id: 'private-cloud-ha',
    featured: true,
    categories: ['cloud', 'iac', 'automation'],
    title: { en: 'Private Cloud Automation & High Availability', fr: 'Automatisation et haute disponibilité d’un cloud privé' },
    subtitle: { en: 'Engineering Internship — RIF Tunisia', fr: 'Stage ingénieur — RIF Tunisie' },
    period: { en: 'Jul – Aug 2026 · Remote', fr: 'Juil. – août 2026 · À distance' },
    start: '2026-07',
    end: '2026-08',
    summary: {
      en: 'Automated an existing OpenStack private cloud, centralised access through a bastion and made that access highly available with automatic failover and failback.',
      fr: 'Automatisation d’un cloud privé OpenStack existant, centralisation des accès via un bastion et haute disponibilité de cet accès avec failover et failback automatiques.',
    },
    context: {
      en: 'An existing OpenStack private cloud where virtual machines were exposed individually, access was spread across many entry points and routine operations were manual. The goal: automate, centralise access, optimise Floating IP usage and keep access available when a component fails.',
      fr: 'Un cloud privé OpenStack existant où les machines virtuelles étaient exposées individuellement, les accès dispersés et les opérations courantes manuelles. Objectif : automatiser, centraliser les accès, optimiser l’usage des Floating IP et garantir l’accès en cas de panne.',
    },
    solution: {
      en: [
        'Infrastructure provisioned as code with Terraform: instances, ports and security groups.',
        'Server configuration automated with Ansible playbooks and roles.',
        'A bastion host as the single SSH entry point, with ProxyJump access to private VMs.',
        'Progressive migration of existing VMs behind the bastion, releasing unneeded Floating IPs.',
        'Primary / backup bastions: Keepalived (VRRP) moves a virtual IP and the public IP follows the active node.',
        'An automated test that triggers failover and failback and checks SSH access at each step.',
      ],
      fr: [
        'Infrastructure provisionnée en code avec Terraform : instances, ports et groupes de sécurité.',
        'Configuration des serveurs automatisée avec des playbooks et rôles Ansible.',
        'Un bastion comme point d’entrée SSH unique, avec accès aux VM privées via ProxyJump.',
        'Migration progressive des VM existantes derrière le bastion et libération des Floating IP inutiles.',
        'Bastions primaire / secours : Keepalived (VRRP) déplace une IP virtuelle et l’IP publique suit le nœud actif.',
        'Un test automatisé qui déclenche failover et failback et vérifie l’accès SSH à chaque étape.',
      ],
    },
    diagram: 'rif',
    stack: ['openstack', 'terraform', 'ansible', 'bastion', 'ssh', 'keepalived', 'ubuntu', 'powershell', 'nginx', 'git', 'scrum'],
    contributions: {
      en: [
        'Terraform code for the bastion, its security groups and the integration of existing VMs.',
        'Reusable Terraform template to deploy new private VMs behind the bastion.',
        'Bastion high availability with Keepalived and automatic public IP reassociation.',
        'Automated failover / failback test script.',
        'Project documentation.',
      ],
      fr: [
        'Code Terraform du bastion, de ses groupes de sécurité et de l’intégration des VM existantes.',
        'Template Terraform réutilisable pour déployer de nouvelles VM privées derrière le bastion.',
        'Haute disponibilité du bastion avec Keepalived et réassociation automatique de l’IP publique.',
        'Script de test automatisé du failover / failback.',
        'Documentation du projet.',
      ],
    },
    teamWork: {
      en: ['Nginx reverse proxy with HTTPS, exposing applications hosted on private VMs.'],
      fr: ['Reverse proxy Nginx en HTTPS, exposant les applications hébergées sur les VM privées.'],
    },
    outcomes: {
      en: [
        'Fewer public IPs and a smaller attack surface.',
        'Reproducible, versioned deployments.',
        'Centralised and controlled administrator access.',
        'Failover and failback validated by automated tests.',
      ],
      fr: [
        'Moins d’IP publiques et une surface d’attaque réduite.',
        'Des déploiements reproductibles et versionnés.',
        'Un accès administrateur centralisé et maîtrisé.',
        'Failover et failback validés par des tests automatisés.',
      ],
    },
    skills: {
      en: ['OpenStack networking & security groups', 'Infrastructure as Code', 'High-availability design', 'Test automation', 'Scrum delivery'],
      fr: ['Réseau OpenStack & groupes de sécurité', 'Infrastructure as Code', 'Conception haute disponibilité', 'Automatisation des tests', 'Livraison en Scrum'],
    },
    repo: { status: 'private' },
  },

  {
    id: 'tunisiahub-cloud',
    featured: true,
    categories: ['cloud', 'devops', 'fullstack'],
    title: { en: 'TunisiaHub — Cloud-Native Deployment on a Private OpenStack Cloud', fr: 'TunisiaHub — Déploiement cloud-native sur un cloud privé OpenStack' },
    subtitle: { en: 'Integrated Project — ESPRIT · Team project', fr: 'Projet intégré — ESPRIT · Projet d’équipe' },
    period: { en: 'Oct 2025 – Jun 2026', fr: 'Oct. 2025 – juin 2026' },
    start: '2025-10',
    end: '2026-06',
    summary: {
      en: 'A tourism platform built as a team and deployed as containers on Kubernetes, running on a private OpenStack cloud.',
      fr: 'Une plateforme touristique développée en équipe et déployée en conteneurs sur Kubernetes, au-dessus d’un cloud privé OpenStack.',
    },
    context: {
      en: 'TunisiaHub brings travel services in Tunisia — accommodation, camping, carpooling and bookings — into one platform. The integrated project combined full-stack development with building the private cloud that hosts it.',
      fr: 'TunisiaHub réunit les services de voyage en Tunisie — hébergement, camping, covoiturage et réservations — dans une seule plateforme. Le projet intégré associait développement full stack et construction du cloud privé qui l’héberge.',
    },
    solution: {
      en: [
        'Private cloud on OpenStack: virtual networks and instances.',
        'Angular frontend, Spring Boot REST API and MySQL database, each in its own Docker container.',
        'Containers orchestrated with Kubernetes.',
        'Helm packaging, Ansible automation and Prometheus / Grafana monitoring (as stated in my CV).',
      ],
      fr: [
        'Cloud privé sur OpenStack : réseaux virtuels et instances.',
        'Frontend Angular, API REST Spring Boot et base MySQL, chacun dans son conteneur Docker.',
        'Conteneurs orchestrés avec Kubernetes.',
        'Packaging Helm, automatisation Ansible et monitoring Prometheus / Grafana (selon mon CV).',
      ],
    },
    diagram: 'tunisiahub',
    stack: ['openstack', 'kubernetes', 'docker', 'helm', 'ansible', 'prometheus', 'grafana', 'angular', 'springboot', 'java', 'typescript', 'mysql', 'git', 'github'],
    evidence: {
      arch: ['openstack', 'kubernetes', 'docker', 'angular', 'springboot', 'mysql'],
      cv: ['helm', 'ansible', 'prometheus', 'grafana'],
      repo: ['springboot', 'java', 'angular', 'typescript', 'mysql'],
    },
    teamNote: {
      en: 'The cloud and DevOps work was carried out by the project team. Only my individually verified code contributions are listed below.',
      fr: 'Le travail Cloud et DevOps a été réalisé par l’équipe du projet. Seules mes contributions de code vérifiées individuellement sont listées ci-dessous.',
    },
    contributions: {
      en: [
        'User module with CRUD operations (Spring Boot).',
        'Camping and spot management, with test cases.',
        'Reservation feature, with tests.',
        'Angular project setup and architecture, connected to the Spring Boot backend.',
        'Sensitive keys moved to environment variables.',
      ],
      fr: [
        'Module Utilisateur avec opérations CRUD (Spring Boot).',
        'Gestion des campings et des spots, avec cas de test.',
        'Fonctionnalité de réservation, avec tests.',
        'Mise en place et architecture du projet Angular, connecté au backend Spring Boot.',
        'Clés sensibles déplacées vers des variables d’environnement.',
      ],
    },
    skills: {
      en: ['Private cloud with OpenStack', 'Container orchestration', 'Full-stack development', 'Team delivery'],
      fr: ['Cloud privé avec OpenStack', 'Orchestration de conteneurs', 'Développement full stack', 'Travail en équipe'],
    },
    repo: { status: 'pending' },
  },

  {
    id: 'jenkins-cicd',
    featured: true,
    categories: ['devops', 'automation'],
    title: { en: 'CI/CD Pipeline with Jenkins & Docker', fr: 'Pipeline CI/CD avec Jenkins et Docker' },
    subtitle: { en: 'DevOps module — ESPRIT', fr: 'Module DevOps — ESPRIT' },
    period: { en: 'Sep 2026', fr: 'Sept. 2026' },
    start: '2026-09',
    end: '2026-09',
    summary: {
      en: 'Containerised a Spring Boot & Angular application and automated its build and deployment with Jenkins pipelines.',
      fr: 'Conteneurisation d’une application Spring Boot & Angular et automatisation de son build et de son déploiement avec des pipelines Jenkins.',
    },
    context: {
      en: 'A Spring Boot + Angular project-management application, provided as course material, had to be built, delivered and deployed automatically.',
      fr: 'Une application de gestion de projets Spring Boot + Angular, fournie comme support de cours, devait être construite, livrée et déployée automatiquement.',
    },
    solution: {
      en: [
        'Dockerfiles for the backend and the frontend.',
        'Docker Compose stack with MySQL, a health check and a dedicated network.',
        'CI pipeline: checkout, project-structure checks, Compose validation, image builds.',
        'CD pipeline: replace old containers, deploy, wait for a healthy database, smoke-test backend and frontend.',
      ],
      fr: [
        'Dockerfiles pour le backend et le frontend.',
        'Stack Docker Compose avec MySQL, health check et réseau dédié.',
        'Pipeline CI : checkout, contrôle de la structure, validation Compose, build des images.',
        'Pipeline CD : remplacement des anciens conteneurs, déploiement, attente d’une base saine, tests de fumée backend et frontend.',
      ],
    },
    diagram: 'jenkins',
    stack: ['jenkins', 'docker', 'compose', 'springboot', 'angular', 'mysql', 'linux', 'git', 'github'],
    contributions: {
      en: [
        'All containerisation work: Dockerfiles and Docker Compose stack.',
        'Jenkins CI and CD pipelines (Jenkinsfile, Jenkinsfile.ci, Jenkinsfile.cd).',
      ],
      fr: [
        'Toute la conteneurisation : Dockerfiles et stack Docker Compose.',
        'Pipelines Jenkins CI et CD (Jenkinsfile, Jenkinsfile.ci, Jenkinsfile.cd).',
      ],
    },
    teamNote: {
      en: 'The application code itself was provided by the instructor.',
      fr: 'Le code de l’application a été fourni par l’enseignant.',
    },
    skills: {
      en: ['Containerisation', 'Pipeline design', 'Deployment automation', 'Health checks'],
      fr: ['Conteneurisation', 'Conception de pipelines', 'Automatisation du déploiement', 'Health checks'],
    },
    repo: { status: 'public', url: 'https://github.com/NawelDorrije/DevOps-AppGestionDesProjets', slug: 'DevOps-AppGestionDesProjets' },
  },

  {
    id: 'createch-microservices',
    featured: false,
    categories: ['fullstack'],
    title: { en: 'Microservices Project Management Platform', fr: 'Plateforme de gestion de projets en microservices' },
    subtitle: { en: 'Bachelor’s final-year internship — Createch · Pair project', fr: 'Stage de fin d’études (Licence) — Createch · Projet en binôme' },
    period: { en: 'Feb – May 2024', fr: 'Févr. – mai 2024' },
    start: '2024-02',
    end: '2024-05',
    summary: {
      en: 'A project-management platform built in a pair, with Spring Boot microservices, an Angular frontend, Keycloak security and Power BI analytics.',
      fr: 'Une plateforme de gestion de projets réalisée en binôme, avec des microservices Spring Boot, un frontend Angular, la sécurité Keycloak et l’analyse Power BI.',
    },
    context: {
      en: 'The goal was to centralise project activities — planning, task coordination, resource management and performance follow-up — in one scalable platform.',
      fr: 'L’objectif était de centraliser les activités de projet — planification, coordination des tâches, gestion des ressources et suivi des performances — dans une plateforme évolutive.',
    },
    solution: {
      en: [
        'Two Spring Boot microservices — Project (sprints, features, tasks, risks) and Contact (project resources) — each with its own database.',
        'Angular interface consuming the REST APIs.',
        'Centralised authentication and roles with Keycloak (JWT).',
        'Power BI dashboards for project analytics.',
      ],
      fr: [
        'Deux microservices Spring Boot — Projet (sprints, fonctionnalités, tâches, risques) et Contact (ressources) — chacun avec sa base de données.',
        'Interface Angular consommant les API REST.',
        'Authentification et rôles centralisés avec Keycloak (JWT).',
        'Tableaux de bord Power BI pour l’analyse des projets.',
      ],
    },
    diagram: 'createch',
    stack: ['springboot', 'java', 'angular', 'keycloak', 'powerbi'],
    teamNote: {
      en: 'Built as a pair; the work is presented jointly.',
      fr: 'Réalisé en binôme ; le travail est présenté conjointement.',
    },
    contributions: { en: [], fr: [] },
    skills: {
      en: ['Microservices architecture', 'Identity & access management', 'Data visualisation'],
      fr: ['Architecture microservices', 'Gestion des identités et des accès', 'Visualisation de données'],
    },
    repo: { status: 'private' },
  },

  {
    id: 'studar',
    featured: false,
    categories: ['fullstack'],
    title: { en: 'StuDar — Student Housing & Furniture Platform', fr: 'StuDar — Plateforme logement et mobilier étudiant' },
    subtitle: { en: 'Integrated Project (PIDEV) — ESPRIT · Team project', fr: 'Projet intégré (PIDEV) — ESPRIT · Projet d’équipe' },
    period: { en: 'Oct 2024 – May 2025', fr: 'Oct. 2024 – mai 2025' },
    start: '2024-10',
    end: '2025-05',
    summary: {
      en: 'A web and desktop platform helping students find housing without agency fees, trade second-hand furniture and arrange its transport.',
      fr: 'Une plateforme web et desktop qui aide les étudiants à trouver un logement sans frais d’agence, à échanger du mobilier d’occasion et à organiser son transport.',
    },
    context: {
      en: 'Students looking for housing and furniture depend on costly intermediaries. StuDar connects students and owners directly, with built-in messaging.',
      fr: 'Les étudiants qui cherchent un logement et du mobilier dépendent d’intermédiaires coûteux. StuDar met directement en relation étudiants et propriétaires, avec une messagerie intégrée.',
    },
    solution: {
      en: [
        'Symfony web application (Twig) with a MySQL database.',
        'JavaFX desktop application.',
        'Housing listings and appointments, furniture marketplace, transport management and messaging.',
      ],
      fr: [
        'Application web Symfony (Twig) avec une base MySQL.',
        'Application desktop JavaFX.',
        'Annonces de logement et rendez-vous, marketplace de meubles, gestion du transport et messagerie.',
      ],
    },
    stack: ['symfony', 'javafx', 'mysql', 'stripe', 'git', 'github'],
    contributions: {
      en: [
        'Furniture marketplace module: listings, cart, orders and order tracking.',
        'Admin back office for furniture, with cash-on-delivery handling.',
        'Stripe payment integration.',
        'Email notifications to buyers and sellers, with PDF documents.',
        'Google sign-in and role-based access control.',
        'Integration of the team’s modules.',
      ],
      fr: [
        'Module marketplace de meubles : annonces, panier, commandes et suivi.',
        'Back office d’administration des meubles, avec paiement à la livraison.',
        'Intégration du paiement Stripe.',
        'Notifications email aux acheteurs et vendeurs, avec documents PDF.',
        'Connexion Google et contrôle d’accès par rôle.',
        'Intégration des modules de l’équipe.',
      ],
    },
    skills: {
      en: ['Web application development', 'Payment integration', 'Team integration'],
      fr: ['Développement d’applications web', 'Intégration de paiement', 'Intégration d’équipe'],
    },
    repo: { status: 'pending' },
  },
];

/** Most recent first (by end date, then start date) — same order in every language. */
export const projects: Project[] = [...projectList].sort(
  (a, b) => b.end.localeCompare(a.end) || b.start.localeCompare(a.start),
);

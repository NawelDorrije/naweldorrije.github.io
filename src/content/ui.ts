import type { L } from '../i18n/types';

/** Interface strings (labels, buttons, headings). Content lives in the other files of this folder. */
export const ui = {
  metaTitle: {
    en: 'Nawel Dorrije — Cloud & DevOps Engineering Student',
    fr: 'Nawel Dorrije — Élève ingénieure Cloud & DevOps',
  },
  metaDescription: {
    en: 'Portfolio of Nawel Dorrije, Cloud & DevOps engineering student at ESPRIT (Tunisia): OpenStack, Terraform, Ansible, Kubernetes, CI/CD. Open to a 6-month PFE internship from January 2027.',
    fr: 'Portfolio de Nawel Dorrije, élève ingénieure Cloud & DevOps à ESPRIT (Tunisie) : OpenStack, Terraform, Ansible, Kubernetes, CI/CD. Disponible pour un stage PFE de 6 mois dès janvier 2027.',
  },
  skip: { en: 'Skip to content', fr: 'Aller au contenu' },

  navHome: { en: 'Home', fr: 'Accueil' },
  navAbout: { en: 'About', fr: 'À propos' },
  navSkills: { en: 'Skills', fr: 'Compétences' },
  navProjects: { en: 'Projects', fr: 'Projets' },
  navExperience: { en: 'Experience', fr: 'Expérience' },
  navEducation: { en: 'Education', fr: 'Formation' },
  navContact: { en: 'Contact', fr: 'Contact' },
  navMenu: { en: 'Menu', fr: 'Menu' },
  navClose: { en: 'Close menu', fr: 'Fermer le menu' },
  langSwitch: { en: 'Afficher le site en français', fr: 'View the site in English' },
  themeToDark: { en: 'Switch to dark theme', fr: 'Passer au thème sombre' },
  themeToLight: { en: 'Switch to light theme', fr: 'Passer au thème clair' },
  logoHome: { en: 'Nawel Dorrije — back to top', fr: 'Nawel Dorrije — retour en haut' },

  heroStatus: { en: 'Open to PFE Opportunities — 2027', fr: 'Ouverte aux opportunités de PFE — 2027' },
  heroRole: { en: 'Cloud & DevOps Engineering Student', fr: 'Élève ingénieure Cloud & DevOps' },
  heroTagline: {
    en: 'Building Reliable, Scalable & Automated Infrastructure.',
    fr: 'Concevoir des infrastructures fiables, évolutives et automatisées.',
  },
  heroIntro: {
    en: 'Final-year engineering student at ESPRIT, specialising in Cloud Computing. Looking for a 6-month PFE internship from January 2027.',
    fr: 'Élève ingénieure en dernière année à ESPRIT, spécialité Cloud Computing. Je recherche un stage PFE de 6 mois à partir de janvier 2027.',
  },
  ctaProjects: { en: 'Explore My Projects', fr: 'Voir mes projets' },
  ctaCv: { en: 'Download CV', fr: 'Télécharger le CV' },
  ctaContact: { en: 'Contact Me', fr: 'Me contacter' },
  photoAlt: {
    en: 'Portrait of Nawel Dorrije, smiling, wearing glasses and a black blazer',
    fr: 'Portrait de Nawel Dorrije, souriante, portant des lunettes et un blazer noir',
  },

  kickerAbout: { en: 'Profile', fr: 'Profil' },
  kickerSkills: { en: 'Stack', fr: 'Stack technique' },
  kickerProjects: { en: 'Case studies', fr: 'Études de cas' },
  kickerExperience: { en: 'Career path', fr: 'Parcours professionnel' },
  kickerEducation: { en: 'Learning path', fr: 'Parcours académique' },
  kickerContact: { en: 'Get in touch', fr: 'Prendre contact' },
  aboutTitle: { en: 'About me', fr: 'À propos' },

  skillsTitle: { en: 'Technical skills', fr: 'Compétences techniques' },
  skillsIntro: {
    en: 'Grouped by domain. Select a domain, then see where each technology was used.',
    fr: 'Organisées par domaine. Choisissez un domaine pour voir où chaque technologie a été utilisée.',
  },
  usedIn: { en: 'Used in', fr: 'Utilisé dans' },
  skillsDomains: { en: 'Skill domains', fr: 'Domaines de compétences' },

  projectsTitle: { en: 'My Projects', fr: 'Mes projets' },
  projectsIntro: {
    en: 'A selection of academic and professional work, each presented as a short case study.',
    fr: 'Une sélection de travaux académiques et professionnels, chacun présenté comme une courte étude de cas.',
  },
  filterLabel: { en: 'Filter projects', fr: 'Filtrer les projets' },
  filterAll: { en: 'All', fr: 'Tous' },
  viewCase: { en: 'View case study', fr: "Voir l'étude de cas" },
  featured: { en: 'Featured', fr: 'À la une' },
  noProjects: { en: 'No project in this category yet.', fr: 'Aucun projet dans cette catégorie pour le moment.' },

  caseContext: { en: 'Context & goal', fr: 'Contexte et objectif' },
  caseGoals: { en: 'Objectives', fr: 'Objectifs' },
  caseSolution: { en: 'Solution', fr: 'Solution' },
  caseArchitecture: { en: 'Simplified architecture', fr: 'Architecture simplifiée' },
  caseDiagramSwipe: { en: '↔ Swipe sideways to see the whole diagram.', fr: '↔ Faites glisser horizontalement pour voir tout le schéma.' },
  caseDiagramNote: {
    en: 'Illustrative diagram — generic names, no real addresses.',
    fr: 'Schéma illustratif — noms génériques, aucune adresse réelle.',
  },
  caseStack: { en: 'Technologies', fr: 'Technologies' },
  diagramHint: { en: 'Hover, tap or tab to a component to see its role.', fr: 'Survolez, touchez ou parcourez un composant au clavier pour voir son rôle.' },
  diagramPlay: { en: 'Show the flow', fr: 'Voir le flux' },
  diagramStop: { en: 'Stop', fr: 'Arrêter' },
  caseContributions: { en: 'My contributions', fr: 'Mes contributions' },
  caseTabs: { en: 'Case study sections', fr: "Sections de l'étude de cas" },
  tabOverview: { en: 'Overview', fr: "Vue d'ensemble" },
  tabArchitecture: { en: 'Architecture', fr: 'Architecture' },
  tabContributions: { en: 'Contributions', fr: 'Contributions' },
  caseTeam: { en: 'Team work', fr: "Travail d'équipe" },
  caseOutcomes: { en: 'Outcomes', fr: 'Résultats' },
  caseSkills: { en: 'Skills developed', fr: 'Compétences développées' },
  caseRepo: { en: 'View on GitHub', fr: 'Voir sur GitHub' },
  caseRepoPrivate: {
    en: 'Private code (confidentiality)',
    fr: 'Code privé (confidentialité)',
  },
  caseRepoPending: {
    en: 'Repository link coming soon',
    fr: 'Lien du dépôt bientôt disponible',
  },
  caseClose: { en: 'Close', fr: 'Fermer' },
  caseUpdated: { en: 'Last commit', fr: 'Dernier commit' },

  evidenceArch: { en: 'Shown in the project architecture', fr: "Présent dans l'architecture du projet" },
  evidenceCv: { en: 'Declared in my CV', fr: 'Déclaré dans mon CV' },
  evidenceRepo: { en: 'Verified in the repository', fr: 'Vérifié dans le dépôt' },

  experienceTitle: { en: 'Professional experience', fr: 'Expérience professionnelle' },
  educationTitle: { en: 'Education', fr: 'Formation' },
  certificationsTitle: { en: 'Certifications', fr: 'Certifications' },
  trainingTitle: { en: 'Training & achievements', fr: 'Formations et distinctions' },
  credTraining: { en: 'Training badges', fr: 'Badges de formation' },
  credCourse: { en: 'Online course certificates', fr: 'Certificats de cours en ligne' },
  credParticipation: { en: 'Participation badges', fr: 'Badges de participation' },
  verify: { en: 'Verify Credential', fr: 'Vérifier le certificat' },
  issuedBy: { en: 'Issued by', fr: 'Délivré par' },

  contactTitle: { en: "Let's work together", fr: 'Travaillons ensemble' },
  contactLead: {
    en: 'I am looking for a 6-month PFE internship in Cloud Engineering, DevOps or Infrastructure as Code, starting January 2027.',
    fr: 'Je recherche un stage PFE de 6 mois en Cloud Engineering, DevOps ou Infrastructure as Code, à partir de janvier 2027.',
  },
  contactDirect: { en: 'Reach me directly', fr: 'Me joindre directement' },
  formName: { en: 'Full name', fr: 'Nom complet' },
  formEmail: { en: 'Email', fr: 'Email' },
  formType: { en: 'Opportunity type', fr: "Type d'opportunité" },
  formMessage: { en: 'Message', fr: 'Message' },
  typePfe: { en: 'PFE Internship', fr: 'Stage PFE' },
  typeJob: { en: 'Job Opportunity', fr: "Offre d'emploi" },
  typeCollab: { en: 'Collaboration', fr: 'Collaboration' },
  typeOther: { en: 'Other', fr: 'Autre' },
  formSend: { en: 'Send message', fr: 'Envoyer le message' },
  formSending: { en: 'Sending…', fr: 'Envoi en cours…' },
  formSuccess: {
    en: 'Thank you — your message has been sent. I will reply as soon as possible.',
    fr: 'Merci — votre message a bien été envoyé. Je vous répondrai dès que possible.',
  },
  formError: {
    en: 'The message could not be sent. Please try again, or write to me directly by email.',
    fr: "Le message n'a pas pu être envoyé. Réessayez, ou écrivez-moi directement par email.",
  },
  formNotConfigured: {
    en: 'The contact form is not active yet. Please write to me directly by email.',
    fr: "Le formulaire de contact n'est pas encore actif. Écrivez-moi directement par email.",
  },
  formPrivacy: {
    en: 'Your message is delivered to my inbox through Formspree. It is used only to reply to you.',
    fr: 'Votre message est transmis à ma boîte mail via Formspree. Il sert uniquement à vous répondre.',
  },
  errRequired: { en: 'This field is required.', fr: 'Ce champ est obligatoire.' },
  errEmail: { en: 'Please enter a valid email address.', fr: 'Veuillez saisir une adresse email valide.' },
  errShort: { en: 'Please write at least 20 characters.', fr: 'Veuillez écrire au moins 20 caractères.' },
  errLong: { en: 'This text is too long.', fr: 'Ce texte est trop long.' },

  footerRights: { en: 'All rights reserved.', fr: 'Tous droits réservés.' },
  footerPrivacy: { en: 'Privacy', fr: 'Confidentialité' },
  privacyTitle: { en: 'Privacy notice', fr: 'Confidentialité' },
  privacyBody: {
    en: 'This site does not use cookies or advertising trackers. Visits are counted with GoatCounter, a privacy-friendly analytics service that stores no personal data and does not identify visitors. Messages sent through the contact form are delivered by Formspree and used only to reply. Language and theme preferences are kept in your browser only.',
    fr: "Ce site n'utilise ni cookies ni traceurs publicitaires. Les visites sont comptées avec GoatCounter, un service de statistiques respectueux de la vie privée qui ne stocke aucune donnée personnelle et n'identifie pas les visiteurs. Les messages envoyés via le formulaire sont transmis par Formspree et servent uniquement à répondre. Les préférences de langue et de thème restent dans votre navigateur.",
  },
  builtWith: {
    en: 'Built with React & TypeScript · deployed by GitHub Actions on GitHub Pages',
    fr: 'Réalisé avec React & TypeScript · déployé par GitHub Actions sur GitHub Pages',
  },
} satisfies Record<string, L>;

export type UIKey = keyof typeof ui;

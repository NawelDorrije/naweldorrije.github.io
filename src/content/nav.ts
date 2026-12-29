import type { UIKey } from './ui';

/** Page sections, in reading order — shared by the header menu and the footer links. */
export const sections: { id: string; key: UIKey }[] = [
  { id: 'home', key: 'navHome' },
  { id: 'about', key: 'navAbout' },
  { id: 'skills', key: 'navSkills' },
  { id: 'projects', key: 'navProjects' },
  { id: 'experience', key: 'navExperience' },
  { id: 'education', key: 'navEducation' },
  { id: 'contact', key: 'navContact' },
];

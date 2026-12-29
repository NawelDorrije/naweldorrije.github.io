import type { L } from '../i18n/types';

export type Education = {
  id: string; school: string; degree: L; place: string; period: L;
  /** Initials for the badge (no official logo with clear reuse terms was found). */
  mark: string;
  /** Optional authorised official logo, in /public/logos. */
  logo?: string;
};

export const education: Education[] = [
  {
    id: 'esprit',
    school: 'ESPRIT',
    mark: 'ESP',
    degree: {
      en: 'Engineering degree in Computer Science — Cloud Computing option (ARCTIC)',
      fr: 'Cycle ingénieur en informatique — option Cloud Computing (ARCTIC)',
    },
    place: 'Tunis',
    period: { en: '2024 – present', fr: '2024 – aujourd’hui' },
  },
  {
    id: 'essect',
    school: 'ESSECT',
    mark: 'ESS',
    degree: {
      en: 'Bachelor’s degree in Computer Science applied to Management',
      fr: 'Licence en informatique appliquée à la gestion',
    },
    place: 'Tunis',
    period: { en: '2020 – 2024', fr: '2020 – 2024' },
  },
  {
    id: 'bac',
    school: 'Lycée Farhat Hached',
    mark: 'LFH',
    degree: { en: 'Baccalaureate in Economics & Management', fr: 'Baccalauréat Économie et Gestion' },
    place: 'Makthar',
    period: { en: '2019 – 2020', fr: '2019 – 2020' },
  },
];

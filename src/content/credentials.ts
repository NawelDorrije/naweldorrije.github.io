import type { L } from '../i18n/types';

export type Credential = {
  id: string;
  /** Official title, as written by the issuer (kept for the tooltip and screen readers). */
  title: string;
  /** Shorter display title; falls back to the official one. */
  short?: L;
  /** Training badge (AWS Academy), online-course certificate or participation badge.
   *  None of these is a professional certification exam. */
  kind: 'training' | 'course' | 'participation';
  issuer: string;
  date: L;
  /** Path under /public, or undefined when no official visual exists. */
  image?: string;
  verifyUrl: string;
  tags?: string[];
  note?: L;
};

// Titles, issuers, dates and skills come from the official Credly / Cognitive Class / Udemy records.

export const certifications: Credential[] = [
  {
    id: 'aws-cloud-security-foundations',
    title: 'AWS Academy Graduate – Cloud Security Foundations – Training Badge',
    short: { en: 'Cloud Security Foundations', fr: 'Cloud Security Foundations' },
    kind: 'training',
    issuer: 'AWS Training and Certification',
    date: { en: 'Nov 2026', fr: 'Nov. 2026' },
    image: '/badges/aws-cloud-security-foundations.webp',
    verifyUrl: 'https://www.credly.com/badges/1ade3968-4ca5-4704-b605-1b752d381a60/public_url',
    tags: ['AWS Cloud', 'AWS Cloud Security', 'Cloud Security'],
  },
  {
    id: 'aws-cloud-operations',
    title: 'AWS Academy Graduate – Cloud Operations – Training Badge',
    short: { en: 'Cloud Operations', fr: 'Cloud Operations' },
    kind: 'training',
    issuer: 'AWS Training and Certification',
    date: { en: 'Oct 2026', fr: 'Oct. 2026' },
    image: '/badges/aws-cloud-operations.webp',
    verifyUrl: 'https://www.credly.com/badges/6425dddc-de67-4b0f-bf8f-c08edc0b00e9/public_url',
    tags: ['AWS Cloud Operations', 'AWS Cloud Best Practices', 'AWS Cloud Computing'],
  },
];

export const training: Credential[] = [
  {
    id: 'ibm-llm',
    title: 'Getting Started with Large Language Models',
    kind: 'course',
    issuer: 'IBM · Cognitive Class',
    date: { en: 'Jul 2026', fr: 'Juil. 2026' },
    verifyUrl: 'https://cognitiveclass.ai/certificates/24649185-e282-4c5d-8abb-2837e65737c5',
  },
  {
    id: 'cisco-learn-a-thon',
    title: 'Cisco Networking Academy Learn-A-Thon 2026',
    short: { en: 'Networking Academy Learn-A-Thon 2026', fr: 'Networking Academy Learn-A-Thon 2026' },
    kind: 'participation',
    issuer: 'Cisco',
    date: { en: 'Apr 2026', fr: 'Avr. 2026' },
    image: '/badges/cisco-learn-a-thon-2026.webp',
    verifyUrl: 'https://www.credly.com/badges/b8c77f16-304a-456b-bc01-9d10fa97c698/public_url',
  },
  {
    id: 'udemy-react',
    title: 'Développeur React | Formation Complète (2023)',
    short: { en: 'React Developer — Complete Course', fr: 'Développeur React — formation complète' },
    kind: 'course',
    issuer: 'Udemy',
    date: { en: 'Aug 2023', fr: 'Août 2023' },
    image: '/badges/udemy-react.webp',
    verifyUrl: 'https://www.udemy.com/certificate/UC-b659008b-ad11-49bc-94bb-97a28b082bc8/',
    note: { en: '7 hours · instructor Simon Dieny', fr: '7 heures · formateur Simon Dieny' },
  },
];

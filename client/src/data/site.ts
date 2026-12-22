// Business details used across the website. The name and contact details come from brand.ts.
import { BRAND, CONTACT } from './brand';

const env = import.meta.env;

export const site = {
  name: BRAND,
  legalName: `${BRAND} Interior Design Studio`,
  url: (env.VITE_SITE_URL || CONTACT.siteUrl).replace(/\/$/, ''),
  tagline: 'Designed to Fit Your Life',
  description:
    `${BRAND} is a premier interior design and architecture studio in Delhi NCR offering luxury residential, commercial, modular kitchen, and 60-day guaranteed turnkey interior solutions.`,
  email: CONTACT.email,
  phone: { display: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/[^+\d]/g, '')}` },
  /** Digits only with country code. Override with VITE_WHATSAPP_NUMBER. */
  whatsapp: (env.VITE_WHATSAPP_NUMBER || CONTACT.whatsapp).replace(/\D/g, ''),
  /** Web3Forms access key. Web3Forms designs it to be public. */
  web3formsKey: (env.VITE_WEB3FORMS_ACCESS_KEY || '').trim(),
  location: CONTACT.address,
  hours: 'Monday to Saturday, 10:00 AM to 7:00 PM',
  hoursNote: 'By appointment',
  social: {
    instagram: CONTACT.instagram,
    facebook: CONTACT.facebook,
  },
};

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About Studio', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Process', to: '/process' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact Us', to: '/contact' },
];

export const stats = [
  { value: '4+', label: 'Years of experience' },
  { value: '50+', label: 'Projects completed' },
  { value: '10+', label: 'Cities served' },
];

/** The studio standard, as published on every service page. */
export const standards = [
  { title: 'Guaranteed 60-day turnkey delivery', body: 'Structured milestone timelines with daily supervision and detailed progress updates.' },
  { title: '100% transparent itemized BOQ', body: 'Detailed line-by-line cost transparency with zero unexpected budget escalations or hidden charges.' },
  { title: '45-point quality assurance checklist', body: 'Rigorous checks on wood moisture, hardware alignment, paint finishes, and electrical safety standards.' },
];

const chat = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const whatsapp = {
  general: () => chat(`Hello ${BRAND}, I would like to discuss an interior design project.`),
  project: (name: string) => chat(`Hello ${BRAND}, I am interested in your ${name} project.`),
  service: (name: string) => chat(`Hello ${BRAND}, I would like to know more about your ${name} service.`),
};

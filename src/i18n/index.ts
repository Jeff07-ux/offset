import { getServices } from '../data/services';
import { getLandings } from '../data/landings';

// Two languages: English at the root, French under /fr. Pages that exist in both languages
// are listed in `pairs`, so the layout can add hreflang links and the header can offer a
// language switch. Pages without a twin (blog, gallery, work) stay English only.

export type Lang = 'en' | 'fr';
export const langs: Lang[] = ['en', 'fr'];

/** Static pages that exist in both languages. */
export const paths = {
  home: { en: '/', fr: '/fr/' },
  services: { en: '/services', fr: '/fr/services' },
  about: { en: '/about', fr: '/fr/a-propos' },
  contact: { en: '/contact', fr: '/fr/contact' },
  work: { en: '/work', fr: '/work' },
  gallery: { en: '/gallery', fr: '/gallery' },
  blog: { en: '/blog', fr: '/blog' },
  privacy: { en: '/privacy', fr: '/fr/confidentialite' },
} as const;

export type PageKey = keyof typeof paths;
export const path = (key: PageKey, lang: Lang) => paths[key][lang];

export const servicePath = (slug: string, lang: Lang) => (lang === 'fr' ? `/fr/services/${slug}` : `/services/${slug}`);
export const landingPath = (slug: string, lang: Lang) => (lang === 'fr' ? `/fr/marrakech/${slug}` : `/marrakech/${slug}`);

/** Every page that has a twin in the other language, as [en, fr]. */
const pairs: [string, string][] = [
  ...Object.values(paths)
    .filter((p) => p.en !== p.fr)
    .map((p) => [p.en, p.fr] as [string, string]),
  ...getServices('en').map((s, i) => [servicePath(s.slug, 'en'), servicePath(getServices('fr')[i].slug, 'fr')] as [string, string]),
  ...getLandings('en').map((l, i) => [landingPath(l.slug, 'en'), landingPath(getLandings('fr')[i].slug, 'fr')] as [string, string]),
];

/** Removes the trailing slash, except for the two home pages. */
export const normalize = (pathname: string) => {
  const p = pathname.replace(/\/+$/, '') || '/';
  return p === '/fr' ? '/fr/' : p;
};

export const langOf = (pathname: string): Lang => (/^\/fr(\/|$)/.test(pathname) ? 'fr' : 'en');

/** The English and French URLs of a page, or null when it exists in one language only. */
export const alternatesFor = (pathname: string): Record<Lang, string> | null => {
  const p = normalize(pathname);
  const pair = pairs.find(([en, fr]) => en === p || fr === p);
  return pair ? { en: pair[0], fr: pair[1] } : null;
};

/** Interface words shared by the header, footer, contact block and page templates. */
export const ui = {
  en: {
    nav: { studio: 'Studio', work: 'Work', services: 'Services', gallery: 'Gallery', blog: 'Blog', contact: 'Contact' },
    startProject: 'Start a project',
    menu: 'Menu',
    close: 'Close',
    switchTo: 'Français',
    switchShort: 'FR',
    footerTagline: ['Independent Creative Studio', 'Based in Marrakech, working across Morocco.', 'Shifting potential higher.'],
    footerMarrakech: 'In Marrakech',
    privacy: 'Privacy',
    contact: {
      label: 'LET’S TALK',
      kicker: 'A new property, a new brand or a new direction?',
      title: ['Let’s talk about', 'your project.'],
      text: 'Whether you have a detailed brief or an idea you’re still exploring, we’d be happy to hear from you.',
      whatsapp: 'Get in touch',
      form: 'Submit a brief',
      prefill: 'Hello OFFSET, I would like to talk about a project.',
    },
    breadcrumbHome: 'Home',
    services: 'Services',
    questions: 'QUESTIONS',
    answers: 'ANSWERS',
    goodToKnow: ['Good to', 'know.'],
    viewService: 'See the service',
    areasTitle: 'Across Marrakech',
    areasText: 'We work across the city and its surroundings, including:',
    alsoIn: 'ALSO IN MARRAKECH',
  },
  fr: {
    nav: { studio: 'Studio', work: 'Réalisations', services: 'Services', gallery: 'Galerie', blog: 'Blog', contact: 'Contact' },
    startProject: 'Démarrer un projet',
    menu: 'Menu',
    close: 'Fermer',
    switchTo: 'English',
    switchShort: 'EN',
    footerTagline: ['Studio créatif digital', 'Marrakech, Maroc'],
    footerMarrakech: 'À Marrakech',
    privacy: 'Confidentialité',
    contact: {
      label: 'PARLONS-EN',
      kicker: 'Un projet en tête ?',
      title: ['Créons', 'quelque chose qui compte.'],
      text: 'Dites-nous sur quoi vous travaillez. Nous nous occupons du reste, ensemble.',
      whatsapp: 'Écrivez-nous sur WhatsApp',
      form: 'Envoyer un brief',
      prefill: 'Bonjour OFFSET, j’aimerais parler d’un projet.',
    },
    breadcrumbHome: 'Accueil',
    services: 'Services',
    questions: 'QUESTIONS',
    answers: 'RÉPONSES',
    goodToKnow: ['Bon à', 'savoir.'],
    viewService: 'Voir le service',
    areasTitle: 'Dans tout Marrakech',
    areasText: 'Nous intervenons dans toute la ville et ses environs, notamment :',
    alsoIn: 'AUSSI À MARRAKECH',
  },
} as const;

export const t = (lang: Lang) => ui[lang];

import type { ImageMetadata } from 'astro';
import blogArticle from '../assets/work/websites/blog-article.jpg';
import blogHome from '../assets/work/websites/blog-home.jpg';
import blogHomeM from '../assets/work/websites/blog-home-m.jpg';
import dooum from '../assets/work/websites/dooum.webp';
import dooumDesktop from '../assets/work/websites/dooum-desktop.jpg';
import dooumPhone from '../assets/work/websites/dooum-phone.jpg';
import estateBlog from '../assets/work/websites/estate-blog.png';
import estateHome from '../assets/work/websites/estate-home.jpg';
import estateHomeM from '../assets/work/websites/estate-home-m.jpg';
import estateInteriorWebsite from '../assets/work/websites/estate-interior-website.png';
import estateProperties from '../assets/work/websites/estate-properties.jpg';
import estateProperty from '../assets/work/websites/estate-property.jpg';
import estatePropertyM from '../assets/work/websites/estate-property-m.jpg';
import prestigeExperiences from '../assets/work/websites/prestige-experiences.jpg';
import prestigeHome from '../assets/work/websites/prestige-home.jpg';
import prestigeHomeM from '../assets/work/websites/prestige-home-m.jpg';
import prestigeJournal from '../assets/work/websites/prestige-journal.jpg';
import prestigeJournalM from '../assets/work/websites/prestige-journal-m.jpg';
import prestigeService from '../assets/work/websites/prestige-service.jpg';
import prestigeWebsite from '../assets/work/websites/prestige-website.png';

// Websites built by the studio. Used by /work/websites, /services/websites and the project pages.
// To add a site: copy an entry, change the fields and add its screenshots to src/assets/work/websites.

export type Website = {
  slug: string;
  name: string;
  sector: string;
  place: string;
  url: string;
  /** False for a concept, which has no live website. */
  live: boolean;
  image: ImageMetadata;
  alt: string;
  summary: string;
  /** Background and text colour, taken from the website itself. */
  tone: { bg: string; fg: string };
  /** Card on the website service page. */
  card: { image: ImageMetadata; eyebrow: string; alt: string };
  intro: string;
  facts: [string, string][];
  chapters: { title: string; text: string; img: ImageMetadata; phone?: ImageMetadata }[];
};

export const websites: Website[] = [
  {
    slug: 'aliyah-estate',
    name: 'Aliyah Estate',
    sector: 'Real estate',
    place: 'Marrakech',
    url: 'https://aliyahestate.com/',
    live: true,
    image: estateInteriorWebsite,
    alt: 'Aliyah Estate homepage with an interior staircase',
    summary: 'A digital home for a real estate portfolio. Immersive visuals and a clear property journey help visitors find homes and contact the agency.',
    tone: { bg: '#fdfbf7', fg: '#141414' },
    card: { image: estateHome, eyebrow: 'REAL ESTATE', alt: 'Aliyah Estate homepage' },
    intro: 'For Aliyah Estate, we created a digital home for its real estate portfolio. Immersive visuals and a clear property journey help visitors discover Marrakech’s distinctive homes and connect with the agency.',
    facts: [['Sector', 'Real estate'], ['Location', 'Marrakech, Morocco'], ['Scope', 'Design, development, SEO'], ['Status', 'Live']],
    chapters: [
      { title: 'A first screen that sets the tone', text: 'A full-screen opening with a home in Marrakech, one line on what the agency offers and one way in: explore the properties.', img: estateHome, phone: estateHomeM },
      { title: 'A portfolio you can sort', text: 'The properties page lists every home with filters by type, price and location, so visitors narrow the list before they open a listing.', img: estateProperties },
      { title: 'Every home, its own page', text: 'Each listing opens with a large gallery, the key details and a private request form beside it, with WhatsApp one tap away.', img: estateProperty, phone: estatePropertyM },
      { title: 'A blog for the questions buyers ask', text: 'Articles about buying property and living in Marrakech, sorted by topic, give the site more ways to be found.', img: blogHome, phone: blogHomeM },
    ],
  },
  {
    slug: 'aliyah-prestige',
    name: 'Aliyah Prestige',
    sector: 'Hospitality',
    place: 'Marrakech',
    url: 'https://aliyahprestige.com/',
    live: true,
    image: prestigeWebsite,
    alt: 'Aliyah Prestige experiences page with Marrakech photography',
    summary: 'A concierge brand brought online: services, experiences and stories, with enquiries that feel effortless.',
    tone: { bg: '#6b4226', fg: '#fbf8f1' },
    card: { image: prestigeHome, eyebrow: 'CONCIERGE', alt: 'Aliyah Prestige homepage' },
    intro: 'We helped Aliyah Prestige bring its concierge experience online with a more considered website: a clear presentation of its services, experiences and stories, designed to make discovery and enquiries feel effortless.',
    facts: [['Sector', 'Concierge and hospitality'], ['Location', 'Marrakech, Morocco'], ['Scope', 'Design, development'], ['Status', 'Live']],
    chapters: [
      { title: 'Marrakech, from the first screen', text: 'The opening places visitors inside the city, with a short promise and a direct way to plan their stay.', img: prestigeHome, phone: prestigeHomeM },
      { title: 'Experiences you can browse', text: 'Helicopter flights, dinners under the stars, souk access and more, each with its own photograph and page.', img: prestigeExperiences },
      { title: 'One page per service', text: 'Each service, such as the 24/7 private concierge, explains what is included and keeps the enquiry button in reach.', img: prestigeService },
      { title: 'A journal for what’s on in the city', text: 'News on openings and events in Marrakech gives guests a reason to come back.', img: prestigeJournal, phone: prestigeJournalM },
    ],
  },
  {
    slug: 'dooum',
    name: 'Dooum',
    sector: 'Commerce',
    place: 'Marrakech',
    url: 'https://sideline-mauve-two.vercel.app/en/work/furniture-commerce/',
    live: false,
    image: dooum,
    alt: 'Dooum furniture website on a laptop and a phone',
    summary: 'A furniture commerce concept where craft, materials and a considered shopping experience come together.',
    tone: { bg: '#d8d9cf', fg: '#262820' },
    card: { image: dooumDesktop, eyebrow: 'COMMERCE CONCEPT', alt: 'Dooum furniture website' },
    intro: 'Bespoke cedar, walnut and thuya furniture, presented alongside ready-to-buy pieces and individual orders from a Marrakech workshop.',
    facts: [['Sector', 'Furniture'], ['Location', 'Marrakech, Morocco'], ['Format', 'Commerce website, collection, custom orders'], ['Status', 'Concept, 2026']],
    chapters: [
      { title: 'Craft first', text: 'The opening lets the workshop’s pieces and materials lead, with the name set large behind them.', img: dooum },
      { title: 'The same shop on every screen', text: 'The layout keeps the collection and the way to order clear from a laptop down to a phone.', img: dooumDesktop, phone: dooumPhone },
    ],
  },
  {
    slug: 'aliyah-estate-blog',
    name: 'Aliyah Estate Blog',
    sector: 'Real estate',
    place: 'Marrakech',
    url: 'https://aliyahestate.com/blog/',
    live: true,
    image: estateBlog,
    alt: 'Aliyah Estate blog with property and lifestyle articles',
    summary: 'Articles about property and life in Marrakech, written around the questions buyers search for.',
    tone: { bg: '#f4f2ee', fg: '#1c1c1c' },
    card: { image: blogHome, eyebrow: 'CONTENT AND SEO', alt: 'Aliyah Estate blog' },
    intro: 'We build search foundations and write useful articles around the questions Aliyah Estate’s audience is asking. Clear content and a considered structure make the website easier to discover.',
    facts: [['Sector', 'Real estate'], ['Location', 'Marrakech, Morocco'], ['Scope', 'Content, SEO'], ['Status', 'Live']],
    chapters: [
      { title: 'Topics readers look for', text: 'Articles are sorted into topics such as architecture and design, buying property and lifestyle, with editor’s picks beside them.', img: blogHome, phone: blogHomeM },
      { title: 'Room to keep publishing', text: 'The listing grows with every new article, each with a clear title, a date and a short summary.', img: blogArticle },
    ],
  },
];

/** The project page that shows a website. The agency's blog shares the agency's page. */
export const websitePath = (slug: string) => (slug === 'aliyah-estate-blog' ? '/work/aliyah-estate#website-aliyah-estate-blog' : `/work/${slug}`);

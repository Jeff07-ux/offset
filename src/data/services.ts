import type { ImageMetadata } from 'astro';
import livingRoom from '../assets/gallery/63-livin-room-dsc06874-hdr.webp';
import pool from '../assets/gallery/16-dsc01854.webp';
import facade from '../assets/gallery/42-dsc07397-3.webp';
import bedroom from '../assets/gallery/30-dsc06947-hdr-3.webp';
import kitchen from '../assets/gallery/74-kkitchendsc07156-hdr.webp';
import detail from '../assets/gallery/13-dsc01820.webp';
import terrace from '../assets/gallery/38-dsc07326-2.webp';
import lounge from '../assets/gallery/27-dsc06861-hdr.webp';
import architecture from '../assets/gallery/58-img-6045.webp';
import evening from '../assets/gallery/22-dsc05954.webp';

// The three services. Used by the homepage, /services and /services/[slug].

export type Service = {
  slug: string;
  number: string;
  eyebrow: string;
  title: string;
  /** One sentence for cards and meta descriptions. */
  summary: string;
  /** Opening paragraph on the service page. */
  intro: string;
  subs: string[];
  cover: ImageMetadata;
  coverAlt: string;
  /** Plays in place of the cover where a film makes more sense than a still. */
  film?: { src: string; poster: string };
  included: { title: string; text: string }[];
  deliverables: string[];
  frames: { image: ImageMetadata; alt: string }[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'photography',
    number: '01',
    eyebrow: 'STILL IMAGE',
    title: 'Photography',
    summary: 'Considered images for listings, interior projects and spaces of every kind.',
    intro:
      'We photograph villas, riads, apartments and interiors so that each image does one job well: it shows the space honestly, and it makes someone want to be there. Light, composition and timing are planned around the property, not around a template.',
    subs: ['Airbnb', 'Interior design', 'Spaces'],
    cover: livingRoom,
    coverAlt: 'Living room of a villa with garden views, photographed by OFFSET',
    included: [
      { title: 'A walk-through first', text: 'We visit or review the property beforehand to plan rooms, angles and the best light for each space.' },
      { title: 'Daylight and dusk', text: 'Shoots are timed to the sun. Pools and terraces are often best at golden hour or twilight.' },
      { title: 'Styling on the day', text: 'Small adjustments to furniture, linen and objects so each frame reads clean and lived-in.' },
      { title: 'Careful editing', text: 'Exposure blending for windows and interiors, true-to-life colour and straight verticals.' },
    ],
    deliverables: ['High-resolution edited images', 'Web-ready versions for listings and social', 'A curated selection for your homepage', 'Usage rights for your marketing'],
    frames: [
      { image: pool, alt: 'Courtyard pool under a woven canopy' },
      { image: bedroom, alt: 'Bedroom with soft morning light' },
      { image: kitchen, alt: 'Kitchen with warm wood and stone' },
      { image: detail, alt: 'Interior detail' },
    ],
    faq: [
      { q: 'How many images will we receive?', a: 'It depends on the size of the property and its use. We agree a shot list with you before the shoot, so you know what to expect.' },
      { q: 'Do you shoot outside Marrakech?', a: 'Yes. We are based in Marrakech and travel across Morocco for projects.' },
      { q: 'Can we use the images on Airbnb and Booking?', a: 'Yes. You receive versions sized for listing platforms, your website and social media.' },
    ],
  },
  {
    slug: 'videography',
    number: '02',
    eyebrow: 'MOTION',
    title: 'Videography',
    summary: 'Commercial and realtor films that move through a property and give a feeling for being there.',
    intro:
      'A film can do what a photograph cannot: carry someone from the gate to the terrace and let them feel the scale, the light and the quiet of a place. We plan each film as a short sequence, shot with stabilised camera moves and edited to music.',
    subs: ['Commercial', 'Realtor', 'Films'],
    cover: terrace,
    coverAlt: 'Terrace and pool of a villa, from an OFFSET film',
    film: { src: '/media/studio-film.mp4', poster: '/media/studio-film-poster.jpg' },
    included: [
      { title: 'A storyboard', text: 'A simple shot plan that follows the way a guest or buyer would move through the property.' },
      { title: 'Stabilised movement', text: 'Smooth, slow camera moves that feel calm and expensive rather than busy.' },
      { title: 'Aerial views', text: 'Where permitted, drone shots to place the property in its landscape.' },
      { title: 'Edit, colour and music', text: 'A finished film, colour-graded and cut to licensed music.' },
    ],
    deliverables: ['A main film in 16:9', 'Vertical cut-downs for Reels and TikTok', 'Short loops for your website', 'Still frames from the footage'],
    frames: [
      { image: architecture, alt: 'Facade of a contemporary villa' },
      { image: evening, alt: 'Pool and terrace at the end of the day' },
      { image: lounge, alt: 'Open-plan lounge with garden views' },
      { image: facade, alt: 'Villa entrance among the trees' },
    ],
    faq: [
      { q: 'How long is a property film?', a: 'Most main films run between one and two minutes, with shorter vertical versions for social media.' },
      { q: 'Can photography and film be shot on the same day?', a: 'Often, yes. Combining them saves time on location and keeps the look consistent.' },
      { q: 'Do you provide music?', a: 'Yes. We use licensed tracks so the film can be published on your channels.' },
    ],
  },
  {
    slug: 'websites',
    number: '03',
    eyebrow: 'DIGITAL',
    title: 'Website creation',
    summary: 'Distinctive websites for real estate and businesses, built to be found through SEO.',
    intro:
      'Good images deserve a good home. We design and build fast, distinctive websites for properties, agencies and businesses, so that your photography and films are shown at their best and people can find you through search.',
    subs: ['Real estate', 'Business', 'SEO'],
    cover: lounge,
    coverAlt: 'Open-plan lounge photographed for a property website',
    included: [
      { title: 'Design around your imagery', text: 'Layouts built to let photographs and films lead, with type and space that feel considered.' },
      { title: 'Search foundations', text: 'Clean structure, fast pages, readable content and the technical basics search engines look for.' },
      { title: 'Easy to update', text: 'A setup you can keep current, with new listings, projects or articles added without friction.' },
      { title: 'Ready for every screen', text: 'Every page is designed and tested for phones as carefully as for desktop.' },
    ],
    deliverables: ['A custom designed website', 'On-page SEO setup', 'Image and film optimisation', 'Launch and handover'],
    frames: [
      { image: livingRoom, alt: 'Living room with garden views' },
      { image: pool, alt: 'Courtyard pool under a woven canopy' },
      { image: bedroom, alt: 'Bedroom with soft morning light' },
      { image: architecture, alt: 'Facade of a contemporary villa' },
    ],
    faq: [
      { q: 'Do we need new photography for the website?', a: 'Not always, but sites built around fresh, consistent imagery feel stronger. We can plan both together.' },
      { q: 'Will the site work well on phones?', a: 'Yes. Most visitors arrive on a phone, so mobile layouts are designed first, not adapted at the end.' },
      { q: 'Can you help people find us on Google?', a: 'We build every site on solid SEO foundations: structure, speed, metadata and content that answers real questions.' },
    ],
  },
];

export const process = [
  { step: '01', title: 'Conversation', text: 'We learn about the property, the audience and what the images or site need to achieve.' },
  { step: '02', title: 'Plan', text: 'A shot list, storyboard or site outline, with timing agreed before anything starts.' },
  { step: '03', title: 'Create', text: 'The shoot or the build, handled with care for the space and the people in it.' },
  { step: '04', title: 'Deliver', text: 'Finished files or a live site, ready to use, with everything you need to publish.' },
];

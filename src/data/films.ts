import type { ImageMetadata } from 'astro';
import dayPoster from '../assets/work/w-resort/daytime-film-poster.jpg';
import nightPoster from '../assets/work/w-resort/night-film-poster.jpg';
import teaserPoster from '../assets/work/w-resort/w-resort-2-teaser-poster.jpg';
import resortVerticalPoster from '../assets/work/w-resort/instagram-film-poster.jpg';
import villaPoster from '../assets/work/aliyah-estate/villa-film-poster.jpg';
import tourPoster from '../assets/work/aliyah-estate/exterior-interior-film-poster.jpg';
import agentPoster from '../assets/work/realtor/agent-portrait.jpg';
import riadPoster from '../assets/work/instagram-content/riad-film-poster.jpg';
import courtyardPoster from '../assets/work/instagram-content/courtyard-film-poster.jpg';
import olivePoster from '../assets/work/instagram-content/olive-grove-film-poster.jpg';

// The studio's films, for the videography page and its lab variants.
// Lengths are the real running times of the files in public/media.

export type Film = {
  title: string;
  kind: string;
  length: string;
  src: string;
  poster: ImageMetadata;
  label: string;
  href: string;
  project: string;
};

const resort = { href: '/work/w-resort', project: 'W Resort' };
const estate = { href: '/work/aliyah-estate', project: 'Aliyah Estate' };
const insta = { href: '/work/instagram-content', project: 'Instagram Content' };

export const films = {
  day: { ...resort, title: 'The day film', kind: 'Resort film', length: '0:23', src: '/media/w-resort/daytime-film.mp4', poster: dayPoster, label: 'W Resort villa filmed by day' },
  night: { ...resort, title: 'The night film', kind: 'Resort film', length: '0:27', src: '/media/w-resort/night-film.mp4', poster: nightPoster, label: 'W Resort villa filmed at night' },
  teaser: { ...resort, title: 'W Resort 2', kind: 'Launch teaser', length: '0:16', src: '/media/w-resort/w-resort-2-teaser.mp4', poster: teaserPoster, label: 'Teaser for W Resort 2, with cars crossing open fields at dusk' },
  villa: { ...estate, title: 'Aliyah Estate', kind: 'Property film', length: '0:13', src: '/media/aliyah-estate/villa-film.mp4', poster: villaPoster, label: 'Property film of a contemporary villa for Aliyah Estate' },
} satisfies Record<string, Film>;

export const verticalFilms = {
  resort: { ...resort, title: 'W Resort', kind: 'Resort film', length: '0:52', src: '/media/w-resort/instagram-film.mp4', poster: resortVerticalPoster, label: 'Vertical film of the W Resort villa and pool' },
  estate: { ...estate, title: 'Aliyah Estate', kind: 'Property tour', length: '0:23', src: '/media/aliyah-estate/exterior-interior-film.mp4', poster: tourPoster, label: 'Vertical film from the pool to the interior of a villa' },
  riad: { ...insta, title: 'Riad', kind: 'Guest house', length: '0:23', src: '/media/instagram-content/riad-film.mp4', poster: riadPoster, label: 'Vertical film of a riad, its courtyard and bedrooms' },
  courtyard: { ...insta, title: 'Courtyard house', kind: 'Guest house', length: '0:17', src: '/media/instagram-content/courtyard-film.mp4', poster: courtyardPoster, label: 'Vertical film of a courtyard house and its pool' },
  olive: { ...insta, title: 'Olive grove villa', kind: 'Guest house', length: '0:24', src: '/media/instagram-content/olive-grove-film.mp4', poster: olivePoster, label: 'Vertical film of a villa in an olive grove' },
  agent: { href: '/work/realtor', project: 'Realtor', title: 'Agent portrait', kind: 'Realtor film', length: '0:34', src: '/media/realtor/agent-portrait.mp4', poster: agentPoster, label: 'Portrait film of a real estate agent' },
} satisfies Record<string, Film>;

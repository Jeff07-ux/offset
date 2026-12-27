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
import instaVillaPoster from '../assets/work/instagram-content/villa-film-poster.jpg';
import estateVerticalPoster from '../assets/work/aliyah-estate/villa-vertical-film-poster.jpg';
import terracePoster from '../assets/work/realtor/terrace-talk.jpg';
import kitchenPoster from '../assets/work/realtor/kitchen-talk.jpg';
import propertyPoster from '../assets/work/realtor/property-tour.jpg';
import miloudPoster from '../assets/work/aliyah-estate/villa-miloud-poster.jpg';
import agentVillaPoster from '../assets/work/realtor/villa-tour.jpg';
import terracottaDayPoster from '../assets/work/villa-yasmine/day-film-poster.jpg';
import terracottaNightPoster from '../assets/work/villa-yasmine/night-film-poster.jpg';

// The studio's films, for the videography page, the project pages and /work/films.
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
const terracotta = { href: '/work/villa-yasmine', project: 'Villa Yasmine' };
// Social media films without a project page of their own.
const agentWork = { href: '/work/realtor', project: 'Realtor' };
const social = { href: '/work/films#social', project: 'Films' };

export const films = {
  day: { ...resort, title: 'The day film', kind: 'Resort film', length: '0:23', src: '/media/w-resort/daytime-film.mp4', poster: dayPoster, label: 'W Resort villa filmed by day' },
  night: { ...resort, title: 'The night film', kind: 'Resort film', length: '0:27', src: '/media/w-resort/night-film.mp4', poster: nightPoster, label: 'W Resort villa filmed at night' },
  teaser: { ...resort, title: 'W Resort 2', kind: 'Launch teaser', length: '0:16', src: '/media/w-resort/w-resort-2-teaser.mp4', poster: teaserPoster, label: 'Teaser for W Resort 2, with cars crossing open fields at dusk' },
  villa: { ...estate, title: 'Aliyah Estate', kind: 'Property film', length: '0:13', src: '/media/aliyah-estate/villa-film.mp4', poster: villaPoster, label: 'Property film of a contemporary villa for Aliyah Estate' },
} satisfies Record<string, Film>;

export const verticalFilms = {
  resort: { ...resort, title: 'W Resort', kind: 'Resort film', length: '0:52', src: '/media/w-resort/instagram-film.mp4', poster: resortVerticalPoster, label: 'Vertical film of the W Resort villa and pool' },
  estate: { ...estate, title: 'Aliyah Estate', kind: 'Property tour', length: '0:23', src: '/media/aliyah-estate/exterior-interior-film.mp4', poster: tourPoster, label: 'Vertical film from the pool to the interior of a villa' },
  riad: { ...social, title: 'Riad', kind: 'Guest house', length: '0:23', src: '/media/instagram-content/riad-film.mp4', poster: riadPoster, label: 'Vertical film of a riad, its courtyard and bedrooms' },
  courtyard: { ...social, title: 'Courtyard house', kind: 'Guest house', length: '0:17', src: '/media/instagram-content/courtyard-film.mp4', poster: courtyardPoster, label: 'Vertical film of a courtyard house and its pool' },
  olive: { ...social, title: 'Olive grove villa', kind: 'Guest house', length: '0:24', src: '/media/instagram-content/olive-grove-film.mp4', poster: olivePoster, label: 'Vertical film of a villa in an olive grove' },
  agent: { href: '/work/realtor', project: 'Realtor', title: 'Agent portrait', kind: 'Realtor film', length: '0:34', src: '/media/realtor/agent-portrait.mp4', poster: agentPoster, label: 'Portrait film of a real estate agent' },
} satisfies Record<string, Film>;

/** Films shown on project pages and /work/films only. */
export const moreFilms = {
  estateVertical: { ...estate, title: 'Around the pool', kind: 'Property film', src: '/media/aliyah-estate/villa-vertical-film.mp4', poster: estateVerticalPoster, label: 'Vertical film around the pool of a contemporary villa' },
  miloud: { ...estate, title: 'Villa Miloud', kind: 'Property film', src: '/media/aliyah-estate/villa-miloud.mp4', poster: miloudPoster, label: 'Vertical film of Villa Miloud, its pool and interiors' },
  terracottaDay: { ...terracotta, title: 'Villa Yasmine by day', kind: 'Property film', src: '/media/villa-yasmine/day-film.mp4', poster: terracottaDayPoster, label: 'Vertical film of Villa Yasmine, its garden and living room by day' },
  terracottaNight: { ...terracotta, title: 'Villa Yasmine by night', kind: 'Property film', src: '/media/villa-yasmine/night-film.mp4', poster: terracottaNightPoster, label: 'Vertical film of Villa Yasmine and pool lit at night' },
  socialVilla: { ...social, title: 'Contemporary villa', kind: 'Property film', src: '/media/instagram-content/villa-film.mp4', poster: instaVillaPoster, label: 'Vertical film of a contemporary villa' },
  terrace: { ...agentWork, title: 'Terrace talk', kind: 'Realtor film', src: '/media/realtor/terrace-talk.mp4', poster: terracePoster, label: 'Real estate agent speaking on a terrace' },
  kitchen: { ...agentWork, title: 'Kitchen talk', kind: 'Realtor film', src: '/media/realtor/kitchen-talk.mp4', poster: kitchenPoster, label: 'Real estate agent speaking in a kitchen' },
  property: { ...agentWork, title: 'Property tour', kind: 'Realtor film', src: '/media/realtor/property-tour.mp4', poster: propertyPoster, label: 'Real estate agent presenting a property' },
  agentVilla: { ...agentWork, title: 'Villa tour', kind: 'Realtor film', src: '/media/realtor/villa-tour.mp4', poster: agentVillaPoster, label: 'Real estate agent presenting a villa' },
} satisfies Record<string, Omit<Film, 'length'>>;

export type FilmGroup = 'property' | 'social' | 'agents';
export type ListedFilm = Omit<Film, 'length'> & { group: FilmGroup };
const listed = (group: FilmGroup, list: Omit<Film, 'length'>[]): ListedFilm[] => list.map((f) => ({ ...f, group }));

/** Every film on /work/films, in order. */
export const allFilms: ListedFilm[] = [
  ...listed('property', [films.night, films.villa, films.day, films.teaser]),
  ...listed('social', [
    { ...verticalFilms.resort, title: 'W Resort, vertical' },
    { ...verticalFilms.estate, title: 'Exterior and interior' },
    moreFilms.estateVertical,
    moreFilms.miloud,
    moreFilms.terracottaDay,
    moreFilms.terracottaNight,
    verticalFilms.riad,
    verticalFilms.courtyard,
    verticalFilms.olive,
    moreFilms.socialVilla,
  ]),
  ...listed('agents', [verticalFilms.agent, moreFilms.terrace, moreFilms.kitchen, moreFilms.property, moreFilms.agentVilla]),
];

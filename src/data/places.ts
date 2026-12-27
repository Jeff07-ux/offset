import type { ImageMetadata } from 'astro';
import { alts } from './photo-alts';

// Airbnb Projects: one entry per place. Each is a section on /work/airbnb-projects and,
// unless `to` says otherwise, a page at /work/airbnb-projects/[slug].
//
// To name a place: change `name`, `area`, `slug` and `text`. A slug that starts with "draft-"
// marks an unnamed place: its page works, but stays out of Google and the sitemap.

export type Photo = { image: ImageMetadata; alt: string; wide?: boolean };
export type Place = {
  slug: string;
  name: string;
  area: string;
  /** One line beside the section title. */
  summary: string;
  /** Opening paragraphs on the place page. */
  text: string[];
  layout: 'feature' | 'four' | 'wide' | 'two';
  dark?: boolean;
  /** Photos in the section. */
  show: Photo[];
  /** Every photo on the place page, `show` included. */
  photos: Photo[];
  hero: Photo;
  /** Where the section leads: its own page by default, a project path, or null for no page. */
  to: string | null;
};

const airbnb = import.meta.glob<{ default: ImageMetadata }>('../assets/work/airbnb-projects/*.jpg', { eager: true });
const gallery = import.meta.glob<{ default: ImageMetadata }>('../assets/gallery/*.webp', { eager: true });

/** A photo from src/assets/work/airbnb-projects, by file name. */
export const a = (name: string, alt: string): Photo => {
  const file = airbnb[`../assets/work/airbnb-projects/${name}.jpg`];
  if (!file) throw new Error(`Missing Airbnb photo: ${name}`);
  return { image: file.default, alt };
};
/** A photo from src/assets/gallery, by file number. */
export const g = (n: number): Photo => {
  const hit = Object.entries(gallery).find(([path]) => Number(path.split('/').pop()!.split('-')[0]) === n);
  if (!hit) throw new Error(`Missing gallery photo: ${n}`);
  return { image: hit[1].default, alt: alts[n] };
};

export const airbnbPath = '/work/airbnb-projects';
type Entry = Omit<Place, 'photos' | 'hero' | 'to'> & { more?: Photo[]; hero?: Photo; to?: string | null };
const place = ({ more = [], ...p }: Entry): Place => ({
  ...p,
  // The hero photo leads the grid.
  photos: [...p.show, ...more].sort((x, y) => Number(y.image === p.hero?.image) - Number(x.image === p.hero?.image)),
  hero: p.hero ?? p.show[0],
  to: p.to === undefined ? `${airbnbPath}/${p.slug}` : p.to,
});

export const places: Place[] = [
  place({
    slug: 'dekka-duplex',
    name: 'Dekka Duplex',
    area: 'Marrakech',
    summary: 'Warm neutrals, dark timber and soft light, from the living room to the last shelf.',
    text: [
      'Dekka Duplex is a short-stay home in Marrakech. Its living and dining areas share one long, pale room, with a cream sofa, recessed lighting and dark timber to give it depth.',
      'We photographed the living room wide, so guests can read the whole space at once, then moved closer for the parts a listing often leaves out: the counter stools, the round basins, the folded towels, the shelves. The bathrooms get the same care as the main room, because guests look for them before they book.',
      'Together, the photographs give a clear first impression and an honest idea of the stay.',
    ],
    layout: 'feature',
    show: [
      a('photo-10', 'Dekka Duplex living room with a cream sofa and dining area behind'),
      a('dekka-living', 'Dekka Duplex living room with a wall screen and low tables'),
      a('photo-03', 'Textured counter stools beside dark timber'),
      a('selected-12', 'Bathroom basin with a round lit mirror'),
      a('selected-16', 'Walk-in shower and round basin'),
      a('selected-11', 'Bathroom with timber cabinets and a hanging plant'),
    ],
    more: [a('selected-17', 'Bathroom vanity with folded towels'), a('photo-01', 'Folded towels beside a round basin')],
  }),
  place({
    slug: 'samira-apartment',
    name: 'Samira Apartment',
    area: 'Marrakech',
    summary: 'Rounded shapes, lit wall niches and touches of orange.',
    text: [
      'Samira is a short-stay apartment in Marrakech with a character of its own: arched niches lit from inside, a sculptural pendant lamp and orange chairs around a small round table.',
      'We built the set around those details. Wide frames show how the living room, dining corner and kitchen connect, and portrait frames give the niches and the lamp room to stand out. The bathroom and the hallway complete the set, so guests can picture the whole apartment before they arrive.',
      'The warm light is part of the place, so we kept it as it feels in the room instead of correcting it to white.',
    ],
    layout: 'four',
    dark: true,
    show: [
      a('current-00', 'Arched wall niches lit from inside'),
      a('current-01', 'Sculptural white pendant lamp'),
      a('portrait-04', 'Round dining table with orange chairs below lit niches'),
      a('samira-detail-15', 'Bathroom vanity with a lit oval mirror'),
    ],
    more: [
      a('current-03', 'Samira living room with a curved white sofa'),
      a('current-14', 'Dining table with the living room behind'),
      a('samira-detail-20', 'Hallway with timber doors'),
      a('samira-detail-09', 'Stone basin with a black wall tap'),
      a('samira-detail-12', 'Basin and lit mirror beside the bedroom'),
    ],
    hero: a('current-03', 'Samira living room with a curved white sofa'),
  }),
  place({
    slug: 'draft-guest-house',
    name: 'Guest house',
    area: 'Marrakech',
    summary: 'Every room has its own colour, pattern and character.',
    text: ['A guest house where no two rooms are the same. We photographed each one as a place of its own, from the patterned walls and chandeliers to the armchairs, rugs and lamps that set them apart.'],
    layout: 'feature',
    show: [97, 87, 89, 81, 93, 96].map(g),
    more: [80, 82, 83, 84, 85, 86, 88, 90, 91, 92, 94, 95, 98, 99].map(g),
  }),
  place({
    slug: 'aliyah-estate',
    name: 'Aliyah Estate',
    area: 'Marrakech',
    summary: 'A contemporary villa between lawn, palms and pool.',
    text: [],
    layout: 'wide',
    dark: true,
    show: [
      a('outdoor-this', 'Contemporary villa with palms, lawn and pool'),
      a('portrait-27', 'Villa and pool framed vertically'),
      a('portrait-37', 'Tall window reflected in the pool'),
    ],
    to: '/work/aliyah-estate',
  }),
  place({
    slug: 'draft-terracotta-villa',
    name: 'Terracotta villa',
    area: 'Marrakech',
    summary: 'Earth-coloured walls around a long pool.',
    text: ['A villa in warm earth tones, arranged around its pool. We photographed the outside in soft light, then followed the view indoors, through the living room and the bedrooms that open towards the water.'],
    layout: 'two',
    show: [57, 61, 59, 53].map(g),
    more: [56, 58, 62, 51, 52, 60].map(g),
  }),
  place({
    slug: 'w-resort',
    name: 'W Resort',
    area: 'Marrakech',
    summary: 'Stone, dark timber and a covered terrace beside the pool.',
    text: [],
    layout: 'feature',
    dark: true,
    show: [
      a('new-103', 'W Resort villa above a long pool'),
      a('terrace-feature', 'Covered terrace running along the pool'),
      a('selected-28', 'Long dining table beside sliding glass doors'),
      a('selected-29', 'Kitchen counter with black stools and lit shelves'),
      g(63),
      g(30),
    ],
    to: '/work/w-resort',
  }),
  place({
    slug: 'draft-indoor-pool',
    name: 'Indoor pool',
    area: 'Marrakech',
    summary: 'A covered pool with warm plaster and greenery.',
    text: [],
    layout: 'two',
    show: [g(17), g(16), g(13), g(14)],
    // Too few photos for a page of its own: they open full screen instead.
    to: null,
  }),
];

export const isDraft = (p: Place) => p.slug.startsWith('draft-');
/** Places with their own page. */
export const placePages = places.filter((p) => p.to === `${airbnbPath}/${p.slug}`);

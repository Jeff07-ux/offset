import type { ImageMetadata } from 'astro';
import resortHero from '../assets/work/w-resort/hero-drone-poster.jpg';
import { films, moreFilms, verticalFilms, type Film } from './films';
import { g, type Photo } from './places';

// Films, photographs, websites and page text for each project, by its file name in src/content/work.
// Title, description, services and cover live in that Markdown file.

export type ProjectFilm = Omit<Film, 'length'> & { heading: string; text: string };
export type ProjectMedia = {
  intro: string[];
  hero?: ImageMetadata;
  /** Silent film that plays behind the title, over `hero`. */
  heroFilm?: string;
  films?: ProjectFilm[];
  /** Heading of the films section, if not "Films". */
  filmsTitle?: string;
  /** Upright photographs shown under the films. */
  filmPhotos?: (Photo & { name: string })[];
  photosText?: string;
  photos?: (Photo & { name: string })[];
  /** Slugs from src/data/websites.ts. */
  websites?: string[];
};

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/work/{w-resort,aliyah-estate,airbnb-projects,villa-yasmine}/*.jpg', { eager: true });
const photo = (folder: string, name: string, alt: string, wide = false) => {
  const file = files[`../assets/work/${folder}/${name}.jpg`];
  if (!file) throw new Error(`Missing project photo: ${folder}/${name}`);
  return { name, image: file.default, alt, wide };
};
const resort = (n: string, alt: string, wide = false) => photo('w-resort', `photo-${n}`, alt, wide);
const estate = (name: string, alt: string, wide = false) => photo('aliyah-estate', name, alt, wide);

const terracotta = (name: string, alt: string) => photo('villa-yasmine', name, alt);

const gallery = (n: number) => ({ ...g(n), name: String(n) });

export const projectMedia: Record<string, ProjectMedia> = {
  'w-resort': {
    hero: resortHero,
    heroFilm: '/media/w-resort/hero-drone.mp4',
    intro: [
      'W Resort creates residential destinations in Marrakech, bringing contemporary architecture, considered design and the character of the city together.',
      'For W Resort, we created films and photography that explore the spaces, the atmosphere and the life around them.',
    ],
    films: [
      { ...films.night, heading: 'The night guest experience.', text: 'A portrait of the guest experience after dark, following the atmosphere, spaces and lifestyle that come alive through the evening at W Resort.' },
      { ...films.day, heading: 'A quieter kind of day.', text: 'A slower look at the resort in daylight. Moving through the architecture and its surroundings, this film captures the quiet details, natural light and sense of space that shape a day at W Resort.' },
      { ...films.teaser, heading: 'A new chapter begins.', text: 'Before the villas take shape, the land tells the first part of the story. We created this teaser to introduce the future site of W Resort 2 and the vision for the villas to come.' },
      { ...verticalFilms.resort, heading: 'A different point of view.', text: 'Made for Instagram, this vertical film brings the W Resort experience into a format designed to be discovered on a phone.' },
    ],
    photosText: 'Property photographs created to show the spaces and atmosphere of W Resort for sales and rental marketing.',
    photos: [
      resort('01', 'Path between palm trees to the villa entrance', true),
      resort('02', 'Ochre and stone facade behind palm trees'),
      resort('03', 'Pool and lawn beside a stone-clad wall'),
      resort('04', 'Covered terrace with a high table beside the pool'),
      resort('05', 'Covered terrace running along the pool'),
      resort('06', 'Grey corner sofa and timber media wall', true),
      resort('07', 'Dining area with a marble wall and timber panels'),
      resort('08', 'Long dining table beside sliding glass doors'),
      resort('09', 'Kitchen counter with black stools and lit shelves'),
      resort('10', 'Green upholstered bed beside a walnut wardrobe'),
    ],
  },
  'aliyah-estate': {
    intro: [
      'Aliyah Estate is a real estate agency presenting contemporary villas, from the street and the garden to the rooms inside.',
      'For Aliyah Estate, we created films, photography and a website that show each villa the way a buyer would discover it: its architecture, its light and the way it is lived in.',
    ],
    films: [
      { ...films.villa, heading: 'From the street to the sofa.', text: 'A short horizontal film that moves from the facade to the living spaces, made to be watched and shared on social media.' },
      { ...verticalFilms.estate, heading: 'Exterior and interior.', text: 'A vertical film for Instagram that sets the exterior against the interior.' },
      { ...moreFilms.estateVertical, heading: 'Around the pool.', text: 'A second vertical film that circles the villa, from the pool to the water feature on its facade.' },
      { ...moreFilms.miloud, heading: 'Villa Miloud.', text: 'A vertical film that starts at the pool, moves through the living spaces and bedrooms, and ends at the front door.' },
    ],
    photosText: 'Property photographs of the architecture, the pool and the interiors, created for Aliyah Estate’s listings.',
    photos: [
      estate('street', 'Aliyah Estate villas seen from the street, behind a row of palm trees', true),
      estate('pool-terrace', 'Villa facade with a turquoise pool and terrace'),
      estate('pool-side', 'Pool running along the side of the villa'),
      estate('entrance', 'Stone-clad entrance with a tall wooden door'),
      estate('garden-side', 'Side garden and garage of the villa'),
      photo('airbnb-projects', 'outdoor-this', 'Contemporary villa with palms, lawn and pool', true),
      estate('living-room', 'Furnished living room opening onto the garden'),
      estate('living-room-2', 'Living room with sofas and garden view'),
      estate('bedroom', 'Bedroom with a padded headboard and warm wall lighting'),
      estate('bedroom-2', 'Bedroom with sliding doors to a terrace'),
      estate('garden-lounge', 'Sunken lounge and pergola beside the pool', true),
      estate('hall-stairs', 'Marble hall with a glass staircase'),
      estate('stairs', 'Marble staircase with a wooden shelving screen'),
      estate('hall', 'Entrance hall with wooden doors and marble floor'),
      estate('landing', 'Staircase landing under a lit ceiling'),
      estate('detail-wallpaper', 'Bedside table against orange botanical wallpaper'),
      estate('detail-lights', 'Glass pendant lights beside a curtain'),
      estate('detail-lounge', 'Armchairs below an abstract painting'),
      estate('detail-sofa', 'Sofa corner with cushions and a wooden side table'),
      estate('detail-facade', 'Facade and pool seen from below'),
      estate('detail-window', 'Tall window reflected in the pool'),
    ],
    websites: ['aliyah-estate', 'aliyah-estate-blog'],
  },
  'villa-yasmine': {
    intro: [
      'A villa in warm earth tones, arranged around its pool, with planted terraces above and shaded seating in the garden.',
      'We photographed and filmed the villa, outside and in, from the garden and the pool to the living room and the bedrooms that open towards the water.',
    ],
    filmsTitle: 'Instagram content',
    films: [
      { ...moreFilms.terracottaDay, heading: 'By day.', text: 'A vertical film that starts at the entrance, crosses the garden and moves through the rooms in daylight.' },
      { ...moreFilms.terracottaNight, heading: 'By night.', text: 'The same villa after dark, with the pool, the terraces and the garden lit for the evening.' },
    ],
    filmPhotos: [
      terracotta('garden-loungers', 'Two loungers under a straw parasol beside the pool'),
      terracotta('plunge-pool', 'Small pool and hanging chair seen from above'),
      terracotta('facade-pool', 'Terracotta facade and roof terrace above the pool'),
      terracotta('terrace-plants', 'Potted plants along the upper terrace under a blue sky'),
      terracotta('curtain-light', 'Sunlight through sheer curtains beside the kitchen counter'),
      terracotta('staircase-lamps', 'Glass pendant lamps beside the open staircase'),
      terracotta('pool-water', 'Light on the stone tiles under the pool water'),
    ],
    photosText: 'Outside, the walls, the pool and the palms. Inside, timber, green velvet, patterned rugs and painted murals.',
    photos: [
      { ...gallery(57), wide: true },
      gallery(56),
      gallery(58),
      { ...gallery(62), wide: true },
      gallery(61),
      gallery(51),
      { ...gallery(52), wide: true },
      gallery(53),
      gallery(59),
      { ...gallery(60), wide: true },
    ],
  },
  'aliyah-prestige': {
    intro: ['We helped Aliyah Prestige bring its concierge experience online: a clear presentation of its services, experiences and stories, designed to make discovery and enquiries feel effortless.'],
    websites: ['aliyah-prestige'],
  },
  dooum: {
    intro: ['A website concept for bespoke cedar, walnut and thuya furniture, presented alongside ready-to-buy pieces and individual orders from a Marrakech workshop.'],
    websites: ['dooum'],
  },
};

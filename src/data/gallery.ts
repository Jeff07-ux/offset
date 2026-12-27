import type { ImageMetadata } from 'astro';
import { alts } from './photo-alts';
import { a, places } from './places';
import { projectMedia } from './projects';

// Gallery photographs, converted from the client's Drive folder into src/assets/gallery.
// File names start with a two-digit number; the category map below is keyed by that number.

export const categories = [
  { id: 'pools', label: 'Pools & outdoor', alt: 'Pool and outdoor space' },
  { id: 'living', label: 'Living & kitchens', alt: 'Living space' },
  { id: 'bedrooms', label: 'Bedrooms', alt: 'Bedroom' },
  { id: 'architecture', label: 'Architecture', alt: 'Architecture and facade' },
  { id: 'details', label: 'Details', alt: 'Interior detail' },
] as const;

export type CategoryId = (typeof categories)[number]['id'];

const byCategory: Record<CategoryId, number[]> = {
  pools: [3, 16, 17, 18, 21, 22, 25, 36, 37, 38, 39, 40, 41, 56, 57, 62, 77, 78, 79],
  living: [1, 2, 9, 20, 24, 26, 27, 28, 33, 34, 46, 51, 52, 53, 61, 63, 64, 65, 66, 67, 69, 73, 74, 75, 76, 92, 94, 96],
  bedrooms: [4, 6, 7, 10, 29, 30, 31, 32, 47, 48, 49, 54, 55, 59, 60, 71, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 93, 95, 97, 98, 99],
  architecture: [19, 35, 42, 45, 58, 72],
  details: [5, 8, 11, 12, 13, 14, 15, 23, 43, 44, 50, 68, 70],
};

// The latest shoot (files 80-99). These lead every filter.
const latest = new Set(Array.from({ length: 20 }, (_, i) => 80 + i));

const categoryOf = new Map<number, CategoryId>();
for (const [id, numbers] of Object.entries(byCategory) as [CategoryId, number[]][]) {
  for (const n of numbers) categoryOf.set(n, id);
}

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/gallery/*.webp', { eager: true });

// Gallery photos that belong to a project. Photos of an Airbnb place find their page by themselves.
const owners: Record<string, number[]> = {
  '/work/w-resort': [26, 27, 28, 30, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 63, 64, 73, 74, 75, 76, 77],
  '/work/aliyah-estate': [2, 3, 4, 7, 8, 43, 44, 45, 72, 78, 79],
  '/work/airbnb-projects/dekka-duplex': [5, 12, 66, 67, 68, 69],
};
const hrefOf = (n: number, image: ImageMetadata) =>
  Object.keys(owners).find((href) => owners[href].includes(n)) ?? places.find((p) => p.to && p.photos.some((x) => x.image.src === image.src))?.to ?? undefined;

export const photos = Object.entries(files)
  .map(([path, mod]) => {
    const n = Number(path.match(/\/(\d+)-[^/]+\.webp$/)?.[1]);
    const category = categoryOf.get(n) ?? 'details';
    const alt = alts[n] ?? categories.find((c) => c.id === category)!.alt;
    return { n, image: mod.default, category, alt, href: hrefOf(n, mod.default) };
  })
  .sort((a, b) => a.n - b.n);

// Display order: take one photo from each category in turn, so the "All" view mixes
// pools, rooms and details instead of showing near-identical shots side by side.
// The latest shoot comes first, so it sits at the top of "All" and of its own filters.
const mix = (list: GalleryPhoto[]) => {
  const queues = categories.map((c) => list.filter((p) => p.category === c.id));
  const out: GalleryPhoto[] = [];
  while (queues.some((q) => q.length)) for (const q of queues) if (q.length) out.push(q.shift()!);
  return out;
};

// Room 8 (89-91) and room 13 (97-99) open the gallery, ahead of the rest of the latest shoot.
type GalleryPhoto = { n: number; image: ImageMetadata; category: CategoryId; alt: string; href?: string };

// Project and Airbnb photos that the gallery folder does not already hold (many exist in both).
const estate = (name: string, category: CategoryId) => {
  const photo = projectMedia['aliyah-estate'].photos!.find((p) => p.name === name)!;
  return { image: photo.image, alt: photo.alt, category, href: '/work/aliyah-estate' };
};
const fromPlace = (slug: string, category: CategoryId, names: string[]) => {
  const place = places.find((p) => p.slug === slug)!;
  return names.map((name) => {
    const { image } = a(name, '');
    const photo = place.photos.find((p) => p.image.src === image.src)!;
    return { image, alt: photo.alt, category, href: place.to ?? undefined };
  });
};
const extras: GalleryPhoto[] = [
  { image: projectMedia['w-resort'].photos![0].image, alt: projectMedia['w-resort'].photos![0].alt, category: 'architecture' as const, href: '/work/w-resort' },
  estate('street', 'architecture'),
  estate('entrance', 'architecture'),
  estate('garden-side', 'architecture'),
  estate('hall-stairs', 'architecture'),
  estate('hall', 'architecture'),
  estate('landing', 'architecture'),
  estate('stairs', 'architecture'),
  estate('pool-terrace', 'pools'),
  estate('pool-side', 'pools'),
  estate('garden-lounge', 'pools'),
  estate('living-room-2', 'living'),
  estate('bedroom-2', 'bedrooms'),
  estate('detail-sofa', 'details'),
  ...fromPlace('aliyah-estate', 'pools', ['portrait-27']),
  ...fromPlace('samira-apartment', 'living', ['current-03', 'current-14', 'portrait-04']),
  ...fromPlace('samira-apartment', 'details', ['current-00', 'current-01', 'samira-detail-15', 'samira-detail-20', 'samira-detail-09', 'samira-detail-12']),
  ...fromPlace('dekka-duplex', 'details', ['selected-12', 'selected-16', 'selected-17']),
  { ...a('portrait-24', 'White armchairs beside a dark media wall'), category: 'living' as const },
].map((p, i) => ({ ...p, n: 100 + i }));

const pinned = [89, 90, 91, 97, 98, 99];

export const orderedPhotos = [
  ...pinned.map((n) => photos.find((p) => p.n === n)!),
  ...mix(photos.filter((p) => latest.has(p.n) && !pinned.includes(p.n))),
  ...mix([...extras, ...photos.filter((p) => !latest.has(p.n))]),
];

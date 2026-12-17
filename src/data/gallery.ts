import type { ImageMetadata } from 'astro';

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

export const photos = Object.entries(files)
  .map(([path, mod]) => {
    const n = Number(path.match(/\/(\d+)-[^/]+\.webp$/)?.[1]);
    const category = categoryOf.get(n) ?? 'details';
    const alt = categories.find((c) => c.id === category)!.alt;
    return { n, image: mod.default, category, alt };
  })
  .sort((a, b) => a.n - b.n);

// Display order: take one photo from each category in turn, so the "All" view mixes
// pools, rooms and details instead of showing near-identical shots side by side.
// The latest shoot comes first, so it sits at the top of "All" and of its own filters.
const mix = (list: typeof photos) => {
  const queues = categories.map((c) => list.filter((p) => p.category === c.id));
  const out: typeof photos = [];
  while (queues.some((q) => q.length)) for (const q of queues) if (q.length) out.push(q.shift()!);
  return out;
};

// Room 8 (89-91) and room 13 (97-99) open the gallery, ahead of the rest of the latest shoot.
const pinned = [89, 90, 91, 97, 98, 99];

export const orderedPhotos = [
  ...pinned.map((n) => photos.find((p) => p.n === n)!),
  ...mix(photos.filter((p) => latest.has(p.n) && !pinned.includes(p.n))),
  ...mix(photos.filter((p) => !latest.has(p.n))),
];

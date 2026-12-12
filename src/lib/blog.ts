import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** All posts, newest first. */
export const getPosts = async () => (await getCollection('blog')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }).toUpperCase();

/** Minutes to read, at about 220 words a minute. */
export const readingTime = (post: Post) => Math.max(1, Math.ceil((post.body ?? '').split(/\s+/).filter(Boolean).length / 200));

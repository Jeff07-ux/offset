import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'work'>;

/** All case studies, in their set order, then newest first. */
export const getProjects = async () => (await getCollection('work')).sort((a, b) => a.data.order - b.data.order || b.data.date.valueOf() - a.data.date.valueOf());

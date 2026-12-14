import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'work'>;

/** All case studies, newest first. */
export const getProjects = async () => (await getCollection('work')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

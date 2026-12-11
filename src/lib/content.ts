import { getCollection, type CollectionEntry } from 'astro:content';

type Published = 'projects' | 'articles';

/** Entries sorted newest first. Drafts are hidden in production builds. */
export async function getPublished<C extends Published>(collection: C) {
  const entries = (await getCollection(collection, ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  )) as CollectionEntry<C>[];
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

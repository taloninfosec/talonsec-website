import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '@/i18n/ui';

const byDateDesc = (a: { data: { publishedAt: Date } }, b: { data: { publishedAt: Date } }) =>
  b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf();

/** URL slug for a writeup/research entry — the id without its locale prefix. */
export function slugOf(entry: { id: string }): string {
  return entry.id.replace(/^(en|vi)\//, '');
}

export async function getWriteups(locale: Locale, includeDrafts = false) {
  const entries = await getCollection(
    'writeups',
    ({ data }) => data.locale === locale && (includeDrafts || !data.draft)
  );
  return entries.sort(byDateDesc);
}

export async function getResearch(locale: Locale, includeDrafts = false) {
  const entries = await getCollection(
    'research',
    ({ data }) => data.locale === locale && (includeDrafts || !data.draft)
  );
  return entries.sort(byDateDesc);
}

export async function getMembers() {
  return getCollection('members');
}

/** Find the equivalent article in another locale via translationKey. */
export async function getTranslation<
  C extends 'writeups' | 'research',
>(collection: C, entry: CollectionEntry<C>, otherLocale: Locale) {
  const key = entry.data.translationKey;
  if (!key) return undefined;
  const candidates = await getCollection(collection, ({ data }) => data.translationKey === key);
  return candidates.find((candidate) => candidate.data.locale === otherLocale);
}

export function uniqueValues<D>(
  entries: { data: D }[],
  pick: (data: D) => string | undefined
): string[] {
  const set = new Set<string>();
  for (const entry of entries) {
    const value = pick(entry.data);
    if (value) set.add(value);
  }
  return Array.from(set).sort();
}

import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { slugOf } from '@/lib/content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const research = (await getCollection('research', ({ data }) => data.locale === 'en' && !data.draft)).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
  );

  return rss({
    title: 'TalonSec — Research',
    description: 'Original security research and technical investigations by TalonSec.',
    site: context.site ?? 'https://talonsec.xyz',
    items: research.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      link: `/research/${slugOf(entry)}/`,
      pubDate: entry.data.publishedAt,
      categories: [entry.data.category],
    })),
    customData: '<language>en</language>',
  });
}

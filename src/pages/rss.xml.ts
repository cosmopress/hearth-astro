import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { published, postPath } from '../lib/journal';
import { siteConfig } from '../site.config';

export const GET: APIRoute = async ({ site }) => rss({
  title: siteConfig.title,
  description: siteConfig.description,
  site: site ?? siteConfig.url,
  items: (await published()).map(({ id, data }) => ({
    title: data.title,
    description: data.description,
    pubDate: data.pubDate,
    categories: data.tags,
    link: postPath(id),
  })),
});

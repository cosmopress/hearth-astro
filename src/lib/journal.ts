import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig } from '../site.config';
import { sitePath } from './paths';

export async function published() {
  const posts = await getCollection('journal', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id));
}

export function postPath(id: string) {
  return sitePath('/journal/' + id.split('/').map(encodeURIComponent).join('/') + '/');
}

export function postInfo(post: CollectionEntry<'journal'>) {
  const date = post.data.pubDate.toLocaleDateString(siteConfig.lang, {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
  const minutes = Math.max(1, Math.ceil((post.body ?? '').trim().split(/\s+/).length / 220));
  return siteConfig.journal.showReadingTime ? date + ' · ' + minutes + ' min read' : date;
}

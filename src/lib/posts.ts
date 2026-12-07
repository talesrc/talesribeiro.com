import { getCollection, type CollectionEntry } from 'astro:content';
import { localePath, type Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

/** id looks like 'en/my-post' -> lang 'en', slug 'my-post' */
export function postLang(post: Post): Lang {
  return post.id.split('/')[0] as Lang;
}

export function postSlug(post: Post): string {
  return post.id.split('/').slice(1).join('/');
}

export function postUrl(post: Post): string {
  return localePath(postLang(post), `/writing/${postSlug(post)}`);
}

/** Published posts in one language, newest first. Drafts show only in `astro dev`. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection('blog', (p) => postLang(p) === lang && (import.meta.env.DEV || !p.data.draft));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function findTranslation(post: Post): Promise<Post | undefined> {
  const key = post.data.translationKey;
  if (!key) return undefined;
  const all = await getCollection('blog', (p) => !p.data.draft || import.meta.env.DEV);
  return all.find((p) => p.data.translationKey === key && postLang(p) !== postLang(post));
}

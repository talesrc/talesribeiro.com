import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../../data/site';
import { getPosts, postUrl } from '../../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPosts('pt');
  return rss({
    title: site.name,
    description: site.description['pt'],
    site: context.site!,
    customData: '<language>pt-BR</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postUrl(post),
      categories: post.data.tags,
    })),
  });
}

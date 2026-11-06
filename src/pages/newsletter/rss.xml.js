import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const news = await getCollection("newsletter");
  return rss({
    xmlns: {
      media: 'http://search.yahoo.com/mrss/'
    },
    title: 'Bloxstrap Newsletter',
    description: 'News for Bloxstrap',
    site: context.site,
    items: news.map((post) => ({
      title: post.data.title,
      author: post.data.author,
      link: `/newsletter/${post.id}`,
      customData: `<media:thumbnail>${new URL(post.data.cover.src, context.site)}</media:thumbnail>`,
    })),
  });
}

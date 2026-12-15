import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  let news = await getCollection("newsletter");
  news = news.reverse();
  return rss({
    title: 'Corestrap Newsletter',
    description: 'News for Corestrap',
    site: context.site,
    items: news.map((post) => ({
      title: post.data.title,
      author: post.data.author,
      pubDate: post.data.pubDate,
      link: `/newsletter/${post.id}`,
      
      // this is a nonstandard RSS tag that C# SimpleRSSReader for some reason parses. beats me :p
      customData: `<image>${new URL(post.data.cover.src, context.site)}</image>`,
    })),
  });
}

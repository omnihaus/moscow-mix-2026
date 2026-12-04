import { getPostSlug, getSiteConfig, isPublished } from '@/lib/site-data';

// Plain-text site summary for AI assistants (https://llmstxt.org), built from
// the same live Firebase content as the site and refreshed with it.
export const revalidate = 300;

const SITE_URL = 'https://www.moscowmix.com';
const oneLine = (text = '') => text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

export async function GET() {
  const config = await getSiteConfig();
  const products = config.products;
  const posts = config.blogPosts.filter((post) => isPublished(post));

  const body = `# Moscow Mix

> Moscow Mix makes solid 100% pure copper drinkware (Moscow Mule mugs, water bottles and jugs) and natural wood wool fire starters. Products are sold in the United States and Canada through Amazon; product pages on this site link to the Amazon listings.

## Shop

- [Copper mugs and drinkware](${SITE_URL}/shop/copper)
- [Natural wood wool fire starters](${SITE_URL}/shop/fire)

## Products

${products
  .map((p) => `- [${p.name}](${SITE_URL}/product/${encodeURIComponent(p.id)})${p.subtitle ? `: ${oneLine(p.subtitle)}` : ''}`)
  .join('\n')}

## Guides

${posts
  .map((post) => {
    const summary = oneLine(post.aeoAnswer || post.metaDescription || post.excerpt);
    return `- [${post.title}](${SITE_URL}/journal/${encodeURIComponent(getPostSlug(post))})${summary ? `: ${summary}` : ''}`;
  })
  .join('\n')}

## About

- [Our story](${SITE_URL}/about)
- [Contact](${SITE_URL}/contact)
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

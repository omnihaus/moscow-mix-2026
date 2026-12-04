import type { MetadataRoute } from 'next';

// AI search and assistant crawlers are allowed explicitly, so a future
// blanket rule can't shut them out by accident.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Google-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/admin' },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: '/admin' },
    ],
    sitemap: 'https://www.moscowmix.com/sitemap.xml',
    host: 'https://www.moscowmix.com',
  };
}

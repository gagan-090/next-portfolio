import { SITE_URL } from '@/lib/site';

// Next.js requests a data copy of every linked page (?_rsc=...). It repeats the page,
// and 90% of Google's visits in Oct-Dec 2026 went to these copies.
const disallow = ['/api', '/api/', '/*?_rsc=', '/*&_rsc='];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      // Search and AI crawlers may access public content. Access does not guarantee inclusion.
      { userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'], allow: '/', disallow },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

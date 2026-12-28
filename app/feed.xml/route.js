import { SITE_URL, site } from '@/lib/site';
import { guidesData } from '@/data/guides';
import { blogService } from '@/lib/blogService';

export const revalidate = 3600;

const esc = (t = '') => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const { data: posts } = await blogService.getBlogs({ limit: 30 });
  const items = [
    ...guidesData.map((g) => ({ title: g.title, url: `${SITE_URL}/guides/${g.slug}`, text: g.description, date: g.published })),
    ...(posts || []).map((p) => ({ title: p.title, url: `${SITE_URL}/blog/${p.slug}`, text: p.excerpt, date: p.published_at })),
  ].filter((i) => i.date).sort((a, b) => new Date(b.date) - new Date(a.date));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${esc(site.name)}: articles and guides</title><link>${SITE_URL}</link>
<description>${esc(site.description)}</description><language>en</language>
<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items.map((i) => `<item><title>${esc(i.title)}</title><link>${i.url}</link><guid>${i.url}</guid><pubDate>${new Date(i.date).toUTCString()}</pubDate><description>${esc(i.text)}</description></item>`).join('\n')}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

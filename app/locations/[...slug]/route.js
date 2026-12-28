import { SITE_URL } from '@/lib/site';

// The 6,000-place city directory was removed in December 2026. 410 tells search engines the pages are
// permanently gone, so they stop spending crawl visits on them. Old city URLs with a real equivalent
// are redirected in next.config.mjs before they reach this handler.
export const dynamic = 'force-static';
export const dynamicParams = true;
export const generateStaticParams = () => [];

export function GET() {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page removed | Gagan Shukla</title></head><body style="font-family:system-ui;max-width:40rem;margin:4rem auto;padding:0 1rem;line-height:1.6"><h1>This page has been removed</h1><p>The city directory is no longer available. These pages may help:</p><ul><li><a href="${SITE_URL}/services">App, website and software development services</a></li><li><a href="${SITE_URL}/hire">Countries I work with</a></li><li><a href="${SITE_URL}/contact">Send a project brief</a></li></ul></body></html>`;
  return new Response(html, { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } });
}

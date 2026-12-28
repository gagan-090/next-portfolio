// Crawls every sitemap URL plus every internal link found on those pages.
// Local:  npm run build && npm start, then npm run seo:check
// Live:   BASE_URL=https://www.gaganshukla.in npm run seo:check
const base = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const site = 'https://www.gaganshukla.in';
const problems = [];
const fail = (path, message) => problems.push(`${path}: ${message}`);
const get = (path, redirect = 'manual') => fetch(base + path, { redirect, signal: AbortSignal.timeout(30000) });
const decode = (s = '') => s.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

const sitemap = await (await get('/sitemap.xml')).text();
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => decode(m[1]).replace(site, '') || '/');
if (paths.length < 40) fail('/sitemap.xml', `only ${paths.length} URLs`);

const seen = { title: new Map(), description: new Map(), faq: new Map() };
const unique = (kind, value, path) => {
  if (seen[kind].has(value)) fail(path, `same ${kind} as ${seen[kind].get(value)}: "${value}"`);
  else seen[kind].set(value, path);
};
// Phrases that put buyers off. Do not bring them back.
const banned = [/no calls/i, /not promises/i, /not been independently verified/i, /owner-reported/i, /not employment/i, /does not claim/i];
const links = new Map();

for (const path of paths) {
  const response = await get(path);
  if (response.status !== 200) { fail(path, `HTTP ${response.status}`); continue; }
  const html = await response.text();
  const title = decode(html.match(/<title>(.*?)<\/title>/s)?.[1]);
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1]);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]?.replace(/\/$/, '');
  const blog = path.startsWith('/blog/'); // titles and descriptions come from the CMS
  if (!title) fail(path, 'no title'); else unique('title', title, path);
  if (!blog && title.length > 65) fail(path, `title is ${title.length} characters`);
  if (!description) fail(path, 'no description'); else unique('description', description, path);
  if (!blog && (description.length < 70 || description.length > 160)) fail(path, `description is ${description.length} characters`);
  if (canonical !== (site + path).replace(/\/$/, '')) fail(path, `canonical is ${canonical}`);
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) fail(path, 'noindex page in sitemap');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fail(path, `${h1} H1 headings`);
  if (!/<meta property="og:image" content="[^"]+"/.test(html)) fail(path, 'no social image');
  const body = decode(html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
  for (const phrase of banned) if (phrase.test(body)) fail(path, `contains ${phrase}`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      if (data['@type'] === 'FAQPage') for (const q of data.mainEntity) {
        unique('faq', q.name, path);
        if (!body.includes(q.name) || !body.includes(q.acceptedAnswer.text)) fail(path, `FAQ schema not visible on page: ${q.name}`);
      }
    } catch { fail(path, 'invalid JSON-LD'); }
  }
  for (const [, href] of html.matchAll(/<a[^>]+href="(\/[^"#?]*)/g)) if (!links.has(href)) links.set(href, path);
  console.log(`checked ${path}`);
}

for (const [href, from] of links) {
  const { status } = await get(href);
  if (status !== 200) fail(href, `linked from ${from} but returns HTTP ${status}`);
  else if (!paths.includes(href) && !/\.\w+$/.test(href) && !(base.includes('localhost') && href.startsWith('/blog'))) fail(href, `linked from ${from} but missing from the sitemap`);
}

const redirects = {
  '/hire/india': '/hire/delhi-ncr', '/hire/varanasi': '/hire/delhi-ncr', '/hire/canada': '/hire/usa', '/hire/singapore': '/hire', '/hire/europe': '/hire',
  '/locations': '/hire', '/locations/delhi': '/hire/delhi-ncr', '/locations/greater-noida': '/hire/delhi-ncr',
  '/locations/noida/app-maintenance': '/services/mobile-app-development', '/locations/gurugram/ios-app-development': '/services/mobile-app-development',
  '/locations/faridabad/flutter': '/services/mobile-app-development', '/locations/lucknow/mvp-development': '/services/saas-mvp-development',
  '/locations/lucknow/ecommerce-app-development': '/services/ecommerce-development', '/locations/lucknow/enterprise-apps': '/services/erp-development',
  '/locations/gurugram/backend-api-development': '/services/web-development',
  '/compare': '/about', '/services/logistics-apps': '/services/logistics-app-development', '/guides/app-requirements-brief': '/guides/plan-custom-software-project',
  '/guides/app-development-cost-in-india': '/guides/freelance-software-development-cost', '/guides/how-long-does-it-take-to-build-an-app': '/guides/freelance-software-development-cost',
  '/guides/play-store-launch-checklist': '/services/mobile-app-development', '/projects/TMConnact': '/projects/tmconnect', '/projects/saas-software': '/services/saas-mvp-development',
  '/work/truckmitr': '/projects/truckmitr', '/skills': '/tech-stack',
};
for (const [from, to] of Object.entries(redirects)) {
  const response = await get(from);
  const target = new URL(response.headers.get('location') || '/none', base).pathname;
  if (response.status !== 308 || target !== to) fail(from, `expected 308 to ${to}, got ${response.status} ${target}`);
  else if ((await get(to)).status !== 200) fail(from, `redirects to ${to}, which does not load`);
}
for (const gone of ['/locations/usa', '/locations/india/chintamani-1274129', '/locations/south-africa/page/3']) {
  const { status } = await get(gone);
  if (status !== 410) fail(gone, `expected HTTP 410, got ${status}`);
}
if ((await get('/no-such-page')).status !== 404) fail('/no-such-page', 'unknown pages must return 404');
const robots = await (await get('/robots.txt')).text();
if (!robots.includes(`Sitemap: ${site}/sitemap.xml`)) fail('/robots.txt', 'sitemap line missing');

if (problems.length) { console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`); process.exit(1); }
console.log(`\nAll good: ${paths.length} pages, ${links.size} internal links, ${Object.keys(redirects).length} redirects.`);

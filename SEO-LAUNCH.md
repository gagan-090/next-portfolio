# SEO status and next steps

Last changed: 28 December 2026. Older audit: `reports/seo-aeo/2026-10-12/`.

## Where things stood (Search Console, 27 Sep to 26 Dec 2026)

- 10 clicks, 1,950 impressions. Four of the clicks were searches for "gagan shukla".
- 25 of 60 sitemap pages indexed. 33 had been discovered but never crawled, including `/projects`, `/contact` and `/hire/usa`.
- 1,478 crawled pages were `noindex` city pages. 16 old URLs returned 404.
- External links: 0.
- Google AI features: 133 impressions, 1 click.

## What changed in this release

- The 6,000-place city directory is gone. Its URLs return 410, and old city URLs with a real equivalent redirect.
- `/hire` went from 11 near-identical pages to 6 different ones. The rest redirect.
- Every service, country page and guide has its own title, description, introduction and FAQs.
- The cost guide lists budgets buyers posted publicly, with links. They are not Gagan's prices.
- "No calls", "owner-reported", "not independently verified" and similar lines were removed.
- TMConnect is described as one product everywhere (a CRM for telecallers and field agents).
- Icon names are no longer readable text, and the icon font is about 12 KB instead of about 1.1 MB.
- GA4 loads when `NEXT_PUBLIC_GA_ID` is set, and records WhatsApp clicks, email clicks and form enquiries.

Second round, same day:

- Next.js upgraded to 16.5.3 for security fixes.
- New guides: offline driver app, proof of delivery, e-way bills in a transport app, AI chatbot running cost.
- Icons are self-hosted, so pages no longer load anything from Google Fonts.
- Text on the site can be selected and copied. Home page sections use real headings.
- RSS feed at `/feed.xml`, and IndexNow for Bing.

Third round, same day:

- TruckMitr's public Google Play numbers are on the home page and case study, with Gagan's role stated (main developer of an existing app).
- TMConnect is described as a CRM and calling app, which fits its Google Play listing. HashKart's backend is Django REST everywhere.
- Search Console: sitemap resubmitted. Indexing requested for `/`, `/projects`, `/contact`, `/about`, `/projects/truckmitr`, `/services/mobile-app-development`, `/services/web-development`, `/hire/usa` and `/hire/delhi-ncr`.
- Still to request after the next deploy: the four new guides and `/projects/tmconnect`.

## Rules to keep

- One page per real topic. Never publish a page made by swapping a city or country name.
- Keep facts in step across `resume.js`, `experience.js`, `projects.js`, `site.js` and `public/llms.txt`.
- Run `npm run seo:check` before and after each deploy.

## After deploying

1. `BASE_URL=https://www.gaganshukla.in npm run seo:check`
2. Search Console: resubmit the sitemap. Request indexing for `/`, `/projects`, `/contact`, `/services/logistics-app-development`, `/services/mobile-app-development`, `/services/crm-development`, `/hire/usa`, `/projects/truckmitr`, `/projects/tmconnect` and `/guides/freelance-software-development-cost`.
3. Create a GA4 property, set `NEXT_PUBLIC_GA_ID` in Vercel, redeploy and mark `generate_lead` as a key event.
4. Send one real test enquiry. Check that the row reaches `contact_messages` and that the email arrives.
5. Run `npm run seo:indexnow` so Bing picks up the changes.
6. Get links. Drafts are in `reports/off-site-kit.md`.

## 28 December 2026: blog and crawling

- All 11 blog posts were rewritten. Addresses are unchanged. Text is in `content/blog/<slug>.md`; titles and summaries are in `src/data/blogRevisions.js`.
- To change one of these posts, edit those two files. If a post is edited in Supabase and its `updated_at` is later than the date in `blogRevisions.js`, the Supabase version is used instead.
- Crawl stats (27 Sep to 26 Dec): 65,000 requests, 90% of them page-data copies (`?_rsc=`), mostly from the old city directory. HTML pages were 7%. `robots.txt` now blocks `?_rsc=`.
- Google crawled heavily from about 11 October to early November, then almost stopped. Host status was healthy, so this was low demand, not a server fault.
- After deploying: run `npm run seo:indexnow`, then request indexing for the React 19 and Flutter security posts.

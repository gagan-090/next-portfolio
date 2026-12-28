// Tells Bing and other IndexNow search engines that pages changed.
// Run after each deploy: npm run seo:indexnow
// The key is public by design: it only proves that the sender controls this site.
const site = 'https://www.gaganshukla.in';
const key = 'ebda6bb090f7526fac86178f5b680cb3';
const check = await fetch(`${site}/${key}.txt`);
if (!check.ok || (await check.text()).trim() !== key) { console.error('Key file is not live yet. Deploy first.'); process.exit(1); }
const sitemap = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'www.gaganshukla.in', key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(`Sent ${urlList.length} URLs. IndexNow answered HTTP ${response.status} (200 or 202 means accepted).`);
if (!response.ok) process.exit(1);

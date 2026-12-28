Edge functions run your code in a data centre near the visitor. They are useful for quick decisions such as redirects, language selection and checking a login cookie. They do not help when the code needs several trips to a database far away, and can make that slower. For most Next.js sites, static pages on a CDN give a bigger improvement than edge functions.

## Static first, then edge, then server

| Where it runs | Good for | Example |
| --- | --- | --- |
| Static page on a CDN | The same content for everyone | Marketing pages, guides, blog |
| Edge function | A small decision per visitor | Redirect by country, A/B test, cookie check |
| Server function near the database | Anything with several queries | Dashboards, checkout, reports |

The common mistake is moving a dashboard to the edge because "edge is faster". If the function runs in Mumbai and the database is in Virginia, every query crosses the world. Running the function next to the database means one long trip instead of six.

## What changed in recent Next.js versions

Two changes make many older tutorials wrong, including an earlier version of this article.

- **`request.geo` is gone.** Next.js 15 removed it. On Vercel, read the location with the `@vercel/functions` package.
- **`middleware.ts` is now `proxy.ts`.** Next.js 16 renamed it, and [Proxy always runs on Node.js](https://nextjs.org/docs/app/api-reference/file-conventions/proxy). You cannot switch it to the edge runtime.

```ts
// proxy.ts (Next.js 16)
import { geolocation } from '@vercel/functions';
import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { country } = geolocation(request);
  const response = NextResponse.next();
  response.cookies.set('suggested-country', country ?? 'IN');
  return response;
}

export const config = { matcher: '/' };
```

So check your version before you plan around the edge. In a new Next.js project, static pages and a server close to your database are the default choice, and that is a good default.

## Be careful with redirects by country

Google mostly crawls from the United States. If you redirect every American visitor to a US page, Google may never see the others. Show a banner that suggests the local version instead, and give each version its own address.

## Limits to know about

- Many Node.js packages do not run in edge environments, because files and some system features are missing.
- Time and memory are limited, so image or PDF processing belongs elsewhere.
- Do not make security depend on this layer alone. Check permissions again in the code that reads the data.

## Is the edge worth it for a small business site?

Usually it is already there. A static Next.js site on Vercel, Cloudflare or Netlify is served from locations around the world without any edge code. Spend the time on smaller images and fewer scripts. [Core Web Vitals explained](/blog/web-performance-core-web-vitals-business-impact) covers what to fix first.

## Common questions

### What is the difference between edge and serverless functions?

Both run on demand. Serverless functions usually run in one region with full Node.js support. Edge functions run in many places, with a smaller set of features and a faster start.

### Does edge computing improve SEO?

Only indirectly, through faster pages. A static page gives the same benefit with less work.

Core Web Vitals are three measurements of how a page feels to real visitors: how fast the main content appears (LCP, aim for 2.5 seconds or less), how quickly it reacts to a tap (INP, 200 milliseconds or less) and how much it jumps around (CLS, 0.1 or less). Fix LCP first, because it is the one visitors notice most and it is usually caused by one or two large files.

## The three numbers

| Metric | Question it answers | Good | Poor |
| --- | --- | --- | --- |
| LCP | When can I see the main content? | 2.5 s or less | Over 4 s |
| INP | Does it react when I tap? | 200 ms or less | Over 500 ms |
| CLS | Does the page jump? | 0.1 or less | Over 0.25 |

These limits come from [Google's Core Web Vitals guidance](https://web.dev/articles/defining-core-web-vitals-thresholds). A page passes when at least 75% of its visits meet them, so your own test on office Wi-Fi does not count.

## Do Core Web Vitals affect ranking?

Yes, a little. Google uses them as one signal among many, and useful content matters more. A slow page with the best answer can still rank first, and a fast page with nothing to say will not. The stronger reason to care is the visitor who leaves before your page appears.

## What I found on my own site

I checked this site in December 2026. The largest problem was one I had not suspected: the icon font. It downloaded about 1.1 MB to show 99 small icons. Keeping only those icons brought it down to about 13 KB, with no visible change.

Look at your own site the same way. Open the Network tab in your browser, reload and sort by size. The biggest file is often something nobody remembers adding.

## Fix LCP

- Resize the main image to the size at which it is shown, and use WebP or AVIF.
- Do not lazy-load the main image. That setting is for images further down the page.
- Send the main text in the HTML. If it appears only after JavaScript loads, everyone waits.
- Load fonts from your own site, and only the weights you use.

```html
<img src="/hero.webp" width="1200" height="630" alt="Driver app on a phone" fetchpriority="high" />
```

## Fix INP

- Remove scripts you no longer need. Chat widgets, heat maps and old tracking tags are common causes.
- Break up long jobs so the browser can respond in between.
- Show that a tap was received straight away, even if the result takes longer.

## Fix CLS

- Give every image and video a width and height.
- Reserve space for banners, adverts and cookie notices.
- Do not insert content above what someone is already reading.

## Where to measure

Search Console and PageSpeed Insights show results from real Chrome users, if your site has enough visits. Lighthouse is a test on one simulated device. It is good for finding causes, but a score of 100 is not the goal.

## Common questions

### My site has no Core Web Vitals data. Why?

There are not enough visits yet. Use Lighthouse for now, and test on an ordinary Android phone over mobile data.

### Which is better for speed, Next.js or WordPress?

Either can be fast. Next.js makes it easier because pages can be built ahead of time. WordPress sites are usually slowed down by plugins and large themes, not by WordPress itself.

Want someone to look at yours? See [Next.js website and web app development](/services/web-development).

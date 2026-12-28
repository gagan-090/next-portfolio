// Unsplash resizes on request, so ask for the size that is shown instead of a 2,000 px original.
export function coverImage(url, width) {
  if (!url?.startsWith('https://images.unsplash.com/')) return url;
  return `${url.split('?')[0]}?auto=format&fit=crop&q=70&w=${width}`;
}

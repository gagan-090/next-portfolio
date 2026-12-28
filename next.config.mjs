/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
    ],
  },
  // Article text lives in content/blog and is read when a post is rendered.
  outputFileTracingIncludes: { '/blog/[slug]': ['./content/blog/*.md'] },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion', 'date-fns'],
  },
  // Preserve link equity from the old SPA URLs
  async redirects() {
    const ncr = '(delhi|noida|greater-noida|gurugram|gurgaon|faridabad|ghaziabad)';
    const city = '(delhi|noida|greater-noida|gurugram|gurgaon|faridabad|ghaziabad|lucknow|varanasi)';
    const to = (source, destination) => ({ source, destination, permanent: true });
    return [
      // Markets merged into the pages that cover them
      to('/hire/delhi', '/hire/delhi-ncr'),
      to('/hire/dehli', '/hire/delhi-ncr'),
      to('/hire/noida', '/hire/delhi-ncr'),
      to('/hire/varanasi', '/hire/delhi-ncr'),
      to('/hire/india', '/hire/delhi-ncr'),
      to('/hire/canada', '/hire/usa'),
      to('/hire/singapore', '/hire'),
      to('/hire/europe', '/hire'),

      // Old city/service URLs that Google still visits
      to(`/locations/:city${city}/mvp-development`, '/services/saas-mvp-development'),
      to(`/locations/:city${city}/ecommerce-app-development`, '/services/ecommerce-development'),
      to(`/locations/:city${city}/enterprise-apps`, '/services/erp-development'),
      to(`/locations/:city${city}/backend-api-development`, '/services/web-development'),
      to(`/locations/:city${city}/:service(app-maintenance|ios-app-development|android-app-development|flutter|react-native)`, '/services/mobile-app-development'),
      to(`/locations/:city${ncr}`, '/hire/delhi-ncr'),
      to('/locations', '/hire'),

      // Pages renamed or merged since the first version of the site
      to('/compare', '/about'),
      to('/services/logistics-apps', '/services/logistics-app-development'),
      to('/guides/app-requirements-brief', '/guides/plan-custom-software-project'),
      to('/guides/app-development-cost-in-india', '/guides/freelance-software-development-cost'),
      to('/guides/how-long-does-it-take-to-build-an-app', '/guides/freelance-software-development-cost'),
      to('/guides/play-store-launch-checklist', '/services/mobile-app-development'),
      to('/projects/TMConnact', '/projects/tmconnect'),
      to('/projects/saas-software', '/services/saas-mvp-development'),
      to('/work', '/projects'),
      to('/work/:projectId', '/projects/:projectId'),
      to('/skills', '/tech-stack'),

      // Old resume links (LinkedIn, job portals) now get the updated resume
      to('/Main_Resume_.pdf', '/Gagan_Shukla_Resume.pdf'),
    ];
  },
  async headers() {
    return [
      { source: '/(.*)', headers: securityHeaders },
      {
        source: '/:file(.*\\.(?:pdf|png|svg|jpg|jpeg|webp))',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }],
      },
    ];
  },
};

export default nextConfig;

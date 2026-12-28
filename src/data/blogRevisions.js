// Titles and summaries of the rewritten posts. The text is in content/blog/<slug>.md.
// Addresses, cover images, views and likes still come from Supabase.
const updated_at = '2026-12-28T12:00:00Z';

export const blogRevisions = {
  'mastering-state-management-react-19': {
    title: 'React 19 State Management: Signals, Context or Zustand?',
    excerpt: 'React 19 has no built-in signals. See what it added instead, when Context is enough, and when to use Zustand, Redux or TanStack Query.',
    reading_time_minutes: 5, updated_at,
  },
  'securing-cross-platform-mobile-applications': {
    title: 'Flutter App Security Best Practices: A Checklist',
    excerpt: 'A Flutter security checklist: API keys, token storage, server checks, obfuscation and when certificate pinning is worth the risk.',
    reading_time_minutes: 5, updated_at,
  },
  'optimizing-react-native-memory-leaks': {
    title: 'React Native Memory Leaks: How to Find and Fix Them',
    excerpt: 'Find React Native memory leaks with heap snapshots, then fix the usual causes: listeners, GPS watchers, timers and large images.',
    reading_time_minutes: 5, updated_at,
  },
  'websockets-vs-sse-real-time-chat': {
    title: 'WebSockets vs SSE vs Polling: Which Should You Use?',
    excerpt: 'SSE suits one-way updates, WebSockets suit two-way chat and polling is often enough. Compare them with real examples and code.',
    reading_time_minutes: 4, updated_at,
  },
  'monorepos-2026-turborepo-nx': {
    title: 'Turborepo vs Nx: Do You Need a Monorepo?',
    excerpt: 'When one repository for web, mobile and backend helps, when it does not, and how to choose between Turborepo and Nx.',
    reading_time_minutes: 4, updated_at,
  },
  'rise-of-edge-databases-sqlite-turso-supabase': {
    title: 'Do You Need an Edge Database? Turso, Supabase, SQLite',
    excerpt: 'Most apps are fine with one Postgres database near their users. See when read replicas, Turso or SQLite on the phone are worth it.',
    reading_time_minutes: 4, updated_at,
  },
  'evolution-of-edge-computing-modern-web': {
    title: 'Edge Functions in Next.js: When They Help and When Not',
    excerpt: 'What edge functions are good for, why they can make dashboards slower, and what changed with proxy.ts in Next.js 16.',
    reading_time_minutes: 4, updated_at,
  },
  'advanced-postgresql-optimization-high-scale': {
    title: 'Slow PostgreSQL Query? Five Steps to Fix It',
    excerpt: 'Find slow PostgreSQL queries, read EXPLAIN ANALYZE, add the right index, remove repeated queries and control connections.',
    reading_time_minutes: 5, updated_at,
  },
  'designing-secure-authentication-architecture': {
    title: 'Secure Login for Web and Mobile Apps: What to Use',
    excerpt: 'Where to store login tokens, sessions or JWTs, refresh token rotation, OTP limits for India and when to use a login provider.',
    reading_time_minutes: 5, updated_at,
  },
  'modern-api-security-best-practices': {
    title: 'API Security Best Practices: An 8-Point Checklist',
    excerpt: 'The API security checks that matter most: record ownership, rate limits, input validation, CORS and small responses, with code.',
    reading_time_minutes: 5, updated_at,
  },
  'web-performance-core-web-vitals-business-impact': {
    title: 'Core Web Vitals Explained: LCP, INP and CLS Fixes',
    excerpt: 'What LCP, INP and CLS mean, how much they affect Google ranking, and what to fix first, with an example from my own website.',
    reading_time_minutes: 5, updated_at,
  },
};

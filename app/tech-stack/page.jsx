import TechStackView from '@/views/TechStackView';
import { JsonLd, breadcrumbSchema } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Tech Stack: Flutter, React Native, Next.js | Gagan Shukla',
  description:
    'The tools Gagan Shukla uses to build apps and websites: Flutter, React Native, Kotlin, Next.js, Node.js, Supabase, PostgreSQL, Firebase and AWS.',
  path: '/tech-stack',
  keywords: ['Flutter Developer Skills', 'React Native Skills', 'Full Stack Developer Skills', 'Next.js Developer'],
});

export default function TechStackPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Tech Stack', path: '/tech-stack' }])} />
      <TechStackView />
    </>
  );
}

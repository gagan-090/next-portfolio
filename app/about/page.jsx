import AboutView from '@/views/AboutView';
import { JsonLd, breadcrumbSchema, profilePageSchema } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'About Gagan Shukla — Full Stack Developer in Noida, India',
  description:
    'Gagan Shukla is an app developer in Noida, India, main developer of the TruckMitr logistics app and builder of TMConnect. Experience, education and awards.',
  path: '/about',
  keywords: ['About Gagan Shukla', 'Full Stack Developer Noida', 'Software Engineer India', 'AWS Certified Developer'],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />
      <JsonLd data={profilePageSchema()} />
      <AboutView />
    </>
  );
}

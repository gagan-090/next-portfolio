import ContactView from '@/views/ContactView';
import { JsonLd, breadcrumbSchema } from '@/components/seo/JsonLd';
import { pageMetadata, site, absoluteUrl } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contact Gagan Shukla | Get an App or Website Quote',
  description:
    'Send a short project brief by form, email or WhatsApp and get questions back, then a written scope and price for your app, website, CRM or SaaS product.',
  path: '/contact',
  keywords: ['Hire App Developer', 'Hire Full Stack Developer India', 'App Development Quote', 'Freelance Developer Contact'],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          url: absoluteUrl('/contact'),
          name: 'Contact Gagan Shukla',
          mainEntity: {
            '@type': 'Person',
            name: site.name,
            email: site.email,
            telephone: site.phone,
          },
        }}
      />
      <ContactView />
    </>
  );
}

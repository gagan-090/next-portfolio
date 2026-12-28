import ExperienceView from '@/views/ExperienceView';
import { JsonLd, breadcrumbSchema } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Work Experience | Gagan Shukla, App Developer',
  description:
    'Company roles held by Gagan Shukla at TruckMitr, Easyian and Codelevate since October 2024, building logistics, Flutter, React Native and web products.',
  path: '/experience',
  keywords: ['Gagan Shukla Experience', 'Flutter Developer Experience', 'React Native Developer Career'],
});

export default function ExperiencePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Experience', path: '/experience' }])} />
      <ExperienceView />
    </>
  );
}

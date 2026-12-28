import HomeView from '@/views/HomeView';
import ScopeTable from '@/components/services/ScopeTable';
import { blogService } from '@/lib/blogService';
import { JsonLd, faqSchema } from '@/components/seo/JsonLd';
import { pageMetadata, site } from '@/lib/site';

// Re-generate at most hourly so new blog posts appear without a redeploy.
export const revalidate = 3600;

export const metadata = {
  ...pageMetadata({
    title: site.title,
    description: site.description,
    path: '/',
    keywords: ['Hire Full Stack Developer', 'App Developer India', 'Custom Software Developer'],
  }),
  // The layout template would append "| Gagan Shukla" twice on the home page.
  title: { absolute: site.title },
};

const homeFaqs = [
  { q: 'What does Gagan Shukla build?', a: 'Mobile apps, logistics and driver apps, CRMs, HR and business software, websites and SaaS products. He is the main developer of TruckMitr, a logistics app with over 100,000 Google Play downloads, and built TMConnect, a CRM and calling app for its field and calling teams.' },
  { q: 'How much experience do you have?', a: 'More than four years of development experience in total, including company roles at Codelevate, Easyian and TruckMitr since October 2024. I have served 28+ clients and delivered 20+ projects.' },
  { q: 'How much will my project cost?', a: 'It depends on the user roles, the integrations and how much must work offline. Send a short brief and you get a written price with the build and the running costs listed separately. The cost guide shows what buyers have budgeted for similar apps.' },
  { q: 'Do you work with clients outside India?', a: 'Yes. I work with clients in India and abroad from Noida. Each country page shows the hours we would share, for example the whole morning with the UK and almost the full day with the UAE.' },
  { q: 'What happens after I send a message?', a: 'I read it myself and reply with questions. Once the scope is clear you get a written plan with milestones and a price. Work starts after you approve it.' },
];

export default async function HomePage() {
  const { data: latestBlogs } = await blogService.getBlogs({ limit: 3 });

  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />
      <HomeView latestBlogs={latestBlogs || []} faqs={homeFaqs} />
      <section className="max-w-[1200px] mx-auto px-gutter pb-16">
        <h2 className="font-headline-md text-2xl font-bold mb-4">Where most projects start</h2>
        <ScopeTable headers={['Project', 'A good first release', 'What adds to the price']} rows={[
          ['Logistics app', 'One trip, from booking to proof of delivery', 'Offline use, live tracking, links to other systems'],
          ['Website', 'Clear services and an enquiry form that works', 'Number of page designs, content editing'],
          ['SaaS or business software', 'One customer or staff workflow, done properly', 'User roles, billing, moving old data'],
        ]} />
      </section>
    </>
  );
}

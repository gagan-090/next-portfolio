import Icon from '@/components/ui/Icon';
import Link from 'next/link';
import { servicesData } from '@/data/services';
import { locationsData } from '@/data/locations';
import { JsonLd, breadcrumbSchema, faqSchema } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/site';
import { SectionLabel, ProcessSection, EngagementSection, RelatedProjects, FaqSection, HireCta } from '@/components/services/ServiceBlocks';

export const metadata = pageMetadata({
  title: 'App, Website, CRM & SaaS Development | Gagan Shukla',
  description:
    'App and software development services: logistics apps, Flutter and React Native, Next.js websites, CRM, ERP, HRMS, e-commerce, SaaS and AI chatbots.',
  path: '/services',
  keywords: ['Software Development Services', 'App Development Services India', 'CRM ERP Development', 'Hire Freelance Developer'],
});

const faqs = [
  { q: 'Which countries share working hours with you?', a: 'Most of the working day overlaps with the UAE, the morning with the UK and South Africa, the afternoon with Australia and the early morning with the US East Coast.' },
  { q: 'How do payments work?', a: 'By milestone. Each one is a build you can open and test before you pay for it. International clients usually pay by Wise, PayPal or bank transfer, and clients in India by UPI or bank transfer.' },
  { q: 'What if I need changes after launch?', a: 'Bugs in the agreed scope are covered for the support period written in the contract. New features are quoted separately or handled on a monthly arrangement.' },
  { q: 'Do I own the code and data?', a: 'Yes. The contract assigns the code to you on payment, and hosting, store and domain accounts should be in your company name from the start.' },
];

export default function ServicesPage() {
  return (
    <div className="w-full bg-white">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
      <JsonLd data={faqSchema(faqs)} />

      <section className="max-w-[1200px] mx-auto px-gutter pt-12 md:pt-20 pb-stack-lg border-b border-outline-variant">
        <span className="font-label-mono text-label-mono text-primary uppercase tracking-widest block mb-4">Services</span>
        <h1 className="font-display-lg-mobile md:font-display-lg text-[40px] sm:text-display-lg-mobile md:text-display-lg text-on-surface leading-none tracking-tighter mb-8 max-w-4xl">
          App, website and software development.
        </h1>
        <p className="font-subhead-italic text-subhead-italic italic text-on-surface-variant max-w-2xl">
          Ten things I build, most often for logistics companies, field teams and founders launching a first product.
        </p>
      </section>

      <section className="max-w-[1200px] mx-auto px-gutter py-section-padding border-b border-outline-variant">
        <SectionLabel>WHAT I BUILD</SectionLabel>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant border border-outline-variant">
          {servicesData.map((s) => (
            <li key={s.slug} className="bg-white">
              <Link href={`/services/${s.slug}`} className="group flex gap-6 h-full p-8 md:p-10 hover:bg-[#F5F8FF] transition-colors">
                <Icon name={s.icon} className="text-primary text-[36px] flex-shrink-0" />
                <div className="flex flex-col">
                  <h2 className="font-headline-md text-2xl font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">{s.name}</h2>
                  <p className="font-body-main text-on-surface-variant leading-relaxed mb-4">{s.headline}</p>
                  <p className="font-label-mono text-[11px] text-on-surface-variant uppercase tracking-wider mb-6">{s.techStack.slice(0, 5).join(' · ')}</p>
                  <span className="mt-auto font-label-mono text-[11px] uppercase tracking-widest text-on-surface">Explore {s.shortName} →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-[1200px] mx-auto px-gutter py-section-padding border-b border-outline-variant">
        <SectionLabel>WHERE YOU ARE</SectionLabel>
        <h2 className="font-headline-md text-[32px] md:text-headline-md text-on-surface mb-10">Shared hours with each country.</h2>
        <ul className="flex flex-wrap gap-3">
          {locationsData.map((l) => (
            <li key={l.slug}>
              <Link href={`/hire/${l.slug}`} className="inline-flex items-center gap-2 border border-outline-variant px-4 py-3 font-body-main text-[15px] hover:border-on-surface hover:text-primary transition-colors">
                <span aria-hidden="true">{l.flag}</span> {l.shortMarket || l.market}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ProcessSection />
      <EngagementSection />
      <RelatedProjects ids={['truckmitr', 'hrms-crm', 'hashkart']} />
      <FaqSection faqs={faqs} />
      <HireCta />
    </div>
  );
}

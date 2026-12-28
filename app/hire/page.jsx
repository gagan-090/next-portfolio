import Link from 'next/link';
import { domesticLocations, internationalLocations } from '@/data/locations';
import { JsonLd, breadcrumbSchema, faqSchema } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/site';
import { SectionLabel, ProcessSection, EngagementSection, FaqSection, HireCta } from '@/components/services/ServiceBlocks';

export const metadata = pageMetadata({
  title: 'Freelance App Developer for Hire in India | Gagan Shukla',
  description:
    'Freelance app and software developer based in Noida, India. See shared working hours, payment and project details for the USA, UK, UAE, Australia and more.',
  path: '/hire',
  keywords: ['Hire Freelance Developer', 'Hire Offshore Developer India', 'Freelance App Developer', 'Remote Full Stack Developer for Hire'],
});

const faqs = [
  { q: 'How do I hire you for a project?', a: 'Send a short brief by email, WhatsApp or the contact form: what you want built, who will use it and when you need it. I reply with questions, then a written scope, a price and a milestone plan.' },
  { q: 'What does it cost to hire a freelance app developer in India?', a: 'It depends on the number of user roles, the platforms, the integrations and how much must work offline. The cost guide on this site shows how a quote is put together and what buyers have publicly budgeted for similar logistics apps.' },
  { q: 'How do international payments work?', a: 'I invoice against milestones in the currency we agree, usually paid by Wise, PayPal or bank transfer. Clients in India can pay by UPI or bank transfer.' },
  { q: 'Will you sign an NDA?', a: 'Yes, before you share anything sensitive. The project contract also covers who owns the code, how it is handed over and what support is included after launch.' },
  { q: 'Do you work alone or with a team?', a: 'I am an independent developer, so the person you talk to is the person who writes the code. If a project needs several developers at once, I will tell you before you commit.' },
];

const LocationGrid = ({ items }) => (
  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-outline-variant border border-outline-variant">
    {items.map((l) => (
      <li key={l.slug} className="bg-white">
        <Link href={`/hire/${l.slug}`} className="group flex flex-col h-full p-8 hover:bg-[#F5F8FF] transition-colors">
          <span className="text-[32px] mb-4" aria-hidden="true">{l.flag}</span>
          <h3 className="font-headline-md text-xl font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">{l.shortMarket || l.market}</h3>
          <p className="font-body-main text-[14px] text-on-surface-variant mb-4">{l.overlap?.summary || 'Based here, in Noida'}</p>
          <span className="mt-auto font-label-mono text-[11px] uppercase tracking-widest text-on-surface">Learn more →</span>
        </Link>
      </li>
    ))}
  </ul>
);

export default function HirePage() {
  return (
    <div className="w-full bg-white">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Hire', path: '/hire' }])} />
      <JsonLd data={faqSchema(faqs)} />

      <section className="max-w-[1200px] mx-auto px-gutter pt-12 md:pt-20 pb-stack-lg border-b border-outline-variant">
        <span className="font-label-mono text-label-mono text-primary uppercase tracking-widest block mb-4">Hire me</span>
        <h1 className="font-display-lg-mobile md:font-display-lg text-[40px] sm:text-display-lg-mobile md:text-display-lg text-on-surface leading-none tracking-tighter mb-8 max-w-4xl">
          Hire a freelance app developer in India.
        </h1>
        <p className="font-subhead-italic text-subhead-italic italic text-on-surface-variant max-w-2xl">
          I build mobile apps, websites, logistics software, CRM and SaaS products for businesses in India and abroad. Choose your country to see the hours we share, how payment works and what to decide before we start.
        </p>
      </section>

      <section className="max-w-[1200px] mx-auto px-gutter py-section-padding border-b border-outline-variant">
        <SectionLabel>INTERNATIONAL CLIENTS</SectionLabel>
        <h2 className="font-headline-md text-[32px] md:text-headline-md text-on-surface mb-12">Remote, with shared working hours.</h2>
        <LocationGrid items={internationalLocations} />
      </section>

      <section className="max-w-[1200px] mx-auto px-gutter py-section-padding border-b border-outline-variant">
        <SectionLabel>CLIENTS IN INDIA</SectionLabel>
        <h2 className="font-headline-md text-[32px] md:text-headline-md text-on-surface mb-12">Based in Noida, working across India.</h2>
        <LocationGrid items={domesticLocations} />
      </section>

      <ProcessSection />
      <EngagementSection />
      <FaqSection faqs={faqs} />
      <HireCta />
    </div>
  );
}

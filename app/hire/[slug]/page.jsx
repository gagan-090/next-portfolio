import Icon from '@/components/ui/Icon';
import Link from 'next/link';
import ScopeTable from '@/components/services/ScopeTable';
import { notFound } from 'next/navigation';
import { locationsData, getLocation } from '@/data/locations';
import { servicesData } from '@/data/services';
import { guidesData } from '@/data/guides';
import { JsonLd, breadcrumbSchema, faqSchema } from '@/components/seo/JsonLd';
import { pageMetadata, absoluteUrl, site, SITE_URL } from '@/lib/site';
import { SectionLabel, ProcessSection, RelatedProjects, FaqSection, HireCta } from '@/components/services/ServiceBlocks';

export const dynamicParams = false;

export function generateStaticParams() {
  return locationsData.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};
  return pageMetadata({
    title: loc.metaTitle,
    description: loc.metaDescription,
    path: `/hire/${loc.slug}`,
    keywords: loc.keywords,
  });
}

const serviceSchemaFor = (loc) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': absoluteUrl(`/hire/${loc.slug}#service`),
  name: loc.h1,
  serviceType: 'App and software development',
  url: absoluteUrl(`/hire/${loc.slug}`),
  description: loc.metaDescription,
  provider: { '@id': `${SITE_URL}/#business` },
  areaServed: loc.areaServed,
});

export default async function HireLocationPage({ params }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();

  const services = loc.popularServices.map((s) => servicesData.find((x) => x.slug === s)).filter(Boolean);
  const others = locationsData.filter((l) => l.slug !== loc.slug);
  const label = loc.shortMarket || loc.market;
  const guides = loc.relatedGuides.map((g) => guidesData.find((x) => x.slug === g)).filter(Boolean);

  return (
    <div className="w-full bg-white">
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Hire', path: '/hire' },
        { name: label, path: `/hire/${loc.slug}` },
      ])} />
      <JsonLd data={serviceSchemaFor(loc)} />
      <JsonLd data={faqSchema(loc.faqs)} />

      {/* Hero */}
      <section className="max-w-[1200px] mx-auto px-gutter pt-12 md:pt-20 pb-stack-lg border-b border-outline-variant">
        <nav aria-label="Breadcrumb" className="font-label-mono text-[11px] uppercase tracking-widest text-on-surface-variant mb-8">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/hire" className="hover:text-primary">Hire me</Link>
          <span className="mx-2">/</span>
          <span className="text-on-surface">{label}</span>
        </nav>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-8">
            <span className="font-label-mono text-label-mono text-primary uppercase tracking-widest block mb-6">
              <span aria-hidden="true">{loc.flag}</span> {label}
            </span>
            <h1 className="font-display-lg-mobile md:font-display-lg text-[36px] sm:text-[48px] md:text-[64px] text-on-surface leading-[1.05] tracking-tighter mb-6">
              {loc.h1}
            </h1>
            <p className="font-body-main text-[18px] text-on-surface-variant max-w-2xl leading-relaxed">{loc.intro}</p>
          </div>
          <div className="md:col-span-4 flex flex-col gap-4">
            <Link href="/contact" className="text-center bg-[#0A0A0A] text-white px-8 py-4 font-label-mono text-label-mono uppercase tracking-widest hover:bg-primary transition-colors">
              Get a quote
            </Link>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="text-center border border-[#0A0A0A] px-8 py-4 font-label-mono text-label-mono uppercase tracking-widest hover:bg-[#F5F8FF] transition-colors">
              WhatsApp Me
            </a>
          </div>
        </div>
      </section>

      {/* Shared working hours */}
      {loc.overlap && (
        <section className="max-w-[1200px] mx-auto px-gutter py-12 border-b border-outline-variant">
          <SectionLabel>WORKING HOURS</SectionLabel>
          <h2 className="font-headline-md text-2xl md:text-3xl font-bold text-on-surface">{loc.overlap.summary}</h2>
          <ScopeTable headers={loc.overlap.headers} rows={loc.overlap.rows} />
          <p className="font-body-main text-on-surface-variant max-w-3xl leading-relaxed">{loc.overlap.note}</p>
        </section>
      )}

      {/* What is specific to this market */}
      <section className="max-w-[1200px] mx-auto px-gutter py-section-padding border-b border-outline-variant">
        <div className="grid md:grid-cols-2 gap-12">
          {loc.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-headline-md text-2xl font-bold text-on-surface mb-4">{section.heading}</h2>
              <p className="font-body-main text-on-surface-variant leading-relaxed mb-4">{section.text}</p>
              {section.items && <ul className="list-disc pl-5 font-body-main text-on-surface-variant space-y-2">{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="max-w-[1200px] mx-auto px-gutter py-section-padding border-b border-outline-variant">
        <SectionLabel>POPULAR SERVICES</SectionLabel>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant border border-outline-variant">
          {services.map((s) => (
            <li key={s.slug} className="bg-white">
              <Link href={`/services/${s.slug}`} className="group flex gap-5 p-8 h-full hover:bg-[#F5F8FF] transition-colors">
                <Icon name={s.icon} className="text-primary text-[32px] flex-shrink-0" />
                <div>
                  <h3 className="font-headline-md text-xl font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">{s.name}</h3>
                  <p className="font-body-main text-[14px] text-on-surface-variant leading-relaxed">{s.headline}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <RelatedProjects ids={loc.relatedProjects} />

      {guides.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-gutter py-12 border-b border-outline-variant">
          <h2 className="font-headline-md text-2xl font-bold mb-6">Read before you hire</h2>
          <ul className="space-y-3">
            {guides.map((g) => <li key={g.slug}><Link className="text-primary underline underline-offset-4" href={`/guides/${g.slug}`}>{g.title}</Link></li>)}
          </ul>
        </section>
      )}
      <ProcessSection />
      <FaqSection faqs={loc.faqs} heading={`Questions from ${label}`} />

      <section className="max-w-[1200px] mx-auto px-gutter py-section-padding border-b border-outline-variant">
        <SectionLabel>OTHER COUNTRIES I WORK WITH</SectionLabel>
        <ul className="flex flex-wrap gap-3">
          {others.map((l) => (
            <li key={l.slug}>
              <Link href={`/hire/${l.slug}`} className="inline-flex items-center gap-2 border border-outline-variant px-4 py-3 font-body-main text-[15px] hover:border-on-surface hover:text-primary transition-colors">
                <span aria-hidden="true">{l.flag}</span> {l.shortMarket || l.market}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <HireCta title="Tell me what you want to build." />
    </div>
  );
}

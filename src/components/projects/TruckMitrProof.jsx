import Link from 'next/link';
import { truckmitrPlay as play } from '@/lib/site';

// Public numbers a buyer can check on Google Play. Says plainly what Gagan's role is.
export default function TruckMitrProof({ caseStudyLink = true }) {
  return (
    <section aria-labelledby="truckmitr-proof" className="max-w-[1200px] mx-auto px-gutter py-16 border-b border-outline-variant">
      <div className="grid md:grid-cols-12 gap-10 items-end">
        <div className="md:col-span-6">
          <h2 id="truckmitr-proof" className="font-headline-md text-3xl md:text-4xl font-bold text-on-surface mb-4">TruckMitr on Google Play</h2>
          <p className="font-body-main text-on-surface-variant leading-relaxed">An app for Indian truck drivers and transporters, published by TruckMitr Corporate Services. I am its main developer.</p>
          <div className="flex flex-wrap gap-5 mt-6">
            <a href={play.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">See it on Google Play ↗</a>
            {caseStudyLink && <Link href="/projects/truckmitr" className="text-primary underline underline-offset-4">Read the case study →</Link>}
          </div>
        </div>
        <dl className="md:col-span-6 grid grid-cols-3 gap-6">
          {[['Downloads', play.downloads], ['Rating', `${play.rating} / 5`], ['Reviews', play.reviews]].map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse border-t-2 border-on-surface pt-4">
              <dt className="font-body-main text-sm text-on-surface-variant mt-1">{label}</dt>
              <dd className="font-headline-md text-2xl md:text-3xl font-bold text-on-surface">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="font-body-main text-xs text-on-surface-variant mt-6">Figures from the public Google Play listing, {play.checked}.</p>
    </section>
  );
}

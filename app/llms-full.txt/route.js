import { site, SITE_URL, truckmitrPlay } from '@/lib/site';
import { servicesData } from '@/data/services';
import { projectsData } from '@/data/projects';
import { deliveredProjects } from '@/data/deliveredProjects';
import { locationsData } from '@/data/locations';
import { guidesData } from '@/data/guides';
import { blogRevisions } from '@/data/blogRevisions';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    `# ${site.name} — ${site.jobTitle}`,
    '', site.description, '',
    `Based in ${site.locality}, ${site.region}, India. Works remotely with clients in India and abroad.`,
    `Experience: ${site.developmentExperience} of development in total; company roles at Codelevate, Easyian and TruckMitr since October 2024.`,
    `${site.clientsServed} clients served, ${site.projectsDelivered} projects delivered.`,
    `Best-known work: main developer of TruckMitr, a logistics app with ${truckmitrPlay.downloads} downloads and a ${truckmitrPlay.rating} rating on Google Play (${truckmitrPlay.checked}); builder of TMConnect, a Flutter CRM and calling app for telecallers and field agents.`,
    `Website: ${SITE_URL}`, `Contact: ${SITE_URL}/contact`,
    `Email: ${site.email}`, `WhatsApp: ${site.phoneDisplay} (${site.whatsapp})`,
    '', '## Services',
    ...servicesData.flatMap((service) => [
      '', `### ${service.name}`, `${SITE_URL}/services/${service.slug}`, service.intro,
      'Typically includes:',
      ...service.deliverables.map((d) => `- ${d.title}: ${d.desc}`),
      ...service.faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`]),
    ]),
    '', '## Websites and business software',
    ...deliveredProjects.flatMap((p) => ['', `### ${p.title}`, p.description, `${SITE_URL}/projects/${p.id}`, ...(p.url ? [`Public website: ${p.url}`] : [])]),
    '', '## App projects',
    ...projectsData.map((p) => `- ${p.title}: ${p.ai_summary || p.description} (${SITE_URL}/projects/${p.id})`),
    '', '## Countries',
    ...locationsData.map((l) => `- ${l.shortMarket}: ${SITE_URL}/hire/${l.slug}`),
    '', '## Buying guides',
    ...guidesData.map((g) => `- ${g.title}: ${SITE_URL}/guides/${g.slug}`),
    '', '## Technical articles',
    ...Object.entries(blogRevisions).map(([slug, b]) => `- ${b.title}: ${b.excerpt} (${SITE_URL}/blog/${slug})`),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}

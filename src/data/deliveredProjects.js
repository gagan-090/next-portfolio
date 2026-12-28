// Owner-confirmed work. Do not add client metrics, stacks or features without evidence.
export const deliveredProjects = [
  {
    id: 'vrc-mobility', title: 'VRC Mobility', category: 'Website development',
    description: 'A logistics website I built at vrcmobility.in. It brought in more than 350 leads in 15 days, with around 25,000 pages created and indexed.',
    results: [{ value: '350+', label: 'Leads in 15 days' }, { value: '≈25,000', label: 'Pages created and indexed' }],
    resultNote: 'Figures are my own count for this project.',
    url: 'https://vrcmobility.in', service: 'web-development',
    enquiry: 'I would like to discuss a business website project like VRC Mobility.',
  },
  {
    id: 'bid-management-system', title: 'Bid Management System', category: 'Business software',
    description: 'A bid management system I built to keep tenders, documents, approvals and deadlines in one place.',
    service: 'bid-management-software',
    enquiry: 'I would like to discuss custom bid or tender management software.',
  },
];
export const getDeliveredProject = (id) => deliveredProjects.find((project) => project.id === id);

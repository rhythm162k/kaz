import type { CompanyPageId } from './company-content';

export const companyRoutes = [
  { id: 'company', label: 'Company', path: 'company/' },
  { id: 'about-us', label: 'About', path: 'company/about-us/' },
  { id: 'why-us', label: 'Why Us?', path: 'company/why-us/' },
  { id: 'awards', label: 'Awards', path: 'company/awards/' },
  { id: 'career', label: 'Career', path: 'company/career/' },
  { id: 'people-culture', label: 'People & Culture', path: 'company/people-culture/' },
] as const satisfies readonly { id: CompanyPageId; label: string; path: string }[];

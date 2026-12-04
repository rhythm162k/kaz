export const solutionDirectory = [
  { path: '/solutions/furniture-ecommerce-software', label: 'Furniture eCommerce Software' },
  { path: '/solutions/mis-platforms', label: 'MIS Platforms' },
  { path: '/solutions/field-sales-force-solution', label: 'Field Sales Force Solution' },
  { path: '/solutions/omnisight-marketing-analytics', label: 'Omnisight Marketing Analytics' },
  { path: '/solutions/drone-based-solution', label: 'Drone-based Solution' },
  { path: '/lms-development-company', label: 'LMS Software' },
  { path: '/solutions/ai-call-center', label: 'AI Voice Call Center' },
];

const cmsPages = [
  { path: '/solutions/omnisight-marketing-analytics/custom-cms', label: 'Custom CMS' },
  { path: '/solutions/omnisight-marketing-analytics/wordpress', label: 'WordPress' },
];

export const allSolutions = [...solutionDirectory, ...cmsPages];
export const solutionPaths = ['/solutions', ...allSolutions.map(({ path }) => path)];
const localPaths = new Set(solutionPaths);

export function localSolutionHref(href: string, siteRoot: string): string | undefined {
  if (!href.startsWith('/') && !href.startsWith('https://www.kaz.com.bd/')) return;
  const url = new URL(href, 'https://www.kaz.com.bd');
  const path = url.pathname.replace(/\/$/, '');
  if (url.origin === 'https://www.kaz.com.bd' && localPaths.has(path)) {
    return siteRoot + path.slice(1) + '/' + url.search + url.hash;
  }
}

export const technologyDirectory = [
  { path: '/technologies/ai-development', label: 'AI Development' },
  { path: '/technologies/dot-net-development', label: '.NET Development' },
  { path: '/technologies/java-development', label: 'Java Development' },
  { path: '/technologies/php-development', label: 'PHP Development' },
  { path: '/technologies/node-js-development', label: 'Node.js Development' },
  { path: '/technologies/python', label: 'Python' },
  { path: '/technologies/flutter-development', label: 'Flutter Development' },
  { path: '/technologies/frontend-development', label: 'Frontend Development' },
  { path: '/technologies/sql-server-development', label: 'SQL Server Development' },
  { path: '/technologies/my-sql-development', label: 'MySQL Development' },
  { path: '/technologies/aws-development', label: 'AWS Development' },
  { path: '/technologies/azure-development', label: 'Azure Development' },
  { path: '/technologies/ios-development', label: 'iOS Development' },
  { path: '/technologies/android-development', label: 'Android Development' },
  { path: '/technologies/vr-development', label: 'VR Development' },
  { path: '/technologies/ecommerce', label: 'eCommerce Development' },
];

export const allTechnologies = [
  ...technologyDirectory,
  { path: '/technologies/php-development/laravel', label: 'Laravel Development' },
  { path: '/technologies/frontend-development/react', label: 'React Development' },
  { path: '/technologies/frontend-development/angular', label: 'Angular Development' },
  { path: '/technologies/ios-wearable-device-development', label: 'iOS Wearable Device Development' },
  { path: '/technologies/ecommerce/magneto', label: 'Magento Development' },
  { path: '/technologies/ecommerce/woocommerce', label: 'WooCommerce Development' },
];

export const technologyOverviewAlias = '/technologies/omnisight-marketing-analytics';
export const technologyPaths = ['/technologies', ...allTechnologies.map(({ path }) => path), technologyOverviewAlias];
const localPaths = new Set(technologyPaths);

export function localTechnologyHref(href: string, siteRoot: string): string | undefined {
  if (!href.startsWith('/') && !href.startsWith('https://www.kaz.com.bd/')) return;
  const url = new URL(href, 'https://www.kaz.com.bd');
  const path = url.pathname.replace(/\/$/, '');
  if (url.origin === 'https://www.kaz.com.bd' && localPaths.has(path)) {
    return siteRoot + path.slice(1) + '/' + url.search + url.hash;
  }
}

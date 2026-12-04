export const industryPaths = [
  '/industries',
  '/industries/e-commerce',
  '/industries/edtech',
  '/industries/enterprise',
  '/industries/fintech',
  '/industries/gaming',
  '/industries/government',
  '/industries/healthcare',
  '/industries/manufacturing',
  '/industries/ngo',
  '/industries/publishing',
  '/industries/start-up',
  '/industries/tax-trade',
  '/industries/telecom',
] as const;

const localPaths: ReadonlySet<string> = new Set(industryPaths);

export function localIndustryHref(href: string, siteRoot: string): string | undefined {
  if (!href.startsWith('/') && !href.startsWith('https://www.kaz.com.bd/')) return;
  const url = new URL(href, 'https://www.kaz.com.bd');
  const path = url.pathname.replace(/\/$/, '');
  if (url.origin === 'https://www.kaz.com.bd' && localPaths.has(path)) {
    return siteRoot + path.slice(1) + '/' + url.search + url.hash;
  }
}

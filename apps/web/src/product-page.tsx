import { EstimateForm } from './EstimateForm';
import { CustomerVoice } from './CustomerVoice';
import { Methodologies } from './Methodologies';
import { asset } from './assets';
import { SiteLayout } from './SiteLayout';
import { localIndustryHref } from './industry-routes';
import { localSolutionHref } from './solution-routes';
import { localTechnologyHref } from './technology-routes';
import { engineeringPages, services } from './service-routes';
import './services.css';
import './solutions.css';

type Link = { label: string; href: string };
type Picture = { src: string; alt: string; role: 'photo' | 'logo' | 'logo-light' | 'logo-strip' | 'compact-logo-strip' | 'icon' | 'diagram' | 'screenshot' | 'background' };
type Copy = { text: string; bullet?: boolean; links?: Link[]; emphasis?: string[] };
type Group = { title: string; rows: Copy[]; image?: Picture; compactList?: boolean };
type Editorial = {
  kind: 'editorial' | 'directory';
  title: string;
  rows: Copy[];
  images?: Picture[];
  items?: Group[];
  links?: Link[];
  layout?: 'catalog';
  highlights?: { value: string; label: string; credit?: string }[];
};
type Section =
  | Editorial
  | { kind: 'methodologies' }
  | { kind: 'faq'; title: string; items: Group[] }
  | { kind: 'metric'; value: string; rows: Copy[]; images: Picture[] }
  | { kind: 'testimonial'; title: string; quote: string; name: string; credit: string; images: Picture[] }
  | { kind: 'projects'; title: string; items: (Group & { href: string; category: string; value: string })[] }
  | { kind: 'action'; title: string; link: Link }
  | { kind: 'demo'; title: string }
  | { kind: 'clients' };

export type ProductContent = { title: string; intro: string; hero: Picture; sections: Section[] };
type DirectoryItem = { path: string; label: string; image?: Picture };

const route = document.body.dataset.solutionRoute ?? document.body.dataset.technologyRoute ?? '/';
const siteRoot = '../'.repeat(route.split('/').length - 1);

const media = import.meta.glob<string>(
  ['../homepage/assets/solutions/*.webp', '../homepage/assets/technologies/*.webp', '../homepage/assets/industries/healthcare-7-0.webp'],
  { eager: true, import: 'default', query: '?url' },
);
const localPaths = new Set([
  '/', '/contact', '/services', '/our-work', '/portfolio',
  ...[...services, ...engineeringPages].map(({ path }) => '/services/' + path),
]);

function localHref(href: string) {
  const migrated = localSolutionHref(href, siteRoot) ?? localTechnologyHref(href, siteRoot) ?? localIndustryHref(href, siteRoot);
  if (migrated) return migrated;
  const url = new URL(href, 'https://www.kaz.com.bd');
  const path = url.pathname.replace(/\/$/, '') || '/';
  if (url.origin === 'https://www.kaz.com.bd' && (localPaths.has(path) || /^\/(?:our-work|portfolio)\//.test(path))) {
    return siteRoot + (path === '/' ? '' : path.slice(1) + '/') + url.search + url.hash;
  }
  return url.href;
}

function Arrow() {
  return <span className="link-arrow" aria-hidden="true">↗</span>;
}

function ActionLink({ link, filled = false }: { link: Link; filled?: boolean }) {
  return <a className={filled ? 'button' : 'inline-link'} href={localHref(link.href)}>{link.label} <Arrow /></a>;
}

function Photo({ image, priority = false }: { image: Picture; priority?: boolean }) {
  return <img src={media[`../homepage/assets/${image.src}`]} alt={image.alt}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />;
}

function proseLine({ text, links = [], emphasis = [] }: Copy) {
  let rest = text;
  const parts = [];
  const annotations = [
    ...links.map(link => ({ label: link.label, content: <a className="copy-link" href={localHref(link.href)} key={link.href}>{link.label}</a> })),
    ...emphasis.map(label => ({ label, content: <strong className="service-emphasis" key={label}>{label}</strong> })),
  ].sort((a, b) => text.indexOf(a.label) - text.indexOf(b.label));
  for (const { label, content } of annotations) {
    const start = rest.indexOf(label);
    if (start < 0) continue;
    parts.push(rest.slice(0, start), content);
    rest = rest.slice(start + label.length);
  }
  return [...parts, rest];
}

function Prose({ rows, disclosure }: { rows: Copy[]; disclosure?: string }) {
  if (!rows.length) return null;
  const blocks = rows.reduce<Copy[][]>((groups, row) => {
    if (row.bullet && groups.at(-1)?.[0].bullet) groups.at(-1)!.push(row);
    else groups.push([row]);
    return groups;
  }, []);
  return <div className="service-prose" id={disclosure} data-mobile-limit={disclosure && blocks.length > 3 ? 2 : undefined} data-more-label="Read more">
    {blocks.map((group, index) => group[0].bullet
      ? <ul key={index}>{group.map((row, i) => <li key={i}>{proseLine(row)}</li>)}</ul>
      : <p key={index}>{proseLine(group[0])}</p>)}
  </div>;
}

function Gallery({ images }: { images: Picture[] }) {
  return images.length > 0 && <div className="solution-gallery" data-multiple={images.length > 1 || undefined}>
    {images.map((image) => (
      <figure data-role={image.role} key={image.src}>
        <Photo image={image} />
        {image.role === 'diagram' && <figcaption><a className="inline-link" href={media[`../homepage/assets/${image.src}`]}>View full-size diagram <Arrow /></a></figcaption>}
      </figure>
    ))}
  </div>;
}

function Directory({ items }: { items: DirectoryItem[] }) {
  const illustrated = items.some(item => item.image);
  const id = illustrated ? 'solution-directory' : 'technology-directory';
  return <ul className={illustrated ? 'solution-grid solution-directory' : 'tech-grid'} id={id}
    data-mobile-limit={illustrated ? 3 : 6} data-more-label={illustrated ? 'See more solutions' : 'See more technologies'}>
    {items.map(({ path, label, image }) => <li key={path}>
      <a href={localHref(path)}>
        {image ? <><Photo image={image} /><span>{label} <Arrow /></span></> : label}
      </a>
    </li>)}
  </ul>;
}

function EditorialSection({ block, id, directory }: { block: Editorial; id: string; directory: DirectoryItem[] }) {
  const { title, rows, items = [], images = [], links = [], highlights = [] } = block;
  const inline = new Set([...rows, ...items.flatMap(item => item.rows)].flatMap(row => row.links?.map(link => link.href) ?? []));
  const actions = links.filter(link => !inline.has(link.href));
  const linkColumns = Boolean(title && rows.length && actions.length >= 4);
  const backdrop = images.some(image => image.role === 'background');
  const split = title && (images.length === 1 && (images[0].role === 'photo' || backdrop) || rows.length === 1 && items.length >= 3);
  const actionList = actions.length > 0 && <ul className={linkColumns ? 'service-links service-link-list' : 'service-links'}
    id={id + '-links'} data-mobile-limit={actions.length > 6 ? 6 : undefined} data-more-label="See more links">
    {actions.map((link) => <li key={link.href + link.label}><ActionLink link={link} filled={link.label === 'Start free trial'} /></li>)}
  </ul>;
  return <section className="section service-section solution-editorial" id={id} data-backdrop={backdrop || undefined} data-catalog={block.layout === 'catalog' || undefined}>
    {(title || rows.length > 0 || actions.length > 0) && (
      linkColumns ? <div className="service-link-columns">
        <div className="service-copy solution-copy"><h2>{title}</h2><Prose rows={rows} disclosure={id + '-copy'} /></div>
        <div>{actionList}</div>
      </div> : <div className={split ? 'solution-heading-pair' : 'service-copy solution-copy'}>
        {title && <h2>{title}</h2>}
        <div><Prose rows={rows} disclosure={id + '-copy'} />{actionList}</div>
      </div>
    )}
    <Gallery images={images} />
    {block.kind === 'directory' && <Directory items={directory} />}
    {items.length > 0 && <div className="solution-grid solution-features" id={id + '-features'} data-mobile-limit={items.length > 2 ? 2 : undefined} data-more-label="See more">
      {items.map((item) => <article className="solution-feature" key={item.title} data-reveal="rise" data-compact-list={item.compactList}>
        {item.image && <figure data-role={item.image.role}><Photo image={item.image} /></figure>}
        <h3>{item.title}</h3><Prose rows={item.rows} />
      </article>)}
    </div>}
    {highlights.length > 0 && <dl className="metrics solution-stats">
      {highlights.map(({ value, label, credit }) => <div className="metric" key={label}>
        <dt>{label}</dt><dd className="metric-value"><span className="count" data-count={value}>{value}</span></dd>
        {credit && <dd className="metric-note">{credit}</dd>}
      </div>)}
    </dl>}
  </section>;
}

const clients = [
  [18, 'Aarong'], [17, 'Berger'], [0, 'BlueCielo'], [5, 'British Red Cross'],
  [10, 'CARE'], [21, 'CCDB'], [23, 'HATIL'], [13, 'GIZ'], [11, 'Global Blue'],
  [22, 'JTI'], [9, 'Novo Nordisk'], [8, 'Oxfam'], [6, 'Qatar Financial Centre'],
  [19, 'Robi'], [15, 'RegAnalytics'], [20, 'Swisscontact'], [2, 'The World Bank'],
  [3, 'Thomson Reuters'], [1, 'UNICEF'], [4, 'World Vision'],
] as const;

function renderSection(block: Section, id: string, directory: DirectoryItem[]) {
  switch (block.kind) {
    case 'methodologies':
      return <Methodologies key={id} id={id} className="section service-section" />;
    case 'editorial':
    case 'directory':
      return <EditorialSection key={id} block={block} id={id} directory={directory} />;
    case 'faq':
      return <section className="section service-section solution-faq" key={id}>
        <div className="service-copy solution-copy">
          <h2>{block.title}</h2>
          <div className="solution-questions" id={id} data-mobile-limit="3" data-more-label="See all questions">
            {block.items.map(({ title, rows }) => <details key={title}>
              <summary>{title}</summary>
              <Prose rows={rows} />
            </details>)}
          </div>
        </div>
      </section>;
    case 'metric':
      return <section className="section service-section" key={id}>
        <div className="solution-metric">
          <div>
            <strong className="solution-number count" data-count={block.value}>{block.value}</strong>
            <Prose rows={block.rows} />
          </div>
          <Gallery images={block.images} />
        </div>
      </section>;
    case 'testimonial':
      return <section className="section service-section" key={id}>
        <CustomerVoice {...block} portrait={<Photo image={block.images[0]} />} />
      </section>;
    case 'projects':
      return <section className="section service-section" key={id}>
        <div className="service-copy solution-copy"><h2>{block.title}</h2></div>
        <div className="solution-projects" id={id} data-mobile-limit="1" data-more-label="See more projects">
          {block.items.map(({ title, href, image, category, rows, value }) => (
            <article className="solution-project related-project" key={title}>
              {image && <figure className="related-project-media"><Photo image={image} /></figure>}
              <div className="related-project-copy">
                {value && <strong className="service-result-value count" data-count={value}>{value}</strong>}
                {category && <p className="kicker">{category}</p>}
                <h3><a href={localHref(href)}>{title} <Arrow /></a></h3>
                <Prose rows={rows} />
              </div>
            </article>
          ))}
        </div>
      </section>;
    case 'action':
      return <div className="action-panel service-action" key={id}>
        {block.title && <p>{block.title}</p>}
        <ActionLink link={block.link} filled={/^(Book a demo|Get a free estimate|Try DTCLMS)$/i.test(block.link.label)} />
      </div>;
    case 'clients':
      return <section className="client-section" aria-label="Kaz Software clients" key={id}>
        <ul className="client-logos" id={id} role="list" data-mobile-limit="6" data-more-label="See more clients">
          {clients.map(([image, name]) => <li key={name}>
            {image ? <img src={asset(`original/clients-${String(image).padStart(2, '0')}.webp`)} alt={name} loading="lazy" /> : name}
          </li>)}
        </ul>
      </section>;
    case 'demo':
      return <section className="section service-section" key={id} id="book-a-demo">
        <div className="service-copy solution-copy solution-demo">
          <h2>{block.title}</h2>
          <div>
            <EstimateForm idPrefix="mis-demo" demo />
            {!import.meta.env.VITE_API_BASE_URL?.trim() && <p>Submit opens a draft in your email app.</p>}
          </div>
        </div>
      </section>;
  }
}

export function ProductPage({ page, directory, family }: {
  page: ProductContent; directory: DirectoryItem[]; family: 'Solutions' | 'Technologies';
}) {
  const familyPath = '/' + family.toLowerCase();
  const overview = page.title === family;
  const prefix = family === 'Solutions' ? 'solution' : 'technology';
  return (
    <SiteLayout siteRoot={siteRoot}>
      <div className={`wrap services-page solutions-page ${prefix}-family`}>
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href={siteRoot}>Home</a></li>
            {!overview && <li><a href={localHref(familyPath)}>{family}</a></li>}
            <li aria-current="page">{page.title}</li>
          </ol>
        </nav>
        <header className="page-photo-hero">
          <div className="page-photo-hero-copy">
            <h1>{page.title}</h1>
            {page.intro && <p className="lead">{page.intro}</p>}
            <div className="page-photo-hero-actions">
              <a className="button" href="#contact" data-estimate-trigger>Get a FREE estimate <Arrow /></a>
              {overview && <a className="inline-link" href={`#${prefix}-section-1`}>Explore {family.toLowerCase()} <span aria-hidden="true">↓</span></a>}
            </div>
          </div>
          <figure className="page-photo-hero-media" aria-hidden="true"><Photo image={page.hero} priority /></figure>
        </header>
        {page.sections.map((section, index) => renderSection(section, `${prefix}-section-${index + 1}`, directory))}
      </div>
    </SiteLayout>
  );
}

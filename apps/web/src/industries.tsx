import type { ReactNode } from 'react';
import { SiteLayout } from './SiteLayout';
import { mountPage } from './mount-page';
import { localIndustryHref } from './industry-routes';
import { localSolutionHref } from './solution-routes';
import { localTechnologyHref } from './technology-routes';
import source from './industry-content.json';
import overviewVideo from '../homepage/assets/industries/industries-hero.mp4?url';
import './industries.css';

type Image = { src: string; alt: string };
type Link = { label: string; href: string };
type Row = { kind: 'text' | 'item' | 'heading'; text: string; emphasis?: string };
type CopySection = { title: string; rows: Row[]; tagline?: string };
type Metric = { value: string; label: string; credit?: string };
type DirectoryEntry = { kind: 'directory'; title: string; href: string; copy: string; items: string[]; image?: Image };
type ProjectCard = { title: string; href: string; copy: string; image: Image; category?: string; value?: string; label?: string };

type Section =
  | DirectoryEntry
  | { kind: 'action'; title: string; link: Link }
  | { kind: 'projects'; title: string; related: boolean; items: ProjectCard[] }
  | { kind: 'highlight'; value: string; copy: string; image: Image }
  | ({ kind: 'metrics'; items: Metric[] } & CopySection)
  | ({ kind: 'facts'; facts: Row[] } & CopySection)
  | ({ kind: 'features'; items: { title: string; copy: string; image: Image }[] } & CopySection)
  | ({ kind: 'groups'; items: CopySection[]; layout?: 'comparison' | 'lineup' } & CopySection)
  | ({ kind: 'testimonial'; label: string; quote: string; name: string; credit: string; image: Image } & CopySection)
  | ({ kind: 'editorial'; photos: Image[]; diagrams: Image[]; logos: Image[]; links: Link[]; topics?: string[] } & CopySection);

type Industry = { title: string; hero: Image; sections: Section[] };
const pages = source as Record<string, Industry>;
const route = document.body.dataset.industryRoute!;
const page = pages[route];
const overview = route === '/industries';
const siteRoot = overview ? '../' : '../../';
const images = import.meta.glob<string>('../homepage/assets/industries/*.webp', { eager: true, import: 'default', query: '?url' });

function localHref(href: string) {
  const migrated = localIndustryHref(href, siteRoot) ?? localSolutionHref(href, siteRoot) ?? localTechnologyHref(href, siteRoot);
  if (migrated) return migrated;
  const url = new URL(href);
  if (url.origin !== 'https://www.kaz.com.bd') return href;
  const path = url.pathname.replace(/\/$/, '');
  if (path === '' || path === '/contact' || /^\/(our-work|portfolio)(\/|$)/.test(path)) {
    return siteRoot + (path ? path.slice(1) + '/' : '') + url.search + url.hash;
  }
  return href;
}

function Photo({ image, hero = false }: { image: Image; hero?: boolean }) {
  return <img src={images[`../homepage/assets/${image.src}`]} alt={image.alt}
    loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined} decoding="async" />;
}

function Arrow() {
  return <span className="link-arrow" aria-hidden="true">↗</span>;
}

function IndustryLink({ link, primary = false }: { link: Link; primary?: boolean }) {
  return <a className={primary ? 'button' : 'inline-link'} href={localHref(link.href)}>{link.label} <Arrow /></a>;
}

function RowText({ text, emphasis }: Row) {
  const start = emphasis ? text.indexOf(emphasis) : -1;
  if (!emphasis || start < 0) return text;
  return <>{text.slice(0, start)}<strong className="industry-emphasis">{emphasis}</strong>{text.slice(start + emphasis.length)}</>;
}

function Tagline({ text }: { text: string }) {
  return <p className="industry-tagline" data-reveal="industry-rule">{text}</p>;
}

function Copy({ rows, id, nested = false }: { rows: Row[]; id?: string; nested?: boolean }) {
  const content: ReactNode[] = [];
  let items: Row[] = [];
  function flushItems() {
    if (!items.length) return;
    content.push(<ul key={content.length}>{items.map((item, index) => <li key={index}><RowText {...item} /></li>)}</ul>);
    items = [];
  }
  for (const row of rows) {
    if (row.kind === 'item') {
      items.push(row);
      continue;
    }
    flushItems();
    const key = content.length;
    if (row.kind === 'heading') {
      content.push(nested ? <h4 key={key}>{row.text}</h4> : <h3 key={key}>{row.text}</h3>);
    } else content.push(<p key={key}><RowText {...row} /></p>);
  }
  flushItems();
  if (!content.length) return null;
  return <div className="industry-prose" id={id} data-mobile-limit={id && content.length > 4 ? 3 : undefined} data-more-label="Read more">{content}</div>;
}

function SectionCopy({ title, rows, tagline, id, split = false }: CopySection & { id?: string; split?: boolean }) {
  return <div className={split && rows.length ? 'industry-copy industry-copy-split' : 'industry-copy'}>
    {(title || tagline) && <div className="industry-copy-heading">
      {title && <h2>{title}</h2>}
      {tagline && <Tagline text={tagline} />}
    </div>}
    <Copy rows={rows} id={id} />
  </div>;
}

function MetricValue({ value }: { value: string }) {
  const count = /^\$?\d[\d,]*(?:[KMBTkmbt+%]+)?$/.test(value);
  return <span className="count" data-count={count ? value : undefined}>{value}</span>;
}

function IndustryProject({ item, related }: { item: ProjectCard; related?: boolean }) {
  return <article className={related ? 'industry-project related-project' : 'industry-project'} data-reveal={related ? undefined : 'rise'}>
    <figure className={related ? 'related-project-media' : undefined}><Photo image={item.image} /></figure>
    <div className={related ? 'industry-project-copy related-project-copy' : 'industry-project-copy'}>
      {item.category && <p className="kicker">{item.category}</p>}
      {item.value && <p className="industry-project-result"><strong>{item.value}</strong>{item.label}</p>}
      <h3><a href={localHref(item.href)}>{item.title} <Arrow /></a></h3>
      <p>{item.copy}</p>
    </div>
  </article>;
}

function Panel({ block, id }: { block: Exclude<Section, DirectoryEntry>; id: string }) {
  switch (block.kind) {
    case 'action':
      return <div className="action-panel industry-action"><p>{block.title}</p><IndustryLink link={block.link} /></div>;
    case 'facts':
      return <section className="industry-section">
        <SectionCopy {...block} split />
        <ul className="industry-facts" id={id} data-mobile-limit="3" data-more-label="See more">
          {block.facts.map((row) => <li key={row.text}><RowText {...row} /></li>)}
        </ul>
      </section>;
    case 'metrics':
      return <section className="industry-section">
        <SectionCopy {...block} id={id} />
        <dl className="metrics industry-metrics">
          {block.items.map(({ value, label, credit }) => (
            <div className="metric" key={label}>
              <dt>{label}</dt><dd className="metric-value"><MetricValue value={value} /></dd>
              {credit && <dd className="metric-note">{credit}</dd>}
            </div>
          ))}
        </dl>
      </section>;
    case 'highlight':
      return <figure className="industry-highlight">
        <Photo image={block.image} />
        <figcaption><p className="metric-value"><MetricValue value={block.value} /></p><p>{block.copy}</p></figcaption>
      </figure>;
    case 'features':
      return <section className="industry-section">
        <SectionCopy {...block} />
        <div className="industry-feature-grid" id={id} data-mobile-limit="2" data-more-label="See more solutions">
          {block.items.map((item) => <article key={item.title} data-reveal="rise">
            <Photo image={item.image} /><div><h3>{item.title}</h3><p>{item.copy}</p></div>
          </article>)}
        </div>
      </section>;
    case 'groups':
      return <section className="industry-section">
        <SectionCopy {...block} split={Boolean(block.layout)} />
        <div className="industry-group-grid" data-layout={block.layout} id={id}
          data-mobile-limit={block.items.length > 3 ? 2 : undefined} data-more-label="See more">
          {block.items.map(({ title, rows }) => (
          <article key={title}><h3>{title}</h3><Copy rows={rows} nested /></article>
        ))}</div>
      </section>;
    case 'projects':
      return <section className="industry-section">
        <SectionCopy title={block.title} rows={[]} />
        <div className={block.related ? 'industry-project-grid industry-related' : 'industry-project-grid'}>
          {block.items.map((item) => <IndustryProject key={item.title} item={item} related={block.related} />)}
        </div>
      </section>;
    case 'testimonial':
      return <section className="industry-section industry-paired">
        <SectionCopy {...block} id={id} />
        <div><h3>{block.label}</h3><figure className="voice industry-voice">
          <blockquote><p>{block.quote}</p></blockquote>
          <figcaption><Photo image={block.image} /><div><strong>{block.name}</strong><p>{block.credit}</p></div></figcaption>
        </figure></div>
      </section>;
    case 'editorial': {
      const paired = block.photos.length === 1 && block.rows.length > 0;
      return <section className={paired ? 'industry-section industry-paired' : 'industry-section'}>
        {(block.title || block.tagline || block.rows.length > 0 || block.links.length > 0 || block.topics) && (
          <div className="industry-copy">
            {block.title && <h2>{block.title}</h2>}
            {block.tagline && <Tagline text={block.tagline} />}
            <Copy rows={block.rows} id={id} />
            {block.topics && <ul className="industry-topics">{block.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>}
            {block.links.length > 0 && <ul className="industry-links">{block.links.map((link) => <li key={link.href}><IndustryLink link={link} /></li>)}</ul>}
          </div>
        )}
        {block.photos.map((image) => <figure className="industry-photo" key={image.src} data-reveal="wipe"><Photo image={image} /></figure>)}
        {block.diagrams.map((image) => <figure className="industry-diagram" key={image.src} tabIndex={0} aria-label={block.title}><Photo image={image} /></figure>)}
        {block.logos.length > 0 && <ul className="industry-logos" aria-label="Logos">{block.logos.map((image, index) => <li key={index}><Photo image={image} /></li>)}</ul>}
      </section>;
    }
  }
}

function DirectoryCard({ item, layout }: { item: DirectoryEntry; layout?: 'feature' | 'wide' }) {
  return <article className="industry-directory-card" data-layout={item.image ? layout : 'text'}>
    {item.image && <figure data-reveal="wipe"><Photo image={item.image} /></figure>}
    <div className="industry-directory-copy">
      <h3><a href={localHref(item.href)}>{item.title} <Arrow /></a></h3>
      <p>{item.copy}</p>
      {item.items.length > 0 && <ul>{item.items.map((feature) => <li key={feature}>{feature}</li>)}</ul>}
    </div>
  </article>;
}

function Directory() {
  const entries = page.sections.filter((block) => block.kind === 'directory');
  const featured = entries.filter(({ href }) => /\/(healthcare|ngo)$/.test(href));
  const layouts: Record<string, 'feature' | 'wide' | undefined> = { 'e-commerce': 'feature', fintech: 'wide' };
  return <>
    <section className="industry-section" id="industry-directory" aria-labelledby="directory-title">
      <div className="industry-copy"><h2 id="directory-title">Explore industries</h2></div>
      <div className="industry-directory-grid industry-featured">{featured.map((item) => <DirectoryCard key={item.href} item={item} />)}</div>
      <div className="industry-directory-grid" id="industry-entries" data-mobile-limit="4" data-more-label="See more industries">
        {entries.filter((item) => !featured.includes(item)).map((item) => (
          <DirectoryCard key={item.href} item={item} layout={layouts[item.href.split('/').pop() ?? '']} />
        ))}
      </div>
    </section>
    {page.sections.filter((block) => block.kind === 'action').map((block, index) => <Panel key={block.title} block={block} id={`directory-action-${index}`} />)}
  </>;
}

mountPage(
  <SiteLayout siteRoot={siteRoot}>
    {overview && (
      <header className="video-section industry-overview-hero">
        <figure className="section-video" data-reel aria-hidden="true">
          <video muted playsInline loop preload="none"
            poster={images[`../homepage/assets/${page.hero.src}`]} data-src={overviewVideo} />
        </figure>
        <div className="wrap section-content industry-hero-copy">
          <h1>{page.title}</h1>
          <div className="industry-hero-actions">
            <a className="button" href="#contact" data-estimate-trigger>Get a FREE estimate <Arrow /></a>
            <a className="inline-link" href="#industry-directory">Explore industries <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </header>
    )}
    <div className="wrap industry-page">
      <nav className="industry-breadcrumb" aria-label="Breadcrumb">
        <ol><li><a href={siteRoot}>Home</a></li>
          {!overview && <li><a href={siteRoot + 'industries/'}>Industries</a></li>}
          <li aria-current="page">{page.title}</li>
        </ol>
      </nav>
      {!overview && <header className="page-photo-hero">
        <div className="page-photo-hero-copy">
          <h1>{page.title}</h1>
          <div className="page-photo-hero-actions">
            <a className="button" href="#contact" data-estimate-trigger>Get a FREE estimate <Arrow /></a>
          </div>
        </div>
        <figure className="page-photo-hero-media" aria-hidden="true"><Photo image={page.hero} hero /></figure>
      </header>}
      {overview ? <Directory /> : page.sections.map((block, index) => block.kind !== 'directory' && (
        <Panel block={block} id={`industry-section-${index + 1}`} key={index} />
      ))}
    </div>
  </SiteLayout>,
);

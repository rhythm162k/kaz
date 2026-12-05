import type { ReactNode } from 'react';
import { CustomerVoice } from './CustomerVoice';
import { SiteLayout } from './SiteLayout';
import { mountPage } from './mount-page';
import { engineeringPages, services } from './service-routes';
import source from './service-content.json';
import './services.css';
import { localIndustryHref } from './industry-routes';
import { localSolutionHref } from './solution-routes';
import { localTechnologyHref } from './technology-routes';

type Link = { label: string; href: string };
type Picture = { src: string; alt: string; form: 'logo' | 'strip' | 'photo'; caption?: string };
type Row =
  | { kind: 'heading' | 'subheading' | 'item' | 'text' | 'quote'; text: string; emphasis?: string }
  | { kind: 'linked'; text: string; link: Link };
type Testimonial = { title: string; quote: string; name: string; credit: string; image?: Picture };
type Content = {
  kind: 'content';
  rows: Row[];
  images: Picture[];
  backdrop?: Picture;
  introBackdrop?: Picture;
  links: Link[];
  layout?: 'split' | 'roadmap' | 'comparison' | 'process' | 'facts' | 'paired' | 'industry';
  aside?: Row[];
  mediaColumn?: 'main' | 'aside';
  topics?: string[];
  highlights?: { value: string; label: string; detail: string }[];
  testimonial?: Testimonial;
  statement?: Statement;
  benefits?: string[];
};
type Work = { kind: 'work'; title: string; items: { title: string; href: string; rows: Row[]; image?: Picture }[] };
type Action = { kind: 'action'; title: string; link: Link };
type Statement = { kind: 'statement'; quote: string; context?: string; credit?: string; images: Picture[] };
type Service = { title: string; variant?: string; hero: Picture; sections: (Content | Work | Action | Statement)[] };

const pages = source as Record<string, Service>;
const route = document.body.dataset.serviceRoute!;
const page = pages[route];
const isOverview = route === '/services';
const siteRoot = isOverview ? '../' : '../../';
const images = import.meta.glob<string>('../homepage/assets/services/*.webp', { eager: true, import: 'default', query: '?url' });

function localHref(href: string) {
  const internal = href.startsWith('/') || href.startsWith('https://www.kaz.com.bd/');
  if (!internal) return href;
  const url = new URL(href, 'https://www.kaz.com.bd');
  const path = url.pathname.replace(/\/$/, '');
  if (path === '' || path === '/contact' || path in pages || /^\/(?:our-work|portfolio|company)(?:\/|$)/.test(path)) {
    return siteRoot + (path ? path.slice(1) + '/' : '') + url.search + url.hash;
  }
  return localIndustryHref(url.href, siteRoot) ?? localSolutionHref(url.href, siteRoot) ?? localTechnologyHref(url.href, siteRoot) ?? url.href;
}

function Photo({ image, priority = false }: { image: Picture; priority?: boolean }) {
  return (
    <img src={images[`../homepage/assets/${image.src}`]} alt={image.alt}
      loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : undefined} />
  );
}

function ServiceLink({ link, primary = false }: { link: Link; primary?: boolean }) {
  return (
    <a className={primary ? 'button' : 'inline-link'} href={localHref(link.href)}>
      {link.label} <span className="link-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

function EmphasizedLabel({ text }: { text: string }) {
  const end = text.indexOf(':');
  return end > 0 && end < 47 ? <><strong>{text.slice(0, end + 1)}</strong>{text.slice(end + 1)}</> : text;
}

function Copy({ rows, id, card = false }: { rows: Row[]; id?: string; card?: boolean }) {
  const elements: ReactNode[] = [];
  let bullets: string[] = [];
  function flushList() {
    if (bullets.length === 0) return;
    elements.push(<ul key={elements.length}>{bullets.map((item, i) => <li key={i}><EmphasizedLabel text={item} /></li>)}</ul>);
    bullets = [];
  }
  for (const row of rows) {
    if (row.kind === 'item') {
      bullets.push(row.text);
      continue;
    }
    flushList();
    const key = elements.length;
    if (row.kind === 'quote') elements.push(<blockquote key={key}><p>{row.text}</p></blockquote>);
    else if (row.kind === 'subheading' || (card && row.kind === 'heading')) elements.push(<h3 key={key}>{row.text}</h3>);
    else if (row.kind === 'heading') elements.push(<h2 key={key}>{row.text}</h2>);
    else if (row.kind === 'linked') elements.push(<div className="service-linked-copy" key={key}><ServiceLink link={row.link} /><p>{row.text}</p></div>);
    else if (row.emphasis) {
      const start = row.text.indexOf(row.emphasis);
      elements.push(<p key={key}>{row.text.slice(0, start)}<strong className="service-emphasis">{row.emphasis}</strong>{row.text.slice(start + row.emphasis.length)}</p>);
    } else elements.push(<p key={key}>{row.text}</p>);
  }
  flushList();

  const preview = rows[0]?.kind === 'heading' ? 2 : 1;
  const shorterOnMobile = id && elements.length > preview + 1 && rows.slice(1).every(({ kind }) => kind !== 'heading');
  return (
    <div className="service-prose" id={id} data-mobile-limit={shorterOnMobile ? preview : undefined} data-more-label="Read more">
      {elements}
    </div>
  );
}

const stepPattern = /^0\d$/;
const metricPattern = /^\$?\d[\d,]*(?:[%KMB+]+)?$/i;

function partition(rows: Row[], roadmap: boolean) {
  const intro: Row[] = [];
  const groups: { title: string; rows: Row[] }[] = [];
  let current: { title: string; rows: Row[] } | undefined;

  for (const row of rows) {
    if (row.kind === 'heading' && intro.length > 0 && (!roadmap || stepPattern.test(row.text))) {
      current = { title: row.text, rows: [] };
      groups.push(current);
    } else if (current) {
      current.rows.push(row);
    } else {
      intro.push(row);
    }
  }

  if (roadmap) groups.sort((a, b) => Number(a.title) - Number(b.title));
  return { intro, groups };
}

function Gallery({ images }: { images: Picture[] }) {
  if (images.length === 0) return null;
  const visuals = images.filter(({ form }) => form !== 'logo');
  const logos = images.filter(({ form }) => form === 'logo');
  return (
    <div className="service-media">
      {visuals.length > 0 && (
        <div className="service-gallery" data-multiple={visuals.length > 1 || undefined}>
          {visuals.map((image) => <figure key={image.src} data-form={image.form} data-reveal="wipe"><Photo image={image} /></figure>)}
        </div>
      )}
      {logos.length > 0 && (
        <ul className="service-marks">{logos.map((image) => (
          <li key={image.src}><Photo image={image} />{image.caption && <span>{image.caption}</span>}</li>
        ))}</ul>
      )}
    </div>
  );
}

function BrandStatement({ quote, context, credit, images }: Statement) {
  return (
    <figure className="service-statement quote-panel">
      <blockquote>{quote}</blockquote>
      {images.length > 0 && <div className="service-statement-marks">
        {images.map((image) => <Photo key={image.src} image={credit ? { ...image, alt: '' } : image} />)}
      </div>}
      {(credit || context) && <figcaption>{credit && <strong>{credit}</strong>}{context && <p>{context}</p>}</figcaption>}
    </figure>
  );
}

function ServiceContent({ block, id }: { block: Content; id: string }) {
  const roadmap = block.layout === 'roadmap';
  const { intro, groups } = partition(block.rows, roadmap);
  const tiles = groups.length >= 2;
  const photos = block.images.filter(({ form }) => form === 'photo');
  const cardImages = block.layout === 'comparison' || block.rows[0]?.text === 'Pricing models' ? block.images : photos;
  const attachImages = tiles && !roadmap && cardImages.length === groups.length;
  const media = attachImages ? block.images.filter((image) => !cardImages.includes(image)) : block.images;
  const allMetrics = tiles && !roadmap && groups.every((item) => metricPattern.test(item.title) && item.rows.length > 0);
  const engineeringOverview = isOverview && block.rows[0]?.text === 'Engineering Services';
  const technologiesOverview = isOverview && block.rows[0]?.text === 'Advanced Technologies';
  const links = engineeringOverview
    ? services.map((service) => ({ label: service.label, href: `/services/${service.path}` }))
    : block.links;
  const linkColumns = block.layout === 'split' && links.length >= 4;
  const linkList = links.length > 0 && (
    <ul className={linkColumns ? 'service-links service-link-list' : 'service-links'} id={`${id}-links`}
      data-mobile-limit={links.length > 6 ? 6 : undefined} data-more-label="See more links">
      {links.map((link, index) => <li key={index}><ServiceLink link={link} /></li>)}
    </ul>
  );

  return (
    <section className="section service-section" data-layout={block.layout} data-link-columns={linkColumns || undefined}
      data-backdrop={Boolean(block.backdrop) || undefined}
      data-wide-gallery={technologiesOverview ? 'top' : engineeringOverview ? 'center' : undefined}
      data-showcase={attachImages && cardImages.some(({ form }) => form === 'photo') || undefined}>
      {block.backdrop && <div className="service-backdrop" aria-hidden="true"><Photo image={block.backdrop} /></div>}
      <div className="service-copy" data-intro-backdrop={Boolean(block.introBackdrop) || undefined}>
        {block.introBackdrop && <div className="service-backdrop" aria-hidden="true"><Photo image={block.introBackdrop} /></div>}
        <Copy rows={tiles ? intro : block.rows} id={id} />
        {block.topics && <ul className="service-topics">{block.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>}
        {!linkColumns && linkList}
        {block.mediaColumn === 'main' && <Gallery images={media} />}
      </div>
      {linkColumns && <div>{linkList}</div>}
      {block.aside && (
        <div className="service-aside">
          <Copy rows={block.aside} id={`${id}-aside`} card />
          {block.mediaColumn === 'aside' && <Gallery images={media} />}
        </div>
      )}
      {block.statement && <BrandStatement {...block.statement} />}
      {block.testimonial && (isOverview && !block.benefits ? (
        <CustomerVoice {...block.testimonial}
          portrait={block.testimonial.image && <Photo image={block.testimonial.image} />} />
      ) : (
        <div className="service-proof">
          <figure className="service-testimonial">
            <div className="service-testimonial-quote">
              <h3>{block.testimonial.title}</h3>
              <blockquote><p>{block.testimonial.quote}</p></blockquote>
            </div>
            <figcaption>
              {block.testimonial.image && <Photo image={block.testimonial.image} />}
              <div><strong>{block.testimonial.name}</strong><p>{block.testimonial.credit}</p></div>
            </figcaption>
          </figure>
          {block.benefits && <ul className="service-benefits">{block.benefits.map((benefit) => (
            <li key={benefit}><EmphasizedLabel text={benefit} /></li>
          ))}</ul>}
        </div>
      ))}
      {!block.mediaColumn && <Gallery images={media} />}
      {block.highlights && (
        <dl className="service-highlights">
          {block.highlights.map(({ value, label, detail }) => (
            <div key={label}><dt>{label}</dt><dd className="service-result-value">{value}</dd><dd>{detail}</dd></div>
          ))}
        </dl>
      )}
      {allMetrics ? (
        <dl className="metrics service-metrics">
          {groups.map(({ title, rows }) => (
            <div className="metric" key={title}>
              <dt>{rows[0].text}</dt>
              <dd className="metric-value"><span className="count" data-count={title}>{title}</span></dd>
              {rows.length > 1 && <dd className="metric-note">{rows.slice(1).map(({ text }) => text).join(' ')}</dd>}
            </div>
          ))}
        </dl>
      ) : tiles && (
        <div className="service-grid" id={`${id}-cards`} data-mobile-limit={groups.length > 2 && !block.introBackdrop ? 2 : undefined} data-more-label="See more">
          {groups.map(({ title, rows }, index) => (
            <article className="service-card" key={index} data-reveal={attachImages ? 'rise' : undefined}>
              {attachImages && <figure className={cardImages[index].form === 'logo' ? 'service-card-icon' : undefined}><Photo image={cardImages[index]} /></figure>}
              {roadmap ? <p className="kicker">{title}</p> : <h3>{title}</h3>}
              <Copy rows={rows} card />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function RelatedWork({ title, items, id }: { title: string; items: Work['items']; id: string }) {
  const projectCards = title !== 'Blog Highlights';
  return (
    <section className="section service-section">
      <div className="service-copy"><h2>{title}</h2></div>
      <div className="service-grid service-work" id={id} data-project-cards={projectCards || undefined}
        data-mobile-limit={items.length > 2 ? 2 : undefined} data-more-label="See more projects">
        {items.map((item) => {
          const metricIndex = item.rows.findIndex((row) => row.kind === 'heading' && /^\d/.test(row.text));
          const metric = item.rows[metricIndex];
          const label = metric && item.rows[metricIndex + 1];
          const copy = <>
            <h3><ServiceLink link={{ label: item.title, href: item.href }} /></h3>
            {metric && label && <p className="service-work-result"><strong className="service-result-value">{metric.text}</strong>{label.text}</p>}
            <Copy rows={metric && label ? item.rows.filter((row) => row !== metric && row !== label) : item.rows} card />
          </>;
          return <article className={projectCards ? 'related-project' : 'service-card'}
            data-reveal={projectCards ? undefined : 'rise'} key={item.href}>
            {item.image && <figure className={projectCards ? 'related-project-media' : undefined}><Photo image={item.image} /></figure>}
            {projectCards ? <div className="related-project-copy">{copy}</div> : copy}
          </article>;
        })}
      </div>
    </section>
  );
}

mountPage(
  <SiteLayout siteRoot={siteRoot}>
    <div className="wrap services-page">
      <nav className="service-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><a href={siteRoot}>Home</a></li>
          {isOverview ? <li aria-current="page">Services</li> : (
            <><li><a href={localHref('/services')}>Services</a></li><li aria-current="page">{page.variant ? `${page.title} · ${page.variant}` : page.title}</li></>
          )}
        </ol>
      </nav>
      <header className="page-photo-hero">
        <div className="page-photo-hero-copy">
          <h1>{page.title}</h1>
          <div className="page-photo-hero-actions">
            <a className="button" href="#contact" data-estimate-trigger>Get a FREE estimate <span className="link-arrow" aria-hidden="true">↗</span></a>
            {isOverview && <a className="inline-link" href="#service-section-1">Explore services <span aria-hidden="true">↓</span></a>}
          </div>
        </div>
        <figure className="page-photo-hero-media" aria-hidden="true"><Photo image={page.hero} priority /></figure>
      </header>
      {page.variant && (
        <nav className="engineering-platforms" aria-label="Engineering platforms">
          <ul>{engineeringPages.map(({ path, label }) => (
            <li key={path}><a aria-current={label === page.variant ? 'page' : undefined} href={localHref(`/services/${path}`)}>{label}</a></li>
          ))}</ul>
        </nav>
      )}
      {page.sections.map((block, index) => {
        const id = `service-section-${index + 1}`;
        if (block.kind === 'content') return <ServiceContent key={id} block={block} id={id} />;
        if (block.kind === 'work') return <RelatedWork key={id} {...block} id={id} />;
        if (block.kind === 'statement') return <BrandStatement key={id} {...block} />;
        return <div className="action-panel service-action" key={id}><p>{block.title}</p><ServiceLink link={block.link} primary={/^Book now$/i.test(block.link.label)} /></div>;
      })}
      {page.variant === 'Web' && (
        <section className="section service-section">
          <div className="service-copy"><h2>Selected work</h2>
            <ul className="service-links">
              <li><ServiceLink link={{ label: 'P1ston supply chain platform', href: '/portfolio/p1ston' }} /></li>
              <li><ServiceLink link={{ label: 'HATIL omnichannel commerce', href: '/portfolio/hatil' }} /></li>
            </ul>
          </div>
        </section>
      )}
    </div>
  </SiteLayout>,
);

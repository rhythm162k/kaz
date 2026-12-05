import { useState, type ReactNode } from 'react';
import { CustomerVoice } from './CustomerVoice';
import { SiteLayout } from './SiteLayout';
import { mountPage } from './mount-page';
import source from './work-content.json';
import './our-work.css';
import { localIndustryHref } from './industry-routes';
import { localSolutionHref } from './solution-routes';
import { localTechnologyHref } from './technology-routes';

type WorkImage = { src: string; alt: string };
type Link = { href: string; label: string };
type Card = { href: string; title: string; summary: string; image: WorkImage; category?: string };
type Row = { kind: 'text' | 'heading' | 'item' | 'quote'; text: string };
type Block =
  | { kind: 'overview'; title: string; copy: string; metrics: { value: string; label: string }[] }
  | { kind: 'narrative'; rows: Row[]; images: WorkImage[]; logos: WorkImage[]; links: Link[] }
  | { kind: 'challenge'; title: string; copy: string; items: { title: string; copy: string; image?: WorkImage }[] }
  | { kind: 'outcome'; title: string; copy: string; items: string[] }
  | { kind: 'quote'; text: string; images: WorkImage[] }
  | { kind: 'testimonial'; title: string; quote: string; name: string; credit: string; image: WorkImage }
  | { kind: 'action'; title: string; link: Link }
  | { kind: 'related'; paths: string[] };
type Project = { title: string; lead?: string; summary?: string; download?: Link; hero: WorkImage; blocks: Block[] };

const landing = source.landing;
const projects = source.projects as Record<string, Project>;
const aliases: Record<string, string> = source.aliases;
const linkedCards = new Map([...source.portfolio, ...source.stories].map((card) => [card.href, card]));
const images = import.meta.glob('../homepage/assets/work/*.webp', { eager: true, import: 'default', query: '?url' }) as Record<string, string>;

const route = document.body.dataset.workRoute!;
const siteRoot = '../'.repeat(route.split('/').length - 1);
const project = projects[aliases[route] ?? route];

function href(path: string) {
  const originalPath = path.startsWith('https://www.kaz.com.bd/') ? new URL(path).pathname : path;
  const local = aliases[originalPath] ?? originalPath;
  if (local === '/contact' || local === '/our-work' || local === '/portfolio' || Object.hasOwn(projects, local)) {
    return siteRoot + local.slice(1) + '/';
  }
  return localIndustryHref(path, siteRoot) ?? localSolutionHref(path, siteRoot) ?? localTechnologyHref(path, siteRoot) ?? path;
}

function WorkPhoto({ image, priority = false }: { image: WorkImage; priority?: boolean }) {
  return (
    <img
      src={images[`../homepage/assets/${image.src}`]}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}

function Arrow() {
  return <span className="link-arrow" aria-hidden="true">↗</span>;
}

function WorkBreadcrumb({ current }: { current?: string }) {
  return (
    <nav className="portfolio-breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li><a href={siteRoot}>Home</a></li>
        {current ? <><li><a href={href('/our-work')}>Our Work</a></li><li aria-current="page">{current}</li></> : <li aria-current="page">Our Work</li>}
      </ol>
    </nav>
  );
}

function WorkCards({ cards, id, limit, varied, related, disclosureItem }: {
  cards: readonly Card[]; id: string; limit?: number; varied?: boolean; related?: boolean; disclosureItem?: string;
}) {
  return (
    <div className="portfolio-grid" id={id} data-varied={varied || undefined} data-mobile-limit={limit}
      data-more-label={disclosureItem ? `See more ${disclosureItem}` : 'See more projects'}
      data-less-label={disclosureItem ? `Show fewer ${disclosureItem}` : undefined}>
      {cards.map((card) => (
        <article className={related ? 'portfolio-card related-project' : 'portfolio-card'} key={card.href}>
          <a className={related ? 'portfolio-cover related-project-media' : 'portfolio-cover'}
            href={href(card.href)} tabIndex={-1} aria-hidden="true" data-reveal={related ? undefined : 'wipe'}>
            <WorkPhoto image={card.image} />
          </a>
          <div className={related ? 'portfolio-card-copy related-project-copy' : 'portfolio-card-copy'}>
            {card.category && <p className="kicker">{card.category}</p>}
            <h3><a href={href(card.href)}>{card.title} <Arrow /></a></h3>
            <p>{card.summary}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function WorkTestimonials() {
  const [selected, setSelected] = useState(0);
  const testimonial = landing.testimonials[selected];
  return (
    <section className="portfolio-quote quote-panel" aria-label="Client testimonials">
      <figure aria-live="polite">
        <blockquote><p>{testimonial.quote}</p></blockquote>
        <figcaption><strong>{testimonial.name}</strong><p>{testimonial.credit}</p></figcaption>
      </figure>
      <div className="portfolio-quote-controls" role="group" aria-label="Choose a testimonial">
        {landing.testimonials.map(({ client }, index) => (
          <button key={client} className="inline-link" type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
            {client}
          </button>
        ))}
      </div>
    </section>
  );
}

function WorkListing({ onlyPortfolio }: { onlyPortfolio: boolean }) {
  return (
    <div className="wrap work-page">
      <WorkBreadcrumb current={onlyPortfolio ? 'Case Studies' : undefined} />
      {onlyPortfolio ? <header className="portfolio-index-title"><h1>Case Studies</h1></header> : (
        <>
          <header className="portfolio-banner">
            <WorkPhoto image={landing.hero} priority />
            <h1>{landing.title}</h1>
          </header>
          <section className="portfolio-intro section" aria-labelledby="work-intro">
            <h2 id="work-intro">{landing.introTitle}</h2>
            <p>{landing.intro}</p>
            <ul className="portfolio-industries" aria-label="Industries">
              {landing.industries.map((industry) => <li key={industry.href}><a href={href(industry.href)}>{industry.label}</a></li>)}
            </ul>
            <a className="inline-link" href="#case-studies">Browse case studies <span aria-hidden="true">↓</span></a>
          </section>
          <section className="section portfolio-list" aria-labelledby="project-stories">
            <h2 id="project-stories">{landing.storiesHeading}</h2>
            <WorkCards cards={source.stories} id="work-stories" limit={6} varied disclosureItem="project stories" />
          </section>
          <WorkTestimonials />
        </>
      )}
      <section className="section portfolio-list" aria-labelledby={onlyPortfolio ? undefined : 'case-studies'} aria-label={onlyPortfolio ? 'Case studies' : undefined}>
        {onlyPortfolio ? <h2 className="sr-only">All case studies</h2> : <h2 id="case-studies">Case Studies</h2>}
        <WorkCards cards={source.portfolio} id="work-case-studies" limit={6} varied={!onlyPortfolio} disclosureItem="case studies" />
      </section>
    </div>
  );
}

function CaseNarrative({ block, id }: { block: Extract<Block, { kind: 'narrative' }>; id: string }) {
  const content: ReactNode[] = [];
  const bullets: string[] = [];
  function flushBullets() {
    if (bullets.length === 0) return;
    content.push(<ul key={content.length}>{bullets.splice(0).map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>);
  }
  for (const row of block.rows) {
    if (row.kind === 'item') {
      bullets.push(row.text);
      continue;
    }
    flushBullets();
    const key = content.length;
    if (row.kind === 'heading') content.push(<h2 key={key}>{row.text}</h2>);
    else if (row.kind === 'quote') content.push(<blockquote key={key}><p>{row.text}</p></blockquote>);
    else content.push(<p key={key}>{row.text}</p>);
  }
  flushBullets();

  const preview = block.rows[0]?.kind === 'heading' ? 2 : 1;
  const longCopy = content.length > preview + 1 && block.rows.filter((row) => row.kind === 'heading').length <= 1;
  const hasPhoto = block.images.length === 1;
  return (
    <section className={hasPhoto ? 'case-narrative case-with-photo section' : 'case-narrative section'}>
      <div className="case-narrative-copy">
        <div className="case-prose" id={id} data-mobile-limit={longCopy ? preview : undefined} data-more-label="Read more">
          {content}
        </div>
        {block.links.length > 0 && <ul className="case-links">{block.links.map((link, index) => <li key={index}><a className="inline-link" href={href(link.href)}>{link.label} <Arrow /></a></li>)}</ul>}
      </div>
      {block.images.length > 0 && (
        <div className="case-gallery">
          {block.images.map((image) => <figure key={image.src} data-reveal="wipe"><WorkPhoto image={image} /></figure>)}
        </div>
      )}
      {block.logos.length > 0 && (
        <ul className="case-logos">{block.logos.map((image) => <li key={image.src}><WorkPhoto image={image} /></li>)}</ul>
      )}
    </section>
  );
}

function CaseBlock({ block, id }: { block: Block; id: string }) {
  switch (block.kind) {
    case 'narrative': return <CaseNarrative block={block} id={id} />;
    case 'overview':
      return (
        <section className="section case-overview">
          <div className="case-intro"><h2>{block.title}</h2><p>{block.copy}</p></div>
          {block.metrics.length > 0 && (
            <dl className="metrics case-metrics">
              {block.metrics.map(({ label, value }) => (
                <div className="metric" key={label}>
                  <dt>{label}</dt>
                  <dd className="metric-value"><span className="count" data-count={/^\d[\d,]*[%+KMB°x×]*$/i.test(value) ? value : undefined}>{value}</span></dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      );
    case 'challenge':
      return (
        <section className="section case-challenge">
          <div className="case-intro">
            <h2>{block.title}</h2>
            {block.copy.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="challenge-grid" id={id} data-mobile-limit={block.items.length > 2 ? 2 : undefined} data-more-label="See more challenges">
            {block.items.map((item) => (
              <article key={item.title} data-reveal="rise">
                {item.image && <WorkPhoto image={item.image} />}
                <div className="challenge-card-copy">
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    case 'outcome':
      return (
        <section className="section case-outcome">
          <div className="case-intro"><h2>{block.title}</h2><p>{block.copy}</p></div>
          <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      );
    case 'quote':
      return (
        <figure className="portfolio-quote quote-panel case-quote">
          {block.images[0] && <WorkPhoto image={block.images[0]} />}
          <blockquote><p>{block.text}</p></blockquote>
        </figure>
      );
    case 'testimonial':
      return (
        <section className="section case-testimonial" aria-labelledby={id}>
          <CustomerVoice {...block} headingId={id} portrait={<WorkPhoto image={block.image} />} />
        </section>
      );
    case 'action':
      return (
        <div className="case-action action-panel">
          <p>{block.title}</p>
          <a className="inline-link" href={href(block.link.href)}>{block.link.label} <Arrow /></a>
        </div>
      );
    case 'related': {
      const cards = Array.from(new Set(block.paths)).flatMap((path) => {
        const card = linkedCards.get(path);
        return card ? [card] : [];
      });
      return cards.length > 0 && (
        <section className="section portfolio-list related-work"><h2>Related work</h2><WorkCards cards={cards} id={id} related /></section>
      );
    }
  }
}

function CaseStudy({ item }: { item: Project }) {
  return (
    <article className="wrap work-page case-study">
      <WorkBreadcrumb current={item.title} />
      <header className="case-header">
        <h1>{item.title}</h1>
        {item.lead && <p className="lead">{item.lead}</p>}
        <figure className="case-hero-photo"><WorkPhoto image={item.hero} priority /></figure>
        {item.summary && <p className="case-caption">{item.summary}</p>}
        {item.download && <a className="inline-link" href={item.download.href}>{item.download.label} <Arrow /></a>}
      </header>
      {item.blocks.map((block, index) => <CaseBlock key={index} block={block} id={`case-section-${index + 1}`} />)}
      <a className="inline-link case-return" href={href('/our-work')}><span aria-hidden="true">←</span> All work</a>
    </article>
  );
}

mountPage(
  <SiteLayout siteRoot={siteRoot}>
    {project ? <CaseStudy item={project} /> : <WorkListing onlyPortfolio={route === '/portfolio'} />}
  </SiteLayout>,
);

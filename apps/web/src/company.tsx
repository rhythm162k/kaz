import { asset } from './assets';
import { SiteLayout } from './SiteLayout';
import { Testimonials } from './Testimonials';
import { Methodologies } from './Methodologies';
import { companyContent, type CompanyBlock, type CompanyImage, type CompanyLink } from './company-content';
import { companyRoutes } from './company-routes';
import { mountPage } from './mount-page';
import './company.css';

function Image({ image, priority = false }: { image: CompanyImage; priority?: boolean }) {
  return <img src={asset(image.src)} alt={image.alt} width={image.width} height={image.height} decoding="async" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />;
}

function Action({ link, primary = false }: { link: CompanyLink; primary?: boolean }) {
  return (
    <a className={primary ? 'button' : 'inline-link'} href={link.href === 'https://www.kaz.com.bd/contact' ? siteRoot + 'contact/' : link.href}>
      {link.label} <span className="link-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

function Paragraphs({ paragraphs, id }: { paragraphs: string[]; id?: string }) {
  const copy = paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>);
  if (!id) return copy;

  const first = paragraphs[0];
  if (paragraphs.length === 1 && first.length >= 250) {
    const excerpt = first.match(/^(.+?[.!?])(\s+[A-Z].{79,})$/s);
    if (excerpt) {
      return (
        <p className="company-excerpt" id={id} data-mobile-limit="1" data-more-label="Read more">
          <span>{excerpt[1]}</span><span>{excerpt[2]}</span>
        </p>
      );
    }
  }

  const visible = paragraphs.length > 2 && first.length < 80 ? 2 : 1;
  if (paragraphs.length <= visible) return copy;

  return (
    <div className="company-excerpt rich-text" id={id} data-mobile-limit={visible} data-more-label="Read more">
      {copy}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return <ul className="company-bullets">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function Block({ block, id }: { block: CompanyBlock; id: string }) {
  switch (block.kind) {
    case 'methodologies':
      return <Methodologies id={id} />;
    case 'feature':
      return (
        <section
          className={block.image ? 'company-feature company-feature-with-image' : 'company-feature'}
          data-layout={block.layout}
          data-media-first={block.mediaFirst}
          aria-labelledby={id}
        >
          <div className="company-copy rich-text">
            <h2 id={id}>{block.title}</h2>
            <Paragraphs paragraphs={block.paragraphs} id={block.layout === 'split' ? undefined : `${id}-copy`} />
            {block.bullets && <Bullets items={block.bullets} />}
            {block.tags && <ul className="company-tags">{block.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
            {block.link && <Action link={block.link} />}
            {block.badge && <div className="company-badge"><Image image={block.badge} /></div>}
          </div>
          {block.image && (
            <div className="company-feature-media" data-presentation={block.image.presentation} data-reveal={block.layout === 'backdrop' ? undefined : 'wipe'}>
              <Image image={block.image} />
            </div>
          )}
        </section>
      );
    case 'cards':
    case 'quotes':
      return (
        <section aria-labelledby={id}>
          <div className="company-copy company-section-heading rich-text">
            <h2 id={id}>{block.title}</h2>
            <Paragraphs paragraphs={block.paragraphs} />
          </div>
          <div className="company-card-grid" id={`${id}-cards`} data-mobile-limit={block.items.length > 2 ? 2 : undefined}>
            {block.kind === 'cards' ? block.items.map((item) => (
              <article className="company-card" key={item.title} data-reveal="rise">
                {item.image && <div className={item.image.presentation === 'icon' ? 'company-card-icon' : 'company-card-media'}><Image image={item.image} /></div>}
                <h3>{item.title}</h3>
                <Paragraphs paragraphs={item.paragraphs} />
                {item.bullets && <Bullets items={item.bullets} />}
                {item.link && <Action link={item.link} />}
              </article>
            )) : block.items.map((item) => (
              <figure className="voice" key={item.name} data-reveal="rise">
                <blockquote><p>{item.quote}</p></blockquote>
                <figcaption><strong>{item.name}</strong><p>{item.role}</p></figcaption>
              </figure>
            ))}
          </div>
        </section>
      );
    case 'metrics':
      return (
        <section aria-labelledby={id}>
          <div className="company-copy company-section-heading rich-text">
            <h2 id={id}>{block.title}</h2>
            <Paragraphs paragraphs={block.paragraphs} />
          </div>
          {block.subtitle && <h3 className="company-metric-title">{block.subtitle}</h3>}
          <dl className="metrics company-metrics">
            {block.items.map(({ value, label }) => (
              <div className="metric" key={label}>
                <dt>{label}</dt>
                <dd className="metric-value"><span className="count" data-count={value}>{value}</span></dd>
              </div>
            ))}
          </dl>
        </section>
      );
    case 'testimonials':
      return <Testimonials />;
    case 'cta':
      return (
        <section className="action-panel" aria-labelledby={id}>
          <h2 id={id}>{block.title}</h2>
          <Action link={block.link} primary />
        </section>
      );
    case 'image':
      return <div className="company-banner" data-reveal="wipe"><Image image={block.image} /></div>;
  }
}

const route = companyRoutes.find(({ id }) => id === document.body.dataset.companyPage);
if (!route) throw new Error('Missing Company page identifier.');

const page = companyContent[route.id];
const isOverview = route.id === 'company';
const siteRoot = isOverview ? '../' : '../../';

mountPage(
  <SiteLayout siteRoot={siteRoot}>
    <div className="company-page">
      <div className="wrap">
        <nav className="company-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href={siteRoot}>Home</a></li>
            {route.id !== 'company' && <li><a href={siteRoot + companyRoutes[0].path}>Company</a></li>}
            <li><span aria-current="page">{page.title}</span></li>
          </ol>
        </nav>
        <section className="company-hero page-photo-hero" aria-labelledby="company-title">
          <div className="page-photo-hero-copy">
            <h1 id="company-title">{page.title}</h1>
            <p className="lead">{page.lead}</p>
          </div>
          <div className="page-photo-hero-media"><Image image={page.hero} priority /></div>
        </section>
        <div className="company-sections">
          {page.blocks.map((block, index) => <Block key={index} block={block} id={`company-section-${index + 1}`} />)}
        </div>
      </div>
    </div>
  </SiteLayout>,
);
